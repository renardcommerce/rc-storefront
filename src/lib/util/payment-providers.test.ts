import { test } from "node:test"
import assert from "node:assert/strict"
import {
  canUseApplePay,
  filterPaymentProviders,
  visiblePaymentProviders,
  getMollieCheckoutUrl,
  mollieSessionData,
  showTestPayment,
} from "./payment-providers"

test("testbetaling standaard verborgen", () => {
  const list = [{ id: "pp_system_default" }, { id: "pp_mollie_ideal" }]
  assert.deepEqual(filterPaymentProviders(list, false), [{ id: "pp_mollie_ideal" }])
  assert.deepEqual(filterPaymentProviders(list, true), list)
  assert.deepEqual(filterPaymentProviders(null, false), [])
})

test("vlag NEXT_PUBLIC_SHOW_TEST_PAYMENT", () => {
  assert.equal(showTestPayment({}), false)
  assert.equal(showTestPayment({ NEXT_PUBLIC_SHOW_TEST_PAYMENT: "1" }), false)
  assert.equal(showTestPayment({ NEXT_PUBLIC_SHOW_TEST_PAYMENT: "true" }), true)
})

test("Mollie-sessiedata", () => {
  assert.deepEqual(mollieSessionData({ id: "cart_1", shipping_address: { country_code: "BE" } }), {
    cart_id: "cart_1",
    country_code: "be",
  })
  assert.deepEqual(mollieSessionData({ id: "cart_2" }), { cart_id: "cart_2", country_code: "nl" })
})

test("Apple Pay alleen waar het kan, vaste volgorde", () => {
  const list = [
    { id: "pp_mollie_applepay" },
    { id: "pp_mollie_creditcard" },
    { id: "pp_other" },
    { id: "pp_mollie_bancontact" },
    { id: "pp_mollie_ideal" },
  ]
  assert.deepEqual(
    visiblePaymentProviders(list, false).map((p) => p.id),
    ["pp_mollie_ideal", "pp_mollie_bancontact", "pp_mollie_creditcard", "pp_other"]
  )
  assert.deepEqual(
    visiblePaymentProviders(list, true).map((p) => p.id),
    ["pp_mollie_ideal", "pp_mollie_bancontact", "pp_mollie_creditcard", "pp_mollie_applepay", "pp_other"]
  )
  assert.deepEqual(visiblePaymentProviders(null, true), [])
  assert.equal(list[0].id, "pp_mollie_applepay", "invoer niet gemuteerd")
})

test("Apple Pay-detectie", () => {
  assert.equal(canUseApplePay(undefined), false)
  assert.equal(canUseApplePay({}), false)
  assert.equal(canUseApplePay({ ApplePaySession: { canMakePayments: () => true } }), true)
  assert.equal(canUseApplePay({ ApplePaySession: { canMakePayments: () => false } }), false)
  assert.equal(
    canUseApplePay({ ApplePaySession: { canMakePayments: () => { throw new Error("insecure") } } }),
    false
  )
})

test("Mollie-checkout-URL alleen van mollie.com", () => {
  const pc = (url: string, status = "pending") => ({
    payment_sessions: [{ provider_id: "pp_mollie_ideal", status, data: { checkout_url: url } }],
  })
  assert.equal(
    getMollieCheckoutUrl(pc("https://www.mollie.com/checkout/select-method/abc"), "pp_mollie_ideal"),
    "https://www.mollie.com/checkout/select-method/abc"
  )
  assert.equal(getMollieCheckoutUrl(pc("https://evil.example/x"), "pp_mollie_ideal"), null)
  assert.equal(getMollieCheckoutUrl(pc("http://www.mollie.com/x"), "pp_mollie_ideal"), null)
  assert.equal(getMollieCheckoutUrl(pc("https://www.mollie.com/x", "canceled"), "pp_mollie_ideal"), null)
  assert.equal(getMollieCheckoutUrl(pc("https://www.mollie.com/x"), "pp_mollie_bancontact"), null)
  assert.equal(getMollieCheckoutUrl(null, "pp_mollie_ideal"), null)
})
