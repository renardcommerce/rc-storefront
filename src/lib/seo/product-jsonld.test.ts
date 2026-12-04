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
