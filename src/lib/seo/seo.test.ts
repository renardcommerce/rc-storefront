// Draaien: npm run test:specs
import assert from "node:assert/strict"
import { test } from "node:test"

import { breadcrumbJsonLd, canonicalPath, isShopCountry, metaText, seoPage, seoTitle } from "./index"

test("titel: merknaam, paginanummer pas vanaf pagina 2", () => {
  assert.equal(seoTitle("Alle producten"), "Alle producten | RC Choice")
  assert.equal(seoTitle("Alle producten", 1), "Alle producten | RC Choice")
  assert.equal(seoTitle("Alle producten", 3), "Alle producten – pagina 3 | RC Choice")
})

test("canonical: zonder ?page= op pagina 1, met ?page= vanaf 2", () => {
  assert.equal(canonicalPath("/nl/store"), "/nl/store")
  assert.equal(canonicalPath("/nl/store", 1), "/nl/store")
  assert.equal(canonicalPath("/nl/categories/hdmi", 2), "/nl/categories/hdmi?page=2")
})

test("metaText: HTML eruit, fallback bij leeg, max 155 tekens", () => {
  assert.equal(metaText("<p>Dit &amp; dat</p>", "x"), "Dit & dat")
  assert.equal(metaText(null, "Fallback"), "Fallback")
  assert.equal(metaText("   ", "Fallback"), "Fallback")
  const long = metaText("a".repeat(300), "x")
  assert.equal(long.length, 155)
  assert.ok(long.endsWith("..."))
})

test("BreadcrumbList: posities en absolute URL's", () => {
  const ld = breadcrumbJsonLd(
    [
      { name: "Home", path: "/nl" },
      { name: "Alle producten", path: "/nl/store" },
    ],
    "https://example.test/"
  )
  assert.equal(ld["@type"], "BreadcrumbList")
  assert.deepEqual(ld.itemListElement, [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://example.test/nl" },
    { "@type": "ListItem", position: 2, name: "Alle producten", item: "https://example.test/nl/store" },
  ])
})

test("seoPage: ongeldig of 1 geeft 1", () => {
  assert.equal(seoPage(undefined), 1)
  for (const raw of ["0", "-1", "abc", "2.5", "", "1"]) assert.equal(seoPage(raw), 1, raw)
  assert.equal(seoPage(["2", "3"]), 1)
  assert.equal(seoPage("15"), 15)
})

test("hreflang: elke markt en x-default uit de canonical", async () => {
  const { languageAlternates, withLanguageAlternates } = await import("./index")
  assert.deepEqual(languageAlternates("/be/products/hdmi?page=2"), {
    "nl-NL": "/nl/products/hdmi?page=2",
    "nl-BE": "/be/products/hdmi?page=2",
    "fr-BE": "/fr/products/hdmi?page=2",
    en: "/en/products/hdmi?page=2",
    "de-BE": "/de/products/hdmi?page=2",
    "x-default": "/nl/products/hdmi?page=2",
  })
  assert.deepEqual(languageAlternates("/nl"), { "nl-NL": "/nl", "nl-BE": "/be", "fr-BE": "/fr", en: "/en", "de-BE": "/de", "x-default": "/nl" })
  assert.equal(languageAlternates("/es/store"), null)
  assert.equal(languageAlternates("https://x/nl"), null)
  const m = withLanguageAlternates({ title: "t", alternates: { canonical: "/nl/store" } })
  assert.equal((m.alternates?.languages as any)["nl-BE"], "/be/store")
  assert.deepEqual(withLanguageAlternates({ title: "t" }), { title: "t" })
})

test("sitemap: absolute hreflang-URL's, andere hosts ongemoeid", async () => {
  const { withSitemapAlternates } = await import("./index")
  const e = withSitemapAlternates({ url: "https://shop.rcchoice.nl/nl/products/a" }, "https://shop.rcchoice.nl")
  assert.equal(e.alternates?.languages["nl-BE"], "https://shop.rcchoice.nl/be/products/a")
  assert.equal(e.alternates?.languages["x-default"], "https://shop.rcchoice.nl/nl/products/a")
  assert.deepEqual(withSitemapAlternates({ url: "https://elders.nl/nl" }, "https://shop.rcchoice.nl"), { url: "https://elders.nl/nl" })
})

test("isShopCountry: alleen nl en be, geen bestandsnamen of andere woorden", () => {
  for (const cc of ["nl", "be"]) assert.equal(isShopCountry(cc), true)
  for (const x of ["bestaat-niet.txt", "nl.txt", "onlangs", "NL", "es", "", "constructor"]) {
    assert.equal(isShopCountry(x), false, x)
  }
})
