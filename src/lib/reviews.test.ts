import { test } from "node:test"
import assert from "node:assert/strict"
import { createRequire } from "node:module"
import { expectedDelivery, isReviewPage, REVIEW_LANG, reviewRequest, reviewsOn } from "./reviews"
import { CONTENT_PAGES } from "./content/pages"
import { frPages } from "./content/fr/pages"
import { enPages } from "./content/en/pages"
import { dePages } from "./content/de/pages"

const { pageCsp } = createRequire(import.meta.url)("./security-headers.js")

test("de vraag staat alleen aan met de goedgekeurde privacytekst, in elke taal", () => {
  const genoemd = [
    [CONTENT_PAGES, /Google Klantreviews/g],
    [frPages, /Google Avis clients/g],
    [enPages, /Google Customer Reviews/g],
    [dePages, /Google Kundenrezensionen/g],
  ] as const
  for (const [pages, naam] of genoemd) {
    const n = JSON.stringify(pages.privacybeleid).match(naam)?.length ?? 0
    assert.equal(n >= 5, reviewsOn())
  }
  assert.deepEqual(Object.keys(REVIEW_LANG).sort(), ["de", "en", "fr", "nl"])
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
  assert.ok(isReviewPage("/de/order/order_01ABC/confirmed"))
  assert.equal(isReviewPage("/es/order/order_01ABC/confirmed"), false)
  for (const p of ["/nl", "/nl/checkout", "/nl/order/x", "/nl/account/orders/details/x"]) assert.equal(isReviewPage(p), false)
  assert.match(pageCsp("n"), /frame-src 'none'/)
  assert.doesNotMatch(pageCsp("n"), /apis\.google\.com/)
  const met = pageCsp("n", [], { reviews: true })
  assert.match(met, /frame-src https:\/\/www\.google\.com\/shopping\/customerreviews\//)
  assert.match(met, /script-src [^;]*https:\/\/apis\.google\.com\/js\/platform\.js/)
  assert.doesNotMatch(met, /unsafe-eval/)
})
