import { test } from "node:test"
import assert from "node:assert/strict"
import {
  CATEGORY_CONTENT_HANDLES,
  categoryContent,
  faqJsonLd,
  nameInSentence,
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

test("ronde 2: alle categorieën met tekst", () => {
  assert.deepEqual(
    [...CATEGORY_CONTENT_HANDLES].sort(),
    [
      "audio-video",
      "cat6",
      "cat8",
      "displayport",
      "displayport-naar-hdmi",
      "mini-displayport",
      "netwerkkabels",
      "platte-netwerkkabels",
      "rj45-koppelstukken",
    ]
  )
  // elke categorie heeft de verzendvraag uit de gedeelde constanten
  for (const handle of CATEGORY_CONTENT_HANDLES) {
    const a = categoryContent(handle)!.faq.find((f) => /verzending/i.test(f.q))
    assert.ok(a, `${handle}: verzendvraag ontbreekt`)
    assert.ok(a!.a.includes(SHIPPING_COST_TEXT) && a!.a.includes(levertijdTekst()))
  }
})

test("ronde 2: specificaties gelijk aan de productdata", () => {
  // Bron: producttitels en -omschrijvingen in Medusa (stand 21-12-2026).
  const rows = (h: string) => categoryContent(h)!.table!.rows
  assert.deepEqual(rows("cat8").map((r) => [r[0], r[2]]), [["Plat", "40 Gbps"], ["Rond", "40 Gbps"]])
  assert.deepEqual(rows("cat6").map((r) => [r[0], r[2]]), [["Zwart", "1000 Mbps"], ["Wit", "1000 Mbps"]])
  assert.deepEqual(
    rows("platte-netwerkkabels").map((r) => [r[0], r[1], r[2]]),
    [["CAT6", "1000 Mbps", "Zwart of wit"], ["CAT7", "10 Gbps", "Zwart"], ["CAT8", "40 Gbps", "Zwart"]]
  )
  assert.deepEqual(rows("rj45-koppelstukken").map((r) => [r[0], r[3]]), [["1 naar 1", "2 stuks"], ["1 naar 2", "2 stuks"]])
  const dp = JSON.stringify(categoryContent("displayport"))
  for (const w of ["4K 30Hz", "4K 60Hz", "4K 120Hz", "8K 60Hz", "16K 120Hz", "Full HD 60Hz", "USB-voeding"]) {
    assert.ok(dp.includes(w), `displayport: "${w}" ontbreekt`)
  }
  const dph = JSON.stringify(categoryContent("displayport-naar-hdmi"))
  assert.ok(dph.includes("1, 1,8, 2 en 3 meter") && dph.includes("als beide apparaten dit ondersteunen"))
  const mini = JSON.stringify(categoryContent("mini-displayport"))
  for (const w of ["4K 30Hz", "4K 60Hz", "16K 60Hz", "1,8 of 3 meter"]) {
    assert.ok(mini.includes(w), `mini-displayport: "${w}" ontbreekt`)
  }
  // Audio & Video, stand 25-12-2026
  assert.deepEqual(rows("audio-video").map((r) => [r[0], r[1]]), [
    ["DisplayPort naar HDMI", "4K 30Hz, 4K 60Hz, 4K 120Hz of 8K 60Hz"],
    ["Mini DisplayPort naar HDMI", "4K 30Hz of 4K 60Hz"],
    ["DisplayPort naar VGA", "Full HD 60Hz"],
  ])
  assert.doesNotMatch(JSON.stringify(categoryContent("audio-video")), /USB-C/)
  // een koppelstuk 1 naar 2 is geen switch: op elke pagina die het noemt
  for (const h of ["netwerkkabels", "rj45-koppelstukken"]) {
    assert.match(JSON.stringify(categoryContent(h)), /geen netwerkswitch/)
  }
})

test("links tussen categorieteksten wijzen naar bestaande categorieën", () => {
  // Handles in Medusa (21-12-2026), inclusief de twee nieuwe categorieën.
  const known = new Set([
    "audio-video", "hdmi", "displayport", "mini-displayport", "usb-c-video", "displayport-naar-hdmi",
    "netwerkkabels", "cat6", "cat7", "cat8", "rj45-koppelstukken", "platte-netwerkkabels",
    "usb-kabels", "usb-2", "usb-3", "usb-c",
  ])
  for (const handle of CATEGORY_CONTENT_HANDLES) {
    for (const l of categoryContent(handle)!.links) {
      const m = l.href.match(/^\/categories\/(.+)$/)
      if (m) assert.ok(known.has(m[1]), `${handle}: onbekende categorie ${m[1]}`)
      assert.notEqual(l.href, `/categories/${handle}`, `${handle}: link naar zichzelf`)
    }
  }
})

test("categorienaam in een zin: productnamen houden hun hoofdletters", () => {
  assert.equal(nameInSentence("Netwerkkabels"), "netwerkkabels")
  assert.equal(nameInSentence("Platte netwerkkabels"), "platte netwerkkabels")
  assert.equal(nameInSentence("Koppelstukken & splitters"), "koppelstukken & splitters")
  assert.equal(nameInSentence("CAT8"), "CAT8")
  assert.equal(nameInSentence("DisplayPort naar HDMI"), "DisplayPort naar HDMI")
  assert.equal(nameInSentence("Mini DisplayPort"), "Mini DisplayPort")
  assert.equal(nameInSentence("Netzwerkkabel", "de"), "Netzwerkkabel")
})
