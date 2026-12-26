import { test } from "node:test"
import assert from "node:assert/strict"
import { GUIDES, guideWordCount, guidesForCategory, guidesForProduct, GUIDE_PRODUCTS, publishedGuideSlugs, RELATED_MAX, relatedGuides } from "./guides"
import { CONTENT_PAGES } from "./pages"
import { PRODUCT_TEXT_HANDLES } from "./product-texts"
import { CATEGORY_CONTENT_HANDLES, categoryContent } from "./categories"
import { CAT6_10G_ONZE_KABELS, CAT6_10G_STANDAARD } from "./category-texts"

test("koopgidsen: vorm en lengte", () => {
  const slugs = Object.keys(GUIDES)
  assert.equal(slugs.length, 19)
  assert.equal(new Set(Object.values(GUIDES).map((g) => g.title)).size, slugs.length, "dubbele titel")
  assert.equal(new Set(Object.values(GUIDES).map((g) => g.keyword)).size, slugs.length, "dubbel zoekwoord")
  for (const slug of slugs) {
    const g = GUIDES[slug]
    assert.match(slug, /^[a-z0-9-]+$/)
    assert.ok(!CONTENT_PAGES[slug], `${slug}: botst met een bestaande pagina`)
    assert.ok(g.description.length >= 80 && g.description.length <= 170, `${slug}: description ${g.description.length}`)
    const words = guideWordCount(g)
    assert.ok(words >= 300 && words <= 700, `${slug}: ${words} woorden`)
    assert.ok(g.blocks.filter((b) => b.type === "h").length >= 4, `${slug}: te weinig tussenkoppen`)
    // minstens één link naar een categorie
    const links = g.blocks.filter((b) => b.type === "link")
    assert.ok(links.some((l) => l.type === "link" && l.href.startsWith("/categories/")), `${slug}: geen categorielink`)
    const all = JSON.stringify(g.blocks)
    assert.doesNotMatch(all, /<[a-z/]/i, `${slug}: HTML in tekst`)
    assert.doesNotMatch(all, /€|op voorraad|uitverkocht/i, `${slug}: prijs of voorraad in tekst`)
    // links alleen naar bestaande categorieën met eigen tekst
    for (const l of links) {
      if (l.type !== "link") continue
      const handle = l.href.match(/^\/categories\/([a-z0-9-]+)$/)?.[1]
      assert.ok(handle && CATEGORY_CONTENT_HANDLES.includes(handle), `${slug}: link ${l.href}`)
    }
  }
})

const GIDS_7 = "laptop-aansluiten-op-tv-of-monitor"

test("koopgidsen: alle 19 gepubliceerd", () => {
  // Akkoord R 22-12-2026 (gids 1 t/m 6 en 8 t/m 10), 24-12-2026 (gids 7) 25-12-2026 (11 t/m 16) en 26-12-2026 (17 t/m 19, opdracht SEO-teksten).
  for (const g of Object.values(GUIDES)) assert.equal(g.concept, false, g.title)
  assert.equal(publishedGuideSlugs().length, 19)
  assert.ok(guidesForCategory("displayport-naar-hdmi").some((g) => g.slug === "displayport-naar-hdmi-geen-beeld"))
  assert.ok(guidesForCategory("displayport").some((g) => g.slug === GIDS_7))
})

test("koopgidsen op de categorie: alleen gepubliceerd, alleen categorieën met tekst", () => {
  for (const [slug, g] of Object.entries(GUIDES)) {
    assert.ok(g.categories.length >= 1, `${slug}: geen categorie`)
    for (const h of g.categories) assert.ok(CATEGORY_CONTENT_HANDLES.includes(h), `${slug}: categorie ${h}`)
  }
  // elke gepubliceerde gids is vanaf minstens één categorie bereikbaar
  const linked = new Set(CATEGORY_CONTENT_HANDLES.flatMap((h) => guidesForCategory(h).map((g) => g.slug)))
  assert.deepEqual([...linked].sort(), publishedGuideSlugs().sort())
  assert.ok(linked.has(GIDS_7))
  assert.deepEqual(guidesForCategory("netwerkkabels").map((g) => g.slug), [
    "welke-netwerkkabel-heb-ik-nodig",
    "verschil-cat6-cat7-cat8",
    "netwerkkabel-verlengen",
    "platte-of-ronde-netwerkkabel",
    "wifi-of-kabel",
    "maximale-lengte-netwerkkabel",
    "netwerkbekabeling-in-huis",
    "internetkabel-werkt-niet",
  ])
  assert.deepEqual(guidesForCategory("mini-displayport").map((g) => g.slug), [GIDS_7, "mini-displayport-naar-hdmi-waar-op-letten"])
  assert.deepEqual(guidesForCategory("bestaat-niet"), [])
})

test("koopgidsen op het product: elk bestelbaar product heeft er 2 of 3, passend bij de aansluiting", () => {
  for (const h of PRODUCT_TEXT_HANDLES) {
    const g = guidesForProduct(h)
    assert.ok(g.length >= 2 && g.length <= 3, `${h}: ${g.length} gidsen`)
    assert.ok(g.every((x) => publishedGuideSlugs().includes(x.slug)), h)
  }
  const eerste = (h: string) => guidesForProduct(PRODUCT_TEXT_HANDLES.find((x) => x.startsWith(h)))[0].slug
  assert.equal(eerste("mini-displayport-naar-hdmi"), "mini-displayport-naar-hdmi-waar-op-letten")
  assert.equal(eerste("displayport-naar-vga"), "displayport-naar-vga-oude-monitor-of-beamer")
  assert.equal(eerste("displayport-naar-hdmi"), "displayport-naar-hdmi-kabel-of-adapter")
  assert.equal(eerste("internet-kabel-koppelstuk"), "netwerkkabel-verlengen")
  assert.deepEqual(guidesForProduct("bestaat-niet"), [])
  assert.deepEqual(guidesForProduct(null), [])
})

test("producten bij de gids: elke gids 1 tot 3 bekende producten, geen dubbele", () => {
  assert.ok(!GUIDE_PRODUCTS["netwerkkabel-verlengen"].some((h) => h.includes("1-naar-2")), "1 naar 2 verlengt niet")
  assert.deepEqual(Object.keys(GUIDE_PRODUCTS).sort(), Object.keys(GUIDES).sort())
  for (const [slug, handles] of Object.entries(GUIDE_PRODUCTS)) {
    assert.ok(handles.length >= 1 && handles.length <= 3, slug)
    assert.equal(new Set(handles).size, handles.length, slug)
    for (const h of handles) assert.ok(PRODUCT_TEXT_HANDLES.includes(h) || h.includes("koppelstuk-1-naar-1-"), `${slug}: onbekend product ${h}`)
  }
})

test("meer uit de kennisbank: concept toont alles, gepubliceerd alleen gepubliceerd", () => {
  const [first, second] = Object.keys(GUIDES)
  // uitgangspunt voor deze test: alles op concept; daarna de echte stand terugzetten
  const was = Object.fromEntries(Object.entries(GUIDES).map(([s, g]) => [s, g.concept]))
  for (const g of Object.values(GUIDES)) g.concept = true
  assert.equal(relatedGuides(first).length, 18)
  assert.ok(!relatedGuides(first).some((g) => g.slug === first))
  assert.deepEqual(relatedGuides("bestaat-niet"), [])
  // gepubliceerde gids: geen links naar concepten
  try {
    GUIDES[first].concept = false
    assert.deepEqual(relatedGuides(first), [])
    GUIDES[second].concept = false
    assert.deepEqual(relatedGuides(first).map((g) => g.slug), [second])
    // een concept blijft alles tonen, ook de gepubliceerde
    assert.equal(relatedGuides(Object.keys(GUIDES)[2]).length, 18)
  } finally {
    for (const [s, g] of Object.entries(GUIDES)) g.concept = was[s]
  }
  // echte stand: hooguit 6, de gidsen over hetzelfde onderwerp eerst
  for (const s of Object.keys(GUIDES)) assert.equal(relatedGuides(s).length, RELATED_MAX, s)
  assert.ok(relatedGuides(GIDS_7).slice(0, 3).every((x) => GUIDES[x.slug].categories.includes("audio-video")))
  assert.ok(relatedGuides("cat6-snelheid").slice(0, 2).every((x) => GUIDES[x.slug].categories.includes("cat6")))
})

test("CAT6-nuance: standaard en eigen opgave staan naast elkaar", () => {
  const g = JSON.stringify(GUIDES["verschil-cat6-cat7-cat8"])
  assert.ok(g.includes(CAT6_10G_STANDAARD) && g.includes(CAT6_10G_ONZE_KABELS))
  assert.match(CAT6_10G_STANDAARD, /tot ongeveer 55 meter.*tot 10 Gbps/)
  assert.match(CAT6_10G_ONZE_KABELS, /opgegeven tot 1000 Mbps/)
  for (const h of ["cat6", "netwerkkabels"]) {
    const c = categoryContent(h)!
    assert.ok(JSON.stringify(c).includes(CAT6_10G_STANDAARD), `${h}: nuance ontbreekt`)
    assert.ok(JSON.stringify(c).includes(CAT6_10G_ONZE_KABELS), `${h}: eigen opgave ontbreekt`)
    // de tabel blijft gelijk aan de productdata
    assert.ok(c.table!.rows.some((r) => r.includes("1000 Mbps")), `${h}: tabel`)
    assert.ok(!JSON.stringify(c.table).includes("55 meter"), `${h}: nuance in tabel`)
  }
})

test("gids 7: alleen wat te bestellen is, met de juiste cijfers", () => {
  const g = JSON.stringify(GUIDES[GIDS_7])
  for (const w of ["1,8 of 3 meter", "4K 30Hz is er een kabel van 3 meter", "compacte adapter voor 4K 60Hz", "Full HD bij 60Hz"]) {
    assert.ok(g.includes(w), `"${w}" ontbreekt`)
  }
  // Niet bestelbaar op 24-12-2026: DisplayPort naar DisplayPort en Mini DisplayPort-kabels met vaste lengte.
  assert.doesNotMatch(g, /naar DisplayPort:|DisplayPort-kabel van 1, 2/)
})

test("koopgidsen in concept staan niet in de sitemap", () => {
  const published = publishedGuideSlugs()
  for (const [slug, g] of Object.entries(GUIDES)) {
    assert.equal(published.includes(slug), !g.concept)
  }
})

test("koopgidsen: specificaties gelijk aan de productdata", () => {
  const all = JSON.stringify(GUIDES)
  // Bron: producttitels in Medusa.
  assert.match(all, /CAT6: tot 1000 Mbps/)
  assert.match(all, /CAT7: tot 10 Gbps/)
  assert.match(all, /CAT8: tot 40 Gbps/)
  assert.match(all, /geen netwerkswitch/)
  assert.match(all, /per 2 stuks/)
  // Gids 4 t/m 10, bron: producttitels en -omschrijvingen (21-12-2026).
  const g = (slug: string) => JSON.stringify(GUIDES[slug])
  assert.match(g("platte-of-ronde-netwerkkabel"), /allebei tot 40 Gbps/)
  // Nagelezen tegen de productdata op 22-12-2026.
  assert.match(g("welke-netwerkkabel-heb-ik-nodig"), /bedoeld voor gebruik binnen/)
  assert.match(g("displayport-naar-hdmi-kabel-of-adapter"), /software installeren is meestal niet nodig/)
  assert.match(g("displayport-naar-hdmi-kabel-of-adapter"), /actieve kabel en adapterkabel krijgen voeding via USB/)
  assert.match(g("laptop-aansluiten-op-tv-of-monitor"), /HDMI- of USB-C-uitgang/)
  assert.doesNotMatch(all, /niet hoeft te vervangen|in een minuut|gereedschap/)
  assert.match(g("displayport-naar-hdmi-kabel-of-adapter"), /1, 1,8, 2 en 3 meter/)
  for (const w of ["4K 30Hz", "4K 60Hz", "4K 120Hz", "8K 60Hz", "USB-voeding"]) {
    assert.ok(g("4k-30hz-of-60hz-displayport-naar-hdmi").includes(w), `gids 6: "${w}" ontbreekt`)
  }
  assert.match(g("mini-displayport-naar-hdmi-waar-op-letten"), /1,8 en 3 meter/)
  for (const w of ["Full HD 1080p bij 60Hz", "circa 0,15 meter", "geen geluid", "niet meegeleverd"]) {
    assert.ok(g("displayport-naar-vga-oude-monitor-of-beamer").includes(w), `gids 9: "${w}" ontbreekt`)
  }
  // één richting: in elke gids over DisplayPort naar HDMI of VGA
  for (const slug of [
    "displayport-naar-hdmi-kabel-of-adapter",
    "4k-30hz-of-60hz-displayport-naar-hdmi",
    "laptop-aansluiten-op-tv-of-monitor",
    "mini-displayport-naar-hdmi-waar-op-letten",
    "displayport-naar-vga-oude-monitor-of-beamer",
  ]) {
    assert.match(g(slug), /één richting|niet andersom|alleen van DisplayPort/, `${slug}: richting ontbreekt`)
  }
})

test("gids 13 t/m 16: gelijk aan de productdata", () => {
  // Bron: titels en omschrijvingen in Medusa, 25-12-2026.
  const g = (slug: string) => JSON.stringify(GUIDES[slug])
  for (const w of ["geen netwerkswitch", "per 2 stuks", "niet twee apparaten tegelijk", "geen voeding of software"]) {
    assert.ok(g("netwerkkabel-splitsen").includes(w), `gids 13: "${w}" ontbreekt`)
  }
  assert.ok(g("cat6-snelheid").includes(CAT6_10G_STANDAARD) && g("cat6-snelheid").includes(CAT6_10G_ONZE_KABELS))
  assert.match(g("cat6-snelheid"), /tot 1000 Mbps/)
  assert.match(g("netwerkkabel-wegwerken"), /CAT6 in het wit, tot 1000 Mbps/)
  assert.match(g("netwerkkabel-wegwerken"), /bedoeld voor gebruik binnen/)
  assert.match(g("displayport-naar-hdmi-geen-geluid"), /als beide apparaten dat ondersteunen/)
  assert.match(g("displayport-naar-hdmi-geen-geluid"), /VGA geeft alleen beeld door/)
})
