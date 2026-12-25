import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"

import { de } from "./messages/de"
import { en } from "./messages/en"
import { fr } from "./messages/fr"
import { nl } from "./messages/nl"

// De bestelknop moet zeggen dat de klant gaat betalen (art. 8 lid 2 richtlijn 2011/83/EU;
// NL art. 6:230v lid 3 BW, DE § 312j lid 3 BGB). De akkoordzin erboven noemt de knop letterlijk.
const BETALEN = { nl: /betalen/i, fr: /payer/i, en: /\bpay\b/i, de: /zahlungspflichtig/i }

test("de bestelknop noemt in elke taal de betaling", () => {
  for (const [lang, m] of Object.entries({ nl, fr, en, de }))
    assert.match(m["checkout.payAndOrder"] ?? "", BETALEN[lang as keyof typeof BETALEN], lang)
})

test("de akkoordzin neemt de tekst van de knop over", () => {
  for (const [lang, m] of Object.entries({ nl, fr, en, de })) assert.match(m["checkout.agree1"] ?? "", /\{knop\}/, lang)
  const review = readFileSync("src/modules/checkout/components/review/index.tsx", "utf8")
  assert.match(review, /t\("checkout\.agree1", \{ knop: t\("checkout\.payAndOrder"\) \}\)/)
  const knop = readFileSync("src/modules/checkout/components/payment-button/index.tsx", "utf8")
  assert.equal(knop.match(/\{t\("checkout\.payAndOrder"\)\}/g)?.length, 3)
})
