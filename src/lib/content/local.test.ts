import assert from "node:assert/strict"
import { test } from "node:test"

import { MARKETS, type Lang } from "../i18n/markets"
import { CATEGORY_CONTENT_HANDLES, categoryContent } from "./categories"
import { deProducts } from "./de/products"
import { enProducts } from "./en/products"
import { frProducts } from "./fr/products"
import { GUIDES } from "./guides"
import { HOME_INTRO, homeIntro } from "./home"
import { isLegalConcept, LEGAL_CONCEPT, localCategoryContent, localPage, localProductText } from "./local"
import { CONTENT_PAGES } from "./pages"
import { PRODUCT_TEXT_HANDLES, productText } from "./product-texts"

// Decimale punt (Engels) telt als decimale komma.
const getallen = (s: string) => (s.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(".", ",")).sort()
const TALEN = [
  { lang: "fr", products: frProducts },
  { lang: "en", products: enProducts },
  { lang: "de", products: deProducts },
] as const

test("Nederlands blijft precies de bron", () => {
  for (const h of PRODUCT_TEXT_HANDLES) assert.equal(localProductText(h, "nl"), productText(h))
  for (const h of CATEGORY_CONTENT_HANDLES) assert.equal(localCategoryContent(h, "nl"), categoryContent(h))
  assert.equal(homeIntro("nl"), HOME_INTRO)
})

for (const { lang, products } of TALEN) {
  test(`${lang}: alle 14 producten, zelfde opbouw en zelfde waarden als het Nederlands`, () => {
    assert.deepEqual(Object.keys(products).sort(), [...PRODUCT_TEXT_HANDLES].sort())
    const metas = new Set<string>()
    for (const h of PRODUCT_TEXT_HANDLES) {
      const nl = productText(h)!
      const x = localProductText(h, lang)!
      assert.equal(x.specs.length, nl.specs.length, `${h}: specs`)
      nl.specs.forEach((s, i) => assert.deepEqual(getallen(x.specs[i].value), getallen(s.value), `${h}: ${s.label}`))
      assert.equal(x.suitableFor.length, nl.suitableFor.length, `${h}: geschikt voor`)
      assert.equal(x.notFor.length, nl.notFor.length, `${h}: niet geschikt voor`)
      assert.equal(x.faq.length, nl.faq.length, `${h}: vragen`)
      assert.ok(x.meta.length >= 100 && x.meta.length <= 160, `${h}: meta ${x.meta.length} tekens`)
      metas.add(x.meta)
      assert.doesNotMatch(JSON.stringify(x), lang === "de" ? /\b(het|een|naar|voor|niet)\b/i : /\b(de|het|een|kabel|naar|voor|niet)\b(?! )/i, `${h}: Nederlands woord`)
      // titel en omschrijving: zelfde getallen in elke taal
      assert.deepEqual(getallen(products[h].title), getallen(frProducts[h].title), `${h}: titel`)
      assert.deepEqual(getallen(products[h].description), getallen(frProducts[h].description), `${h}: omschrijving`)
    }
    assert.equal(metas.size, PRODUCT_TEXT_HANDLES.length, "dubbele meta description")
  })

  test(`${lang}: homepage en alle categorieteksten, zelfde opbouw, links en getallen`, () => {
    const links = (x: typeof HOME_INTRO) => x.groups.flatMap((g) => [g.href, ...g.links.map((l) => l.href)])
    assert.deepEqual(links(homeIntro(lang)), links(HOME_INTRO))
    assert.notEqual(homeIntro(lang).heading, HOME_INTRO.heading)
    for (const h of CATEGORY_CONTENT_HANDLES) {
      const nl = categoryContent(h)!
      const x = localCategoryContent(h, lang)!
      assert.notEqual(x.intro, nl.intro, `${h}: niet vertaald`)
      assert.ok(x.intro.length <= 155, `${h}: intro ${x.intro.length} tekens`)
      assert.equal(x.sections.length, nl.sections.length, h)
      assert.equal(x.faq.length, nl.faq.length, h)
      assert.deepEqual(x.links.map((l) => l.href), nl.links.map((l) => l.href), h)
      assert.deepEqual(x.table?.rows.map((r) => getallen(r.join(" "))), nl.table?.rows.map((r) => getallen(r.join(" "))), h)
    }
  })
}

const zelfdeBlokken = (slug: string, lang: Lang) => {
  const nl = localPage(slug, "nl")!
  const x = localPage(slug, lang)!
  assert.notEqual(x.description, nl.description, `${lang}/${slug}: niet vertaald`)
  assert.deepEqual(x.blocks.map((b) => b.type), nl.blocks.map((b) => b.type), slug)
  x.blocks.forEach((b, i) => {
    const n = nl.blocks[i]
    if (b.type === "link" && n.type === "link") assert.equal(b.href, n.href, slug)
    // Het Duits noemt Klantreviews nog niet: die tekst is niet goedgekeurd en de vraag staat daar uit (src/lib/reviews.ts).
    const telt = (item: string) => lang !== "de" || slug !== "privacybeleid" || !item.includes("Google Klantreviews")
    if (b.type === "ul" && n.type === "ul") assert.equal(b.items.length, n.items.filter(telt).length, `${slug}, lijst ${i + 1}`)
    assert.deepEqual(getallen(JSON.stringify(b)), getallen(JSON.stringify(n)), `${lang}/${slug}, blok ${i + 1}`)
  })
}

test("alle koopgidsen, zelfde blokken, links en getallen", () => {
  for (const [slug, nl] of Object.entries(GUIDES)) {
    assert.equal(localPage(slug, "nl"), nl)
    for (const { lang } of TALEN) {
      zelfdeBlokken(slug, lang)
      const x = localPage(slug, lang)!
      assert.ok(x.description.length <= 160, `${lang}/${slug}: description ${x.description.length} tekens`)
    }
  }
})

test("alle service- en juridische pagina's, zelfde blokken, links en getallen", () => {
  for (const [slug, nl] of Object.entries(CONTENT_PAGES)) {
    assert.equal(localPage(slug, "nl"), nl)
    for (const { lang } of TALEN) zelfdeBlokken(slug, lang)
  }
})

test("een taal mag niet live zolang de juridische teksten een concept zijn", () => {
  assert.equal(isLegalConcept("algemene-voorwaarden", "nl"), false)
  for (const lang of LEGAL_CONCEPT) assert.notEqual(MARKETS.find((m) => m.lang === lang)?.status, "live", lang)
})
