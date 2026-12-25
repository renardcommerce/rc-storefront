import assert from "node:assert/strict"
import test from "node:test"

import { PRODUCT_TEXT_HANDLES } from "../content/product-texts"
import { cardLength } from "./card-length"

const p = (title: string, handle = "onbekend") => ({ title, handle })

test("lengte op de kaart: kale maat, of niets als er geen zekere lengte is", () => {
  assert.equal(cardLength(p("Internetkabel - CAT8 - Platte UTP Kabel - Zwart - 2 Meter"), "nl"), "2 m")
  assert.equal(cardLength(p("Internetkabel - CAT8 - Platte UTP Kabel - Zwart - 0,5 Meter"), "en"), "0.5 m")
  assert.equal(cardLength(p("DisplayPort naar HDMI Adapter - 4K 60Hz - Compact"), "nl"), null)
})

test("lengte op de kaart: elke taal toont bij dezelfde producten een maat", () => {
  for (const handle of PRODUCT_TEXT_HANDLES) {
    const nl = cardLength(p("", handle), "nl")
    for (const lang of ["nl", "fr", "en", "de"] as const) assert.equal(!!cardLength(p("", handle), lang), !!nl, `${lang} ${handle}`)
  }
})
