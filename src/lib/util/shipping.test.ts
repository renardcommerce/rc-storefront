import assert from "node:assert/strict"
import { test } from "node:test"

import { getDisplayTotals, getShippingLine } from "./shipping"

test("geen verzendmethode en onder de drempel: nog niet bekend, geen € 0,00", () => {
  assert.deepEqual(getShippingLine(false, 14.95, 0), { kind: "pending" })
})

test("geen verzendmethode maar drempel gehaald: gratis", () => {
  assert.deepEqual(getShippingLine(false, 20, 0), { kind: "free" })
})

test("met verzendmethode: bedrag, of gratis bij 0", () => {
  assert.deepEqual(getShippingLine(true, 14.95, 6.95), {
    kind: "amount",
    amount: 6.95,
  })
  assert.deepEqual(getShippingLine(true, 25, 0), { kind: "free" })
})

test("getDisplayTotals: subtotaal - korting + verzending = totaal", () => {
  const d = getDisplayTotals({
    total: 21.9,
    item_total: 14.95,
    original_item_total: 14.95,
    shipping_total: 5.74,
  })
  assert.equal(d.shipping, 6.95)
  assert.equal(d.discount, 0)
  assert.equal(Math.round((d.subtotal - d.discount + d.shipping) * 100), 2190)
})
