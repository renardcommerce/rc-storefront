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

test("feed: bestanden voor NL en BE, verder niets", () => {
  assert.deepEqual(GOOGLE_FEED_FILES, { "google-nl.xml": "nl", "google-be.xml": "be" })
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
