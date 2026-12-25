import assert from "node:assert/strict"
import { test } from "node:test"

import { PRODUCT_TEXT_HANDLES } from "../content/product-texts"
import { AANVULLING, BRON } from "../content/vertalingen"
import { localCategory, localItems, localProduct } from "./catalog"
import { ontbrekend, zonderProducttekst } from "./coverage"
import { missingKeys } from "./index"

const CAT8 = "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-platte-utp-kabel-zwart-2-meter"
const bron = BRON[CAT8]
const TALEN = ["fr", "en", "de"] as const

test("elke eigen vertaling heeft een vastgelegde Nederlandse bron", () => {
  assert.deepEqual(PRODUCT_TEXT_HANDLES.filter((h) => !BRON[h]), [])
  for (const l of TALEN) for (const h of Object.keys(AANVULLING[l]!.producten)) assert.ok(BRON[h], `${l}: ${h}`)
})

test("geen lege of Nederlandse schermteksten en productteksten", () => {
  for (const l of TALEN) {
    assert.deepEqual(missingKeys(l), [])
    assert.deepEqual(zonderProducttekst(l), [])
  }
})

test("nieuw product: bekende titel gaat vanzelf goed, onbekende wordt gemeld en blijft Nederlands", () => {
  const bekend = { handle: "n1", title: "HDMI naar HDMI Kabel - 8K 60Hz - 7 Meter", description: "<p>Tekst</p>" }
  const vreemd = { handle: "n2", title: "HDMI Splitter - 1 Meter", description: "<p>Een splitter</p>", material: "Rubber" }
  for (const l of TALEN) {
    assert.deepEqual(ontbrekend([bekend], [], l), [])
    assert.deepEqual(ontbrekend([{ ...bekend, bestelbaar: true }], [], l).map((p) => p.stand), ["kort"])
    const punten = ontbrekend([vreemd], [{ handle: "splitters", name: "Splitters en schakelaars" }, { handle: "hdmi-2", name: "HDMI" }], l)
    assert.deepEqual(punten.map((p) => p.soort), ["titel", "omschrijving", "materiaal", "categorie"])
    assert.deepEqual(punten[0].delen, ["HDMI Splitter"])
    const p = localProduct(vreemd as any, l) as any
    assert.equal(p.title, vreemd.title)
    assert.equal(p.description, vreemd.description)
    assert.equal(p.material, "Rubber")
  }
  assert.deepEqual(ontbrekend([vreemd], [], "nl"), [])
})

test("maat gewijzigd in Medusa: de oude vertaling vervalt, in de winkel en in de winkelwagen", () => {
  const nl = "Internetkabel - CAT8 Ethernet Netwerk tot 40Gbps - RJ45 Platte UTP Kabel - Zwart - "
  const goed = localProduct({ handle: CAT8, title: `${nl}2 Meter`, description: `<p>${bron.getallen}</p>` } as any, "en") as any
  assert.match(goed.title, /2 metres/)
  assert.doesNotMatch(goed.description, /^<ul>/)
  const anders = localProduct({ handle: CAT8, title: `${nl}2.5 Meter`, description: `<p>${bron.getallen}</p>` } as any, "en") as any
  assert.match(anders.title, /2\.5 metres/)
  assert.match(anders.description, /2\.5 metres/)
  const o = localItems({ items: [{ title: `${nl}2.5 Meter`, product_title: `${nl}2.5 Meter`, product_handle: CAT8 }] }, "en")
  assert.match(o.items[0].title, /2\.5 metres/)
  // alleen de omschrijving kreeg andere getallen
  const tekst = localProduct({ handle: CAT8, title: `${nl}2 Meter`, description: "<p>tot 25 Gbps</p>" } as any, "en") as any
  assert.match(tekst.title, /2 metres/)
  assert.match(tekst.description, /^<ul>/)
})

test("andere woorden, zelfde getallen: vertaling blijft staan, maar wordt gemeld", () => {
  const p = { handle: CAT8, title: bron.titel, description: `<p>Nieuwe tekst ${bron.getallen}</p>` }
  assert.deepEqual(ontbrekend([p], [], "fr").map((x) => x.stand), ["verouderd"])
  assert.doesNotMatch((localProduct(p as any, "fr") as any).description, /Nieuwe tekst|^<ul>/)
})

test("categorie zonder vertaalde tekst houdt de Nederlandse omschrijving", () => {
  assert.equal(localCategory({ handle: "nieuw", name: "Nieuw", description: "Uitleg" }, "fr").description, "Uitleg")
  assert.equal(localCategory({ handle: "cat8", name: "CAT8", description: "Uitleg" }, "fr").description, "")
})
