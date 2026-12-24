import assert from "node:assert/strict"
import { test } from "node:test"

import { CATEGORY_CONTENT_HANDLES, categoryContent } from "./categories"
import { MARKETS } from "../i18n/markets"
import { GUIDES } from "./guides"
import { CONTENT_PAGES } from "./pages"
import { FR_LEGAL_CONCEPT, isLegalConcept, localCategoryContent, localPage, localProductText } from "./local"
import { PRODUCT_TEXT_HANDLES, productText } from "./product-texts"
import { frProducts } from "./fr/products"

const getallen = (s: string) => (s.match(/\d+(?:,\d+)?/g) ?? []).sort()

test("Nederlands blijft precies de bron", () => {
  for (const h of PRODUCT_TEXT_HANDLES) assert.equal(localProductText(h, "nl"), productText(h))
  for (const h of CATEGORY_CONTENT_HANDLES) assert.equal(localCategoryContent(h, "nl"), categoryContent(h))
})

test("Frans: alle 14 producten, zelfde opbouw en zelfde waarden als het Nederlands", () => {
  assert.deepEqual(Object.keys(frProducts).sort(), [...PRODUCT_TEXT_HANDLES].sort())
  const metas = new Set<string>()
  for (const h of PRODUCT_TEXT_HANDLES) {
    const nl = productText(h)!
    const fr = localProductText(h, "fr")!
    assert.equal(fr.specs.length, nl.specs.length, `${h}: specs`)
    nl.specs.forEach((s, i) => assert.deepEqual(getallen(fr.specs[i].value), getallen(s.value), `${h}: ${s.label}`))
    assert.equal(fr.suitableFor.length, nl.suitableFor.length, `${h}: geschikt voor`)
    assert.equal(fr.notFor.length, nl.notFor.length, `${h}: niet geschikt voor`)
    assert.equal(fr.faq.length, nl.faq.length, `${h}: vragen`)
    assert.ok(fr.meta.length >= 100 && fr.meta.length <= 160, `${h}: meta ${fr.meta.length} tekens`)
    metas.add(fr.meta)
    assert.doesNotMatch(JSON.stringify(fr), /\b(de|het|een|kabel|naar|voor|niet)\b(?! )/i, `${h}: Nederlands woord`)
  }
  assert.equal(metas.size, PRODUCT_TEXT_HANDLES.length, "dubbele meta description")
})

test("Frans: alle categorieteksten, zelfde opbouw, links en getallen", () => {
  for (const h of CATEGORY_CONTENT_HANDLES) {
    const nl = categoryContent(h)!
    const fr = localCategoryContent(h, "fr")!
    assert.notEqual(fr.intro, nl.intro, `${h}: niet vertaald`)
    assert.ok(fr.intro.length <= 155, `${h}: intro ${fr.intro.length} tekens`)
    assert.equal(fr.sections.length, nl.sections.length, h)
    assert.equal(fr.faq.length, nl.faq.length, h)
    assert.deepEqual(fr.links.map((l) => l.href), nl.links.map((l) => l.href), h)
    assert.deepEqual(fr.table?.rows.map((r) => getallen(r.join(" "))), nl.table?.rows.map((r) => getallen(r.join(" "))), h)
  }
})

test("Frans: alle koopgidsen, zelfde blokken, links en getallen", () => {
  for (const [slug, nl] of Object.entries(GUIDES)) {
    const fr = localPage(slug, "fr")!
    assert.equal(localPage(slug, "nl"), nl)
    assert.notEqual(fr.title, nl.title, `${slug}: niet vertaald`)
    assert.ok(fr.description.length <= 160, `${slug}: description ${fr.description.length} tekens`)
    assert.deepEqual(fr.blocks.map((b) => b.type), nl.blocks.map((b) => b.type), slug)
    fr.blocks.forEach((b, i) => {
      const n = nl.blocks[i]
      if (b.type === "link" && n.type === "link") assert.equal(b.href, n.href, slug)
      assert.deepEqual(getallen(JSON.stringify(b)), getallen(JSON.stringify(n)), `${slug}, blok ${i + 1}`)
    })
  }
})

test("Frans: alle service- en juridische pagina's, zelfde blokken, links en getallen", () => {
  for (const [slug, nl] of Object.entries(CONTENT_PAGES)) {
    const fr = localPage(slug, "fr")!
    assert.equal(localPage(slug, "nl"), nl)
    assert.notEqual(fr.description, nl.description, `${slug}: niet vertaald`)
    assert.deepEqual(fr.blocks.map((b) => b.type), nl.blocks.map((b) => b.type), slug)
    fr.blocks.forEach((b, i) => {
      const n = nl.blocks[i]
      if (b.type === "link" && n.type === "link") assert.equal(b.href, n.href, slug)
      if (b.type === "ul" && n.type === "ul") assert.equal(b.items.length, n.items.length, `${slug}, lijst ${i + 1}`)
      assert.deepEqual(getallen(JSON.stringify(b)), getallen(JSON.stringify(n)), `${slug}, blok ${i + 1}`)
    })
  }
})

test("Frans mag niet live zolang de juridische teksten een concept zijn", () => {
  assert.equal(isLegalConcept("algemene-voorwaarden", "fr"), FR_LEGAL_CONCEPT)
  assert.equal(isLegalConcept("algemene-voorwaarden", "nl"), false)
  if (FR_LEGAL_CONCEPT) assert.notEqual(MARKETS.find((m) => m.lang === "fr")?.status, "live")
})
