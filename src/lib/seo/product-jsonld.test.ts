import { test } from "node:test"
import assert from "node:assert/strict"
import { productJsonLd, validGtin, variantInStock } from "./product-jsonld"

test("GTIN: alleen geldige codes met juist controlecijfer", () => {
  assert.deepEqual(validGtin("4006381333931"), { key: "gtin13", value: "4006381333931" })
  assert.equal(validGtin("4006381333932"), null) // fout controlecijfer
  assert.equal(validGtin("12345"), null)
  assert.equal(validGtin(""), null)
  assert.deepEqual(validGtin("96385074"), { key: "gtin8", value: "96385074" })
})

test("voorraadregel gelijk aan de winkelwagenknop", () => {
  assert.equal(variantInStock({ manage_inventory: true, inventory_quantity: 0 } as any), false)
  assert.equal(variantInStock({ manage_inventory: true, inventory_quantity: 3 } as any), true)
  assert.equal(variantInStock({ manage_inventory: false, inventory_quantity: 0 } as any), true)
  assert.equal(variantInStock({ manage_inventory: true, allow_backorder: true, inventory_quantity: 0 } as any), true)
  assert.equal(variantInStock(undefined), false)
})

const product = (inv: number) =>
  ({
    title: "HDMI kabel 2 m",
    handle: "hdmi-2m",
    images: [{ url: "https://x/1.jpg" }],
    categories: [{ name: "HDMI" }],
    variants: [
      { sku: "RC-1", barcode: "4006381333931", manage_inventory: true, inventory_quantity: inv,
        calculated_price: { calculated_amount: 12.95, currency_code: "eur" } },
    ],
  }) as any

test("Product-schema: OutOfStock bij 0 vrije voorraad, InStock bij voorraad", () => {
  const out = productJsonLd(product(0), { url: "https://shop/nl/products/hdmi-2m", description: "d" })
  assert.equal(out.offers?.availability, "https://schema.org/OutOfStock")
  const inn = productJsonLd(product(5), { url: "https://shop/nl/products/hdmi-2m", description: "d" })
  assert.equal(inn.offers?.availability, "https://schema.org/InStock")
  assert.equal(inn.offers?.price, "12.95")
  assert.equal(inn.offers?.priceCurrency, "EUR")
  assert.equal((inn as any).gtin13, "4006381333931")
  assert.equal((inn as any).category, "HDMI")
  assert.equal(inn.url, "https://shop/nl/products/hdmi-2m")
})

test("geen prijs → geen offers", () => {
  const p = product(5); p.variants[0].calculated_price = undefined
  assert.equal(productJsonLd(p, { url: "u", description: "d" }).offers, undefined)
})

// --- verzending en retour (Google: merchant listing) ---
import { returnPolicyJsonLd, shippingDetailsJsonLd } from "./product-jsonld"
import { LEVERING, levertijdDagen } from "../util/levering"
import { RETOUR } from "../util/retour"
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST, SHIPPING_COST_TEXT } from "../util/shipping"
import { CONTENT_PAGES } from "../content/pages"

const opts = (countryCode?: string) => ({
  url: "https://rcchoice.nl/nl/products/hdmi-2m",
  description: "d",
  countryCode,
  baseUrl: "https://rcchoice.nl/",
})

test("verzendkosten: getal en tekst zijn hetzelfde bedrag", () => {
  assert.equal(SHIPPING_COST_TEXT, `€ ${SHIPPING_COST.toFixed(2).replace(".", ",")}`)
})

test("shippingDetails: tarief onder de drempel, gratis vanaf de drempel, levertijd uit levering.ts", () => {
  const under = shippingDetailsJsonLd(FREE_SHIPPING_THRESHOLD - 0.01, "EUR", "NL")
  assert.equal(under.shippingRate.value, SHIPPING_COST)
  assert.equal(under.shippingRate.currency, "EUR")
  assert.equal(under.shippingDestination.addressCountry, "NL")
  assert.equal(shippingDetailsJsonLd(FREE_SHIPPING_THRESHOLD, "EUR", "BE").shippingRate.value, 0)
  const { handlingTime, transitTime } = under.deliveryTime
  assert.deepEqual(
    [handlingTime.minValue, handlingTime.maxValue, transitTime.minValue, transitTime.maxValue],
    [LEVERING.verwerking.min, LEVERING.verwerking.max, LEVERING.transport.min, LEVERING.transport.max]
  )
  assert.equal(handlingTime.unitCode, "DAY")
  // samen gelijk aan de levertijd op de site
  assert.deepEqual(
    { min: handlingTime.minValue + transitTime.minValue, max: handlingTime.maxValue + transitTime.maxValue },
    levertijdDagen()
  )
})

test("retourbeleid: 14 dagen, per post, kosten voor de klant; gelijk aan de site", () => {
  const r = returnPolicyJsonLd("NL", "https://rcchoice.nl/nl/content/retourneren")
  assert.equal(r.merchantReturnDays, 14)
  assert.equal(r.merchantReturnDays, RETOUR.dagen)
  assert.equal(r.returnPolicyCategory, "https://schema.org/MerchantReturnFiniteReturnWindow")
  assert.equal(r.returnMethod, "https://schema.org/ReturnByMail")
  assert.equal(r.refundType, "https://schema.org/FullRefund")
  assert.match(JSON.stringify(CONTENT_PAGES.retourneren.blocks), /betalen we alle betalingen .* terug/)
  assert.equal(r.returnFees, "https://schema.org/ReturnFeesCustomerResponsibility")
  assert.equal(r.merchantReturnLink, "https://rcchoice.nl/nl/content/retourneren")
  assert.equal(r.returnLabelSource, "https://schema.org/ReturnLabelCustomerResponsibility")
  assert.equal(r.returnPolicyCountry, "NL")
  assert.match(JSON.stringify(CONTENT_PAGES.retourneren.blocks), /3812 PX Amersfoort/)
  // de retourpagina bestaat en noemt dezelfde termijn
  const page = CONTENT_PAGES[RETOUR.pad.replace("/content/", "")]
  assert.ok(page, "retourpagina ontbreekt")
  assert.match(JSON.stringify(page.blocks), new RegExp(`${RETOUR.dagen} dagen`))
})

test("Product-schema: verzending en retour per land (NL en BE), niet voor andere landen", () => {
  const nl = productJsonLd(product(5), opts("nl")).offers as any
  assert.equal(nl.shippingDetails.shippingDestination.addressCountry, "NL")
  assert.equal(nl.shippingDetails.shippingRate.value, SHIPPING_COST) // € 12,95 < drempel
  assert.equal(nl.hasMerchantReturnPolicy.applicableCountry, "NL")
  assert.equal(nl.hasMerchantReturnPolicy.merchantReturnLink, "https://rcchoice.nl/nl/content/retourneren")
  const be = productJsonLd(product(5), opts("be")).offers as any
  assert.equal(be.shippingDetails.shippingDestination.addressCountry, "BE")
  assert.equal(be.hasMerchantReturnPolicy.merchantReturnLink, "https://rcchoice.nl/be/content/retourneren")
  // Franse pagina, levering in België: de link gaat naar de Franse retourpagina
  const fr = productJsonLd(product(5), { ...opts("be"), market: "fr" }).offers as any
  assert.equal(fr.hasMerchantReturnPolicy.applicableCountry, "BE")
  assert.equal(fr.hasMerchantReturnPolicy.merchantReturnLink, "https://rcchoice.nl/fr/content/retourneren")
  const p = product(5); p.variants[0].calculated_price.calculated_amount = 21.45
  assert.equal((productJsonLd(p, opts("nl")).offers as any).shippingDetails.shippingRate.value, 0)
  for (const cc of [undefined, "de"]) {
    const o = productJsonLd(product(5), opts(cc)).offers as any
    assert.equal(o.shippingDetails, undefined)
    assert.equal(o.hasMerchantReturnPolicy, undefined)
    assert.equal(o.price, "12.95")
  }
})

test("Product-schema: merk, GTIN, sku en tot 8 foto's", () => {
  const p = product(5)
  p.images = Array.from({ length: 10 }, (_, i) => ({ url: `https://x/${i}.jpg` }))
  const out = productJsonLd(p, opts("nl")) as any
  assert.deepEqual(out.brand, { "@type": "Brand", name: "RC Choice" })
  assert.equal(out.gtin13, "4006381333931")
  assert.equal(out.sku, "RC-1")
  assert.equal(out.image.length, 8)
  assert.equal(out.offers.itemCondition, "https://schema.org/NewCondition")
})
