import { test } from "node:test"
import assert from "node:assert/strict"
import {
  CONSENT_ALL,
  CONSENT_MAX_AGE_DAYS,
  CONSENT_NONE,
  consentDefaultScript,
  consentModeState,
  gaMeasurementId,
  hasAnyConsent,
  parseConsent,
  serializeConsent,
} from "./consent"
import { markPurchaseSent, purchaseParams } from "./events"

const NOW = Date.UTC(2026, 11, 21)
const DAY = 24 * 60 * 60 * 1000

test("consent: opslaan en teruglezen", () => {
  for (const c of [CONSENT_ALL, CONSENT_NONE, { analytics: true, marketing: false }]) {
    assert.deepEqual(parseConsent(serializeConsent(c, NOW), NOW), c)
  }
})

test("consent: ongeldig, oude versie, toekomst of ouder dan een jaar = opnieuw vragen", () => {
  assert.equal(parseConsent(null, NOW), null)
  assert.equal(parseConsent("", NOW), null)
  assert.equal(parseConsent("{kapot", NOW), null)
  assert.equal(parseConsent(JSON.stringify({ v: 0, analytics: true, marketing: true, at: NOW }), NOW), null)
  assert.equal(parseConsent(JSON.stringify({ v: 1, analytics: "ja", marketing: true, at: NOW }), NOW), null)
  assert.equal(parseConsent(serializeConsent(CONSENT_ALL, NOW + 3 * DAY), NOW), null)
  const old = serializeConsent(CONSENT_ALL, NOW - (CONSENT_MAX_AGE_DAYS + 1) * DAY)
  assert.equal(parseConsent(old, NOW), null)
  const recent = serializeConsent(CONSENT_ALL, NOW - (CONSENT_MAX_AGE_DAYS - 1) * DAY)
  assert.deepEqual(parseConsent(recent, NOW), CONSENT_ALL)
})

test("consent mode: geen keuze = alles geweigerd; analyse en marketing los", () => {
  assert.deepEqual(consentModeState(null), {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  })
  assert.deepEqual(consentModeState({ analytics: true, marketing: false }), {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  })
  assert.equal(consentModeState(CONSENT_ALL).ad_personalization, "granted")
  assert.equal(hasAnyConsent(null), false)
  assert.equal(hasAnyConsent(CONSENT_NONE), false)
  assert.equal(hasAnyConsent({ analytics: false, marketing: true }), true)
})

test("GA4-ID: alleen een geldig G-ID zet de tag aan", () => {
  assert.equal(gaMeasurementId(undefined), null)
  assert.equal(gaMeasurementId(""), null)
  assert.equal(gaMeasurementId("UA-12345-1"), null)
  assert.equal(gaMeasurementId("G-abc'><script>"), null)
  assert.equal(gaMeasurementId(" g-nvk7mcyd1w "), "G-NVK7MCYD1W")
})

test("default-script: alles geweigerd, geen page_view, laadt zelf niets", () => {
  const s = consentDefaultScript("G-NVK7MCYD1W")
  assert.match(s, /gtag\('consent','default',\{"analytics_storage":"denied"/)
  assert.match(s, /"ad_personalization":"denied"/)
  assert.match(s, /send_page_view:false/)
  assert.doesNotMatch(s, /googletagmanager/)
  assert.throws(() => consentDefaultScript("G-x');alert(1)//"))
})

test("purchase: ordernummer, bedrag incl. btw, artikelen met EAN", () => {
  const p = purchaseParams({
    id: "order_01",
    display_id: 9,
    currency_code: "eur",
    total: 18.9,
    tax_total: 3.28,
    shipping_total: 6.95,
    items: [
      {
        variant_sku: "8720648987908",
        product_title: "DisplayPort naar VGA",
        variant_title: "Default variant",
        unit_price: 11.95,
        quantity: 1,
      },
    ],
  })
  assert.deepEqual(p, {
    transaction_id: "9",
    value: 18.9,
    currency: "EUR",
    tax: 3.28,
    shipping: 6.95,
    items: [{ item_id: "8720648987908", item_name: "DisplayPort naar VGA", price: 11.95, quantity: 1 }],
  })
})

test("purchase: zonder bedrag of ordernummer niets meten", () => {
  assert.equal(purchaseParams({ display_id: 1, total: 0 }), null)
  assert.equal(purchaseParams({ total: 10 }), null)
})

test("purchase: één keer per order", () => {
  const a = markPurchaseSent(null, "9")
  assert.equal(a.already, false)
  const b = markPurchaseSent(a.next, "9")
  assert.equal(b.already, true)
  let raw = a.next
  for (let i = 0; i < 30; i++) raw = markPurchaseSent(raw, `x${i}`).next
  assert.equal(JSON.parse(raw).length, 20)
})
