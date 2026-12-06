import assert from "node:assert/strict"
import { test } from "node:test"

import { hasFullShippingAddress, taxCountryUpdate } from "./cart-address"

test("adres met alleen een land telt niet als ingevuld", () => {
  assert.equal(hasFullShippingAddress(null), false)
  assert.equal(hasFullShippingAddress({ shipping_address: null }), false)
  assert.equal(
    hasFullShippingAddress({ shipping_address: { country_code: "nl" } }),
    false
  )
  assert.equal(
    hasFullShippingAddress({
      shipping_address: { country_code: "nl", address_1: "  " },
    }),
    false
  )
  assert.equal(
    hasFullShippingAddress({
      shipping_address: { country_code: "nl", address_1: "Dorpsstraat 1" },
    }),
    true
  )
})

test("cart zonder land krijgt het land uit de URL (voor de btw)", () => {
  assert.equal(taxCountryUpdate(null, "nl"), "nl")
  assert.equal(taxCountryUpdate({ shipping_address: null }, "BE"), "be")
})

test("land klopt al: niets doen", () => {
  assert.equal(
    taxCountryUpdate({ shipping_address: { country_code: "nl" } }, "nl"),
    null
  )
})

test("landwissel zonder ingevuld adres: land bijwerken", () => {
  assert.equal(
    taxCountryUpdate({ shipping_address: { country_code: "nl" } }, "be"),
    "be"
  )
})

test("ingevuld adres van de klant blijft altijd staan", () => {
  assert.equal(
    taxCountryUpdate(
      { shipping_address: { country_code: "nl", address_1: "Dorpsstraat 1" } },
      "be"
    ),
    null
  )
})

test("ongeldige landcode: niets doen", () => {
  assert.equal(taxCountryUpdate(null, "nederland"), null)
})
