import { test } from "node:test"
import assert from "node:assert/strict"
import { formatOrderDate, orderDisplayTotal, orderListStatus } from "./order-display"

test("besteldatum in Nederlandse tijd, ook rond middernacht UTC", () => {
  // #3: 19:05 UTC = 20:05 in Amsterdam, nog steeds 7 december
  assert.equal(formatOrderDate("2026-12-07T19:05:40.214Z"), "7-12-2026")
  // 23:30 UTC in de winter = 00:30 de volgende dag in Amsterdam
  assert.equal(formatOrderDate("2026-12-07T23:30:00.000Z"), "8-12-2026")
  // zomertijd: 22:30 UTC = 00:30 de volgende dag
  assert.equal(formatOrderDate("2026-06-30T22:30:00.000Z"), "1-7-2026")
  assert.equal(formatOrderDate(new Date("2026-12-08T11:48:24.125Z")), "8-12-2026")
  assert.equal(formatOrderDate(undefined), "")
  assert.equal(formatOrderDate("geen datum"), "")
})

test("geannuleerde en terugbetaalde order toont het betaalde totaal, niet € 0", () => {
  // echte vorm van #3 na annuleren (creditregel zet total op 0)
  const o3 = {
    status: "canceled",
    payment_status: "refunded",
    total: 0,
    summary: { original_order_total: 36.384, current_order_total: 0 },
  }
  assert.equal(orderDisplayTotal(o3), 36.384)
  assert.equal(orderDisplayTotal({ ...o3, summary: { original_order_total: "25.9" } }), 25.9)
  // zonder summary: terugvallen op total
  assert.equal(orderDisplayTotal({ status: "canceled", total: 25.9 }), 25.9)
})

test("normale order: gewoon het totaal", () => {
  assert.equal(
    orderDisplayTotal({ status: "pending", total: 25.9, summary: { original_order_total: 99 } }),
    25.9
  )
  assert.equal(orderDisplayTotal({}), 0)
})

test("statuslabel voor de lijst", () => {
  assert.equal(orderListStatus({ status: "canceled", payment_status: "refunded" }), "Geannuleerd, terugbetaald")
  assert.equal(
    orderListStatus({ status: "canceled", payment_status: "partially_refunded" }),
    "Geannuleerd, deels terugbetaald"
  )
  assert.equal(orderListStatus({ status: "canceled", payment_status: "partially_captured" }), "Geannuleerd")
  assert.equal(orderListStatus({ status: "pending", payment_status: "refunded" }), "Terugbetaald")
  assert.equal(
    orderListStatus({ status: "pending", payment_status: "captured", fulfillment_status: "shipped" }),
    "Verzonden"
  )
  assert.equal(
    orderListStatus({ status: "pending", payment_status: "captured", fulfillment_status: "not_fulfilled" }),
    "Nog niet verwerkt"
  )
})
