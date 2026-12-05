import assert from "node:assert/strict"
import { test } from "node:test"

import {
  buildWithdrawalMails,
  formatReceivedAt,
  normalizeOrderNumber,
  parseWithdrawal,
  withdrawalMailto,
  withdrawalReference,
} from "./withdrawal"

const form = (o: Record<string, string>) => ({ get: (k: string) => o[k] ?? null })
const shop = {
  brand: "RC CHOICE",
  email: "service@example.com",
  returnAddress: "Retouradres 1, 1234 AB Plaats",
}

test("bestelnummer: # en RC- ervoor worden weggehaald", () => {
  assert.equal(normalizeOrderNumber(" #1042 "), "1042")
  assert.equal(normalizeOrderNumber("RC-1042"), "1042")
  assert.equal(normalizeOrderNumber("rc1042"), "1042")
})

test("geldig verzoek: geen fouten, e-mail in kleine letters", () => {
  const { input, errors } = parseWithdrawal(
    form({ order_number: "#1042", email: "Klant@Voorbeeld.NL", name: "Jan Jansen" })
  )
  assert.deepEqual(errors, {})
  assert.equal(input.orderNumber, "1042")
  assert.equal(input.email, "klant@voorbeeld.nl")
})

test("ontbrekende velden geven een foutmelding per veld", () => {
  const { errors } = parseWithdrawal(form({ order_number: "", email: "geen-mail", name: "" }))
  assert.ok(errors.orderNumber)
  assert.ok(errors.email)
  assert.ok(errors.name)
})

test("reden is niet verplicht", () => {
  const { errors } = parseWithdrawal(
    form({ order_number: "1042", email: "a@b.nl", name: "Jan" })
  )
  assert.equal(errors.note, undefined)
})

test("kenmerk en ontvangsttijd in Amsterdamse tijd", () => {
  // 25 juni 2026 10:05 UTC = 12:05 in Amsterdam (zomertijd)
  const d = new Date(Date.UTC(2026, 5, 25, 10, 5))
  assert.equal(withdrawalReference("1042", d), "RC-ONT-1042-202606251205")
  assert.match(formatReceivedAt(d), /25 juni 2026.*12:05/)
})

test("mails: winkel krijgt alle gegevens, klant krijgt ontvangstbevestiging met retourinfo", () => {
  const d = new Date(Date.UTC(2026, 5, 25, 10, 5))
  const { toShop, toCustomer, reference } = buildWithdrawalMails(
    { orderNumber: "1042", email: "a@b.nl", name: "Jan", products: "", note: "" },
    d,
    shop
  )
  assert.match(toShop.subject, /1042/)
  assert.match(toShop.text, /De hele bestelling/)
  assert.match(toShop.text, new RegExp(reference))
  assert.match(toCustomer.text, /ontvangen op 25 juni 2026/)
  assert.match(toCustomer.text, /Retouradres 1, 1234 AB Plaats/)
  assert.match(toCustomer.text, /binnen 14 dagen terug/)
  assert.match(toCustomer.text, /standaardverzending/)
})

test("mailto-link codeert onderwerp en tekst", () => {
  const url = withdrawalMailto("service@example.com", { subject: "A & B", text: "regel 1\nregel 2" })
  assert.ok(url.startsWith("mailto:service@example.com?subject=A%20%26%20B&body="))
  assert.ok(url.includes("%0A"))
})
