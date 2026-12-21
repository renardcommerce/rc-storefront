import { test } from "node:test"
import assert from "node:assert/strict"
import {
  CATEGORY_CONTENT_HANDLES,
  categoryContent,
  faqJsonLd,
} from "./categories"
import { levertijdTekst } from "../util/levering"
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST_TEXT } from "../util/shipping"

test("onbekende categorie: geen tekst", () => {
  assert.equal(categoryContent("bestaat-niet"), null)
  assert.equal(categoryContent(undefined), null)
})

test("elke categorietekst volgt het sjabloon", () => {
  assert.ok(CATEGORY_CONTENT_HANDLES.includes("netwerkkabels"))
  for (const handle of CATEGORY_CONTENT_HANDLES) {
    const c = categoryContent(handle)!
    // intro is ook de meta description
    assert.ok(c.intro.length >= 80 && c.intro.length <= 170, `${handle}: intro ${c.intro.length} tekens`)
    assert.ok(c.sections.length >= 2, `${handle}: minstens 2 uitlegblokken`)
    for (const s of c.sections) {
      assert.ok(s.heading && (s.paragraphs?.length || s.items?.length), `${handle}: leeg blok`)
    }
    assert.ok(c.faq.length >= 4 && c.faq.length <= 8, `${handle}: 4 tot 8 vragen`)
    for (const f of c.faq) {
      assert.ok(f.q.endsWith("?"), `${handle}: vraag zonder vraagteken: ${f.q}`)
      assert.ok(f.a.length >= 40, `${handle}: te kort antwoord op ${f.q}`)
    }
    // platte tekst: geen HTML en geen prijzen of voorraad in vaste tekst
    const all = JSON.stringify(c)
    assert.doesNotMatch(all, /<[a-z/]/i, `${handle}: HTML in tekst`)
    assert.doesNotMatch(all, /op voorraad|uitverkocht/i, `${handle}: voorraad in tekst`)
    for (const l of c.links) {
      assert.match(l.href, /^\/(categories|content|store)(\/|$)/, `${handle}: link ${l.href}`)
    }
    if (c.table) {
      for (const r of c.table.rows) assert.equal(r.length, c.table.head.length)
    }
  }
})

test("netwerkkabels: specificaties gelijk aan de productdata", () => {
  const c = categoryContent("netwerkkabels")!
  // Bron: producttitels in Medusa ("CAT6 ... tot 1000Mbps", "CAT7 ... tot 10Gbps", "CAT8 ... tot 40Gbps").
  assert.deepEqual(
    c.table!.rows.map((r) => [r[0], r[1]]),
    [
      ["CAT6", "1000 Mbps"],
      ["CAT7", "10 Gbps"],
      ["CAT8", "40 Gbps"],
    ]
  )
  const text = JSON.stringify(c)
  for (const w of ["RJ45", "plat", "rond", "koppelstuk", "geen netwerkswitch"]) {
    assert.ok(text.toLowerCase().includes(w.toLowerCase()), `"${w}" ontbreekt`)
  }
})

test("verzendinfo komt uit de gedeelde constanten", () => {
  const a = categoryContent("netwerkkabels")!.faq.find((f) => /verzending/i.test(f.q))!.a
  assert.ok(a.includes(SHIPPING_COST_TEXT))
  assert.ok(a.includes(`€ ${FREE_SHIPPING_THRESHOLD}`))
  assert.ok(a.includes(levertijdTekst()))
})

test("FAQ-JSON-LD: zelfde vragen en antwoorden als op de pagina", () => {
  const c = categoryContent("netwerkkabels")!
  const ld = faqJsonLd(c.faq)
  assert.equal(ld["@type"], "FAQPage")
  assert.equal(ld.mainEntity.length, c.faq.length)
  assert.deepEqual(
    ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
    c.faq.map((f) => [f.q, f.a])
  )
})
