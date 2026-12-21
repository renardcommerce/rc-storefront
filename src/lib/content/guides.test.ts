import { test } from "node:test"
import assert from "node:assert/strict"
import { GUIDES, guideWordCount, publishedGuideSlugs } from "./guides"
import { CONTENT_PAGES } from "./pages"

test("koopgidsen: vorm en lengte", () => {
  const slugs = Object.keys(GUIDES)
  assert.equal(slugs.length, 3)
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
  }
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
})
