import assert from "node:assert/strict"
import { test } from "node:test"

import { buildReturnMails } from "../util/returns"
import { buildWithdrawalMails, formatReceivedAt } from "../util/withdrawal"
import { CUSTOMER_MAIL_TEXTS } from "./mail-texts"

const shop = { brand: "RC CHOICE", email: "service@example.com", returnAddress: "Retouradres 1, 1234 AB Plaats" }
const nu = new Date(Date.UTC(2026, 5, 25, 10, 5))
const retour = {
  number: "RC-RET-1042-1",
  orderNumber: 1042,
  name: "Jean",
  email: "a@b.be",
  items: [{ title: "DisplayPort naar HDMI Kabel - 4K 60Hz - 3 Meter - DP Male naar HDMI Male", quantity: 1, reason: "Niet meer nodig" }],
  note: "x",
}
const herroep = { orderNumber: "1042", email: "a@b.be", name: "Jean" }
const NEDERLANDS = /bestelling|Beste\b|retouraanvraag|Vragen|Artikelen|Naam|Kenmerk|Ontvangen|Toelichting|naar|Niet meer|Stuur|binnen|juni/

for (const lang of ["fr", "en", "de"] as const) {
  test(`${lang}: klantmails volledig vertaald, met alle gegevens en het retouradres`, () => {
    const r = buildReturnMails(retour, shop, lang).toCustomer
    const h = buildWithdrawalMails(herroep, nu, shop, lang).toCustomer
    for (const m of [r, h]) {
      assert.doesNotMatch(m.subject + m.text, NEDERLANDS)
      for (const s of ["1042", "Jean", "a@b.be", shop.returnAddress, shop.email]) assert.ok(m.text.includes(s), s)
    }
    assert.ok(r.text.includes("RC-RET-1042-1"))
    assert.ok(h.text.includes(formatReceivedAt(nu, lang)))
    assert.match(h.text, /14/)
  })

  test(`${lang}: de klantenservice krijgt Nederlands, met de taal van de klant`, () => {
    for (const m of [buildReturnMails(retour, shop, lang).toShop, buildWithdrawalMails(herroep, nu, shop, lang).toShop]) {
      assert.match(m.text, /Bestelnummer: 1042/)
      assert.match(m.text, /Taal van de klant: (Français|English|Deutsch)/)
    }
    assert.match(buildReturnMails(retour, shop, lang).toShop.text, /Niet meer nodig/)
  })
}

test("zonder taal: Nederlands, zonder extra regel", () => {
  assert.doesNotMatch(buildReturnMails(retour, shop).toShop.text, /Taal van de klant/)
  assert.match(buildReturnMails(retour, shop).toCustomer.text, /^Beste Jean,/)
  for (const t of Object.values(CUSTOMER_MAIL_TEXTS)) assert.equal(Object.keys(t).length, Object.keys(CUSTOMER_MAIL_TEXTS.nl).length)
})
