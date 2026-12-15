import { test } from "node:test"
import assert from "node:assert/strict"
import {
  canUseApplePay,
  filterPaymentProviders,
  visiblePaymentProviders,
  getMollieCheckoutUrl,
  isAllowedMollieCheckoutUrl,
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

test("Apple Pay alleen waar het kan, volgorde per land", () => {
  const list = [
    { id: "pp_mollie_paypal" },
    { id: "pp_mollie_applepay" },
    { id: "pp_mollie_googlepay" },
    { id: "pp_mollie_creditcard" },
    { id: "pp_other" },
    { id: "pp_mollie_bancontact" },
    { id: "pp_mollie_ideal" },
  ]
  const nl = [
    "pp_mollie_ideal",
    "pp_mollie_creditcard",
    "pp_mollie_applepay",
    "pp_mollie_googlepay",
    "pp_mollie_paypal",
    "pp_mollie_bancontact",
    "pp_other",
  ]
  const be = [
    "pp_mollie_bancontact",
    "pp_mollie_creditcard",
    "pp_mollie_applepay",
    "pp_mollie_googlepay",
    "pp_mollie_paypal",
    "pp_mollie_ideal",
    "pp_other",
  ]
  const ids = (xs: { id: string }[]) => xs.map((p) => p.id)
  assert.deepEqual(ids(visiblePaymentProviders(list, true, "nl")), nl)
  assert.deepEqual(ids(visiblePaymentProviders(list, true, "BE")), be)
  assert.deepEqual(ids(visiblePaymentProviders(list, true)), nl, "zonder land: NL-volgorde")
  assert.deepEqual(
    ids(visiblePaymentProviders(list, false, "nl")),
    nl.filter((id) => id !== "pp_mollie_applepay")
  )
  assert.deepEqual(visiblePaymentProviders(null, true), [])
  assert.equal(list[0].id, "pp_mollie_paypal", "invoer niet gemuteerd")
})

test("precies 6 Mollie-methodes met naam en logo, geen Klarna", async () => {
  const { paymentInfoMap } = await import("../constants")
  const mollie = Object.keys(paymentInfoMap).filter((k) => k.startsWith("pp_mollie_")).sort()
  assert.deepEqual(mollie, [
    "pp_mollie_applepay",
    "pp_mollie_bancontact",
    "pp_mollie_creditcard",
    "pp_mollie_googlepay",
    "pp_mollie_ideal",
    "pp_mollie_paypal",
  ])
  assert.equal(Object.keys(paymentInfoMap).some((k) => /klarna/i.test(k)), false)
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

test("iDEAL 2.0 (live): link naar pay.ideal.nl wordt doorgegeven", () => {
  const url = "https://pay.ideal.nl/transactions/abc123?x=1"
  const pc = {
    payment_sessions: [{ provider_id: "pp_mollie_ideal", status: "pending", data: { checkout_url: url } }],
  }
  assert.equal(getMollieCheckoutUrl(pc, "pp_mollie_ideal"), url)
})

test("allowlist betaallink: alleen https en exacte/toegestane hosts", () => {
  const ok = [
    "https://pay.ideal.nl/transactions/abc",
    "https://www.mollie.com/checkout/select-method/abc",
    "https://www.mollie.com/checkout/test-mode?method=ideal&token=x",
    "https://PAY.IDEAL.NL/transactions/abc", // URL normaliseert naar kleine letters
  ]
  for (const u of ok) assert.equal(isAllowedMollieCheckoutUrl(u), true, u)

  const nee = [
    "https://evil.com/x",
    "http://pay.ideal.nl/transactions/abc",
    "http://www.mollie.com/x",
    "https://pay.ideal.nl.evil.com/x",
    "https://www.mollie.com.evil.com/x",
    "https://evilmollie.com/x",
    "https://mollie.com.evil.com/x",
    "https://ideal.nl/x",
    "https://evil.pay.ideal.nl/x",
    "https://pay-ideal.nl/x",
    "https://pay.ideal.nl:8443/x",
    "https://user:pw@pay.ideal.nl/x",
    "https://www.mollie.com@evil.com/x",
    "javascript:alert(1)",
    "//pay.ideal.nl/x",
    "pay.ideal.nl/x",
    "",
    null,
    undefined,
    42,
  ]
  for (const u of nee) assert.equal(isAllowedMollieCheckoutUrl(u), false, String(u))
})
