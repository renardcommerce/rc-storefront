import { test } from "node:test"
import assert from "node:assert/strict"
import { createRequire } from "node:module"
import { expectedDelivery, isReviewPage, reviewRequest, reviewsOn } from "./reviews"

const { pageCsp } = createRequire(import.meta.url)("./security-headers.js")

test("Klantreviews staan uit zolang Renard geen akkoord heeft gegeven", () => {
  assert.equal(reviewsOn(), false)
})

test("verwachte leverdag telt werkdagen, in Nederlandse tijd", () => {
  assert.equal(expectedDelivery("2026-12-28T10:00:00Z", 4), "2027-01-01") // maandag -> vrijdag
  assert.equal(expectedDelivery("2027-01-07T10:00:00Z", 4), "2027-01-13") // donderdag, over het weekend
  assert.equal(expectedDelivery("2027-01-04T23:30:00Z", 1), "2027-01-06") // in Nederland al dinsdag
})

test("alleen de verplichte velden gaan mee, geen naam of adres", () => {
  const r = reviewRequest({
    id: "order_1",
    display_id: 12,
    email: "test@example.com",
    created_at: "2026-12-28T10:00:00Z",
    shipping_address: { country_code: "be", first_name: "Test", address_1: "Straat 1" } as never,
  })
  assert.deepEqual(Object.keys(r!).sort(), ["delivery_country", "email", "estimated_delivery_date", "merchant_id", "order_id"])
  assert.equal(r!.delivery_country, "BE")
  assert.equal(r!.order_id, "12")
  assert.equal(reviewRequest({ id: "o", email: null, created_at: "2026-12-28" }), null)
})

test("CSP: Google mag alleen op de bevestigingspagina een venster laden", () => {
  assert.ok(isReviewPage("/fr/order/order_01ABC/confirmed"))
  for (const p of ["/nl", "/nl/checkout", "/nl/order/x", "/nl/account/orders/details/x"]) assert.equal(isReviewPage(p), false)
  assert.match(pageCsp("n"), /frame-src 'none'/)
  assert.doesNotMatch(pageCsp("n"), /apis\.google\.com/)
  const met = pageCsp("n", [], { reviews: true })
  assert.match(met, /frame-src https:\/\/www\.google\.com\/shopping\/customerreviews\//)
  assert.match(met, /script-src [^;]*https:\/\/apis\.google\.com\/js\/platform\.js/)
  assert.doesNotMatch(met, /unsafe-eval/)
})
