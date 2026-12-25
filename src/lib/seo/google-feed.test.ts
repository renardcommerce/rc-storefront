// Draaien: npm run test:specs
import assert from "node:assert/strict"
import { test } from "node:test"
import { LEVERING } from "../util/levering"

import {
  buildGoogleFeed,
  categoryPath,
  feedStock,
  FeedProduct,
  GOOGLE_FEED_FILES,
  plainText,
  xmlEscape,
} from "./google-feed"

const base = "https://rcchoice.nl"
const cats = [
  { id: "pcat_av", name: "Audio & Video", parent_category_id: null },
  { id: "pcat_dp", name: "DisplayPort", parent_category_id: "pcat_av" },
]

const variant = (over: Record<string, unknown> = {}) => ({
  id: "variant_1",
  title: "Default variant",
  sku: "8720648987908",
  barcode: "8720648987908",
  manage_inventory: true,
  allow_backorder: false,
  inventory_quantity: 75,
  calculated_price: { calculated_amount: 11.95, currency_code: "eur" },
  ...over,
})

const product = (over: Partial<FeedProduct> = {}): FeedProduct => ({
  id: "prod_dpvga",
  title: "DisplayPort naar VGA Adapter Kabel - Full HD 60Hz",
  handle: "displayport-naar-vga",
  description: "<p>Met de <strong>RC Choice</strong> adapter &amp; kabel.</p><ul><li>Full HD</li><li>Plug &amp; play</li></ul>",
  images: [{ url: "https://cdn.rcchoice.nl/1.jpg" }, { url: "https://cdn.rcchoice.nl/2.jpg" }],
  categories: [cats[0], cats[1]],
  variants: [variant()],
  ...over,
})

const feed = (products: FeedProduct[], countryCode = "nl") =>
  buildGoogleFeed({ base, countryCode, products, categories: cats })

const items = (xml: string) => [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1])
const field = (item: string, name: string) =>
  [...item.matchAll(new RegExp(`<g:${name}>([^<]*)</g:${name}>`, "g"))].map((m) => m[1])

test("feed: bestanden voor NL, BE en BE in het Frans, verder niets", () => {
  assert.deepEqual(GOOGLE_FEED_FILES, { "google-nl.xml": "nl", "google-be.xml": "be", "google-be-fr.xml": "fr" })
})

test("feed: verplichte velden van een item, prijs incl. btw met valuta", () => {
  const { xml, items: n, skipped } = feed([product()])
  assert.equal(n, 1)
  assert.deepEqual(skipped, [])
  const [it] = items(xml)
  assert.deepEqual(field(it, "id"), ["8720648987908"])
  assert.deepEqual(field(it, "title"), ["DisplayPort naar VGA Adapter Kabel - Full HD 60Hz"])
  assert.deepEqual(field(it, "link"), [`${base}/nl/products/displayport-naar-vga`])
  assert.deepEqual(field(it, "image_link"), ["https://cdn.rcchoice.nl/1.jpg"])
  assert.deepEqual(field(it, "additional_image_link"), ["https://cdn.rcchoice.nl/2.jpg"])
  assert.deepEqual(field(it, "availability"), ["in_stock"])
  assert.deepEqual(field(it, "price"), ["11.95 EUR"])
  assert.deepEqual(field(it, "gtin"), ["8720648987908"])
  assert.deepEqual(field(it, "brand"), ["RC Choice"])
  assert.deepEqual(field(it, "condition"), ["new"])
  assert.deepEqual(field(it, "min_handling_time"), [String(LEVERING.verwerking.min)])
  assert.deepEqual(field(it, "max_handling_time"), [String(LEVERING.verwerking.max)])
  assert.deepEqual(field(it, "item_group_id"), [], "één variant: geen item_group_id")
  assert.ok(!xml.includes("<g:shipping>"), "verzending staat in Merchant Center, niet in de feed")
})

test("feed: BE-feed linkt naar /be", () => {
  const [it] = items(feed([product()], "be").xml)
  assert.deepEqual(field(it, "link"), [`${base}/be/products/displayport-naar-vga`])
  assert.match(feed([product()], "be").xml, /<title>RC Choice \(BE\)<\/title>/)
})

test("feed: XML-escaping van &, < en > (categorie Audio & Video)", () => {
  const { xml } = feed([product({ title: 'Kabel <1m> "plat" & dun' })])
  const [it] = items(xml)
  assert.deepEqual(field(it, "title"), ["Kabel &lt;1m&gt; &quot;plat&quot; &amp; dun"])
  assert.deepEqual(field(it, "product_type"), ["Audio &amp; Video &gt; DisplayPort"])
  assert.ok(!/&(?!amp;|lt;|gt;|quot;|apos;)/.test(xml), "geen losse &")
  assert.equal(xmlEscape("a\u0001b"), "ab", "ongeldige XML-tekens weg")
})

test("feed: omschrijving als platte tekst, max 5000 tekens", () => {
  const [it] = items(feed([product()]).xml)
  assert.deepEqual(field(it, "description"), [
    "Met de RC Choice adapter &amp; kabel.\n- Full HD\n- Plug &amp; play",
  ])
  const long = plainText(`<p>${"woord ".repeat(2000)}</p>`)
  assert.ok(long.length <= 5000 && long.endsWith("…"))
  assert.equal(plainText("&#8364; 5&nbsp;&euro;"), "€ 5 €")
  const empty = items(feed([product({ description: "" })]).xml)[0]
  assert.deepEqual(field(empty, "description"), field(empty, "title"), "lege omschrijving: titel")
})

test("feed: alleen voorraad; uitverkocht weg, onbekend weg met reden", () => {
  const { items: n, skipped } = feed([
    product(),
    product({ id: "p2", handle: "uitverkocht", variants: [variant({ sku: "8720648987014", barcode: "8720648987014", inventory_quantity: 0 })] }),
    product({ id: "p3", handle: "onbekend", variants: [variant({ sku: "8720648987946", barcode: "8720648987946", manage_inventory: undefined, inventory_quantity: undefined })] }),
  ])
  assert.equal(n, 1)
  assert.deepEqual(skipped, [{ id: "8720648987946", reason: "voorraad onbekend" }])
  assert.equal(feedStock({ manage_inventory: false }), true)
  assert.equal(feedStock({ manage_inventory: true, allow_backorder: true, inventory_quantity: 0 }), true)
  assert.equal(feedStock({ manage_inventory: true, inventory_quantity: 0 }), false)
  assert.equal(feedStock({}), null)
})

test("feed: ongeldige GTIN, geen prijs of geen foto: niet opgenomen, met reden", () => {
  const { items: n, skipped } = feed([
    product({ id: "a", handle: "a", variants: [variant({ sku: "A1", barcode: "8720648987909" })] }),
    product({ id: "b", handle: "b", variants: [variant({ sku: "B1", calculated_price: null })] }),
    product({ id: "c", handle: "c", images: [], thumbnail: null, variants: [variant({ sku: "C1" })] }),
  ])
  assert.equal(n, 0)
  assert.deepEqual(skipped, [
    { id: "A1", reason: "geen geldige GTIN" },
    { id: "B1", reason: "geen prijs" },
    { id: "C1", reason: "geen foto" },
  ])
})

test("feed: meerdere varianten krijgen item_group_id en variantnaam in de titel", () => {
  const p = product({
    variants: [
      variant({ id: "v1", title: "1 meter", sku: "8721042980441", barcode: "8721042980441" }),
      variant({ id: "v2", title: "2 meter", sku: "8721042980472", barcode: "8721042980472" }),
    ],
  })
  const its = items(feed([p]).xml)
  assert.equal(its.length, 2)
  assert.deepEqual(its.map((i) => field(i, "item_group_id")[0]), ["prod_dpvga", "prod_dpvga"])
  assert.deepEqual(field(its[1], "title"), ["DisplayPort naar VGA Adapter Kabel - Full HD 60Hz - 2 meter"])
})

test("feed: dubbele SKU maar één keer, titel max 150 tekens", () => {
  const { items: n } = feed([product(), product({ id: "dup", handle: "dup" })])
  assert.equal(n, 1)
  const [it] = items(feed([product({ title: "Lange titel ".repeat(30) })]).xml)
  assert.ok(field(it, "title")[0].length <= 150)
})

test("categoriepad: van hoofd- naar subcategorie, ouder aangevuld uit de lijst", () => {
  assert.equal(categoryPath([cats[1], cats[0]]), "Audio & Video > DisplayPort")
  assert.equal(categoryPath([cats[1]], cats), "Audio & Video > DisplayPort")
  assert.equal(categoryPath([]), "")
})

test("lege feed (indexering uit): geldige RSS zonder items", () => {
  const { xml, items: n } = buildGoogleFeed({ base, countryCode: "nl", products: [] })
  assert.equal(n, 0)
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<rss version="2.0" xmlns:g="http:\/\/base.google.com\/ns\/1.0">/)
  assert.ok(xml.includes("</channel>\n</rss>"))
})

// --- feedkwaliteit: Google-categorie, kenmerken en specificaties ---
import { googleCategoryId, productHighlights, titleSpecs } from "./google-feed"

const CAT8 = "Internetkabel - CAT8 Ethernet Netwerk tot 40Gbps - RJ45 Platte UTP Kabel - Zwart - 0.5 Meter"
const VOORDELEN =
  "<p>Intro.</p><p><strong>Belangrijkste voordelen</strong></p><ul><li>CAT8 RJ45 UTP internetkabel.</li>" +
  "<li>Plug &amp; Play: aansluiten en gebruiken.</li><li>Plat en zwart ontwerp.</li></ul>" +
  "<p><strong>Let op</strong></p><ul><li>Alleen voor RJ45.</li></ul>"

test("Google-categorie uit onze categorie en de titel", () => {
  assert.equal(googleCategoryId(["netwerkkabels", "cat8"], CAT8), 1480)
  assert.equal(googleCategoryId(["netwerkkabels", "rj45-koppelstukken"], "Internet Kabel Koppelstuk - 1 naar 2"), 258)
  assert.equal(googleCategoryId(["audio-video", "displayport"], "DisplayPort naar HDMI Kabel - 4K 60Hz"), 1867)
  assert.equal(googleCategoryId(["audio-video", "displayport"], "DisplayPort naar HDMI Adapter - 4K 60Hz"), 4463)
  assert.equal(googleCategoryId(["audio-video", "mini-displayport"], "Mini DisplayPort naar HDMI Adapter Kabel"), 4463)
  assert.equal(googleCategoryId(["usb-kabels", "usb-3"], "USB 3.0 Verlengkabel"), 500035)
  assert.equal(googleCategoryId(["usb-kabels", "usb-3"], "USB 3.0 naar Ethernet Adapter Kabel"), 7182)
  assert.equal(googleCategoryId([], "Iets anders"), 259)
})

test("kenmerken: alleen de lijst onder 'Belangrijkste voordelen', platte tekst, max 150 tekens", () => {
  assert.deepEqual(productHighlights(VOORDELEN), [
    "CAT8 RJ45 UTP internetkabel.",
    "Plug & Play: aansluiten en gebruiken.",
    "Plat en zwart ontwerp.",
  ])
  assert.deepEqual(productHighlights("<p>Geen lijst</p>"), [])
  // één bruikbaar punt is te weinig (Google: minimaal 2)
  const long = "x".repeat(151)
  assert.deepEqual(productHighlights(`<strong>Belangrijkste voordelen</strong><ul><li>Kort.</li><li>${long}</li></ul>`), [])
  // maximaal 6
  const many = `<strong>Belangrijkste voordelen</strong><ul>${"<li>Punt.</li>".repeat(9)}</ul>`
  assert.equal(productHighlights(many).length, 6)
})

test("specificaties uit de titel: alleen wat er staat", () => {
  assert.deepEqual(titleSpecs(CAT8), [
    { name: "Categorie", value: "CAT8" },
    { name: "Snelheid", value: "tot 40 Gbps" },
    { name: "Uitvoering", value: "Plat" },
    { name: "Kleur", value: "Zwart" },
    { name: "Lengte", value: "0,5 meter" },
  ])
  assert.deepEqual(titleSpecs("DisplayPort naar HDMI Kabel - 4K 60Hz - 1.8 Meter - DP Male naar HDMI Male"), [
    { name: "Beeld", value: "4K 60Hz" },
    { name: "Lengte", value: "1,8 meter" },
    { name: "Aansluiting", value: "DP Male naar HDMI Male" },
  ])
  assert.deepEqual(titleSpecs("Internet Kabel Koppelstuk - 1 naar 2 - RJ45 naar RJ45 - Verlengstuk - 2 Stuks"), [
    { name: "Aansluiting", value: "RJ45 naar RJ45" },
    { name: "Aantal", value: "2 stuks" },
  ])
  assert.deepEqual(titleSpecs("DisplayPort naar VGA Adapter Kabel - Full HD 60Hz - DP Male naar VGA Female"), [
    { name: "Beeld", value: "Full HD 60Hz" },
    { name: "Aansluiting", value: "DP Male naar VGA Female" },
  ])
  assert.deepEqual(titleSpecs("Iets zonder herkenbare delen"), [])
  assert.deepEqual(titleSpecs(null), [])
})

test("feed: Google-categorie, kleur, kenmerken en specificaties in het item; geen mpn", () => {
  const netCats = [
    { id: "pcat_net", name: "Netwerkkabels", handle: "netwerkkabels", parent_category_id: null },
    { id: "pcat_c8", name: "CAT8", handle: "cat8", parent_category_id: "pcat_net" },
  ]
  const { xml } = buildGoogleFeed({
    base,
    countryCode: "nl",
    categories: netCats,
    products: [product({ title: CAT8, description: VOORDELEN, categories: netCats })],
  })
  const [it] = items(xml)
  assert.deepEqual(field(it, "google_product_category"), ["1480"])
  assert.deepEqual(field(it, "product_type"), ["Netwerkkabels &gt; CAT8"])
  assert.deepEqual(field(it, "color"), ["Zwart"])
  assert.equal(field(it, "product_highlight").length, 3)
  assert.deepEqual(field(it, "product_highlight")[1], "Plug &amp; Play: aansluiten en gebruiken.")
  assert.deepEqual(field(it, "section_name"), Array(5).fill("Specificaties"))
  assert.deepEqual(field(it, "attribute_name"), ["Categorie", "Snelheid", "Uitvoering", "Kleur", "Lengte"])
  assert.deepEqual(field(it, "attribute_value"), ["CAT8", "tot 40 Gbps", "Plat", "Zwart", "0,5 meter"])
  assert.deepEqual(field(it, "mpn"), [], "geen fabrikantnummer in onze data: niet verzinnen")
  assert.deepEqual(field(it, "gtin"), ["8720648987908"])
  assert.deepEqual(field(it, "brand"), ["RC Choice"])
})

test("feed: product zonder herkenbare titel of lijst blijft geldig (alleen de categorie erbij)", () => {
  const { xml, items: n } = feed([product({ description: "<p>Kort.</p>" })])
  assert.equal(n, 1)
  const [it] = items(xml)
  assert.deepEqual(field(it, "product_highlight"), [])
  assert.deepEqual(field(it, "color"), [])
  assert.deepEqual(field(it, "google_product_category"), ["259"]) // testcategorieën zonder handle
})

test("feed BE in het Frans: zelfde id en prijs, Franse teksten, link naar /fr", () => {
  const handle = "displayport-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female"
  const nl = product({ handle, title: "DisplayPort naar VGA Adapter Kabel - Full HD 60Hz - DP Male naar VGA Female", description: null })
  const { xml, items: n } = feed([nl], "fr")
  assert.equal(n, 1)
  const [item] = items(xml)
  const [be] = items(feed([nl], "be").xml)
  for (const veld of ["id", "price", "gtin", "availability", "image_link", "google_product_category"])
    assert.deepEqual(field(item, veld), field(be, veld), veld)
  assert.deepEqual(field(item, "link"), [`${base}/fr/products/${handle}`])
  assert.match(field(item, "title")[0], /^Câble adaptateur DisplayPort vers VGA/)
  assert.ok(field(item, "product_highlight").length >= 2)
  assert.deepEqual(field(item, "color"), ["Noir"])
  assert.ok(field(item, "section_name").every((s) => s === "Spécifications"))
  assert.doesNotMatch(item, /[\u00a0\u202f]/)
  assert.doesNotMatch(item.replace(/<g:(link|image_link|additional_image_link)>[^<]*/g, ""), /\b(naar|kabel|zwart|met|voor)\b/i)
})

test("feed BE in het Frans: zonder kloppende vertaling niet in de feed", () => {
  for (const p of [product(), product({ handle: "displayport-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female", title: "DisplayPort naar VGA Adapter Kabel - 4K 30Hz" })]) {
    const { items: n, skipped } = feed([p], "fr")
    assert.equal(n, 0)
    assert.match(skipped[0].reason, /vertaling/)
  }
})
