import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { isProductOrderable, isVariantOrderable, orderableFirst } from "./stock"
import { sortProducts } from "./sort-products"

// Voorbeelden, geen echte producten.
const op = { manage_inventory: true, inventory_quantity: 5 }
const nul = { manage_inventory: true, inventory_quantity: 0 }
const prod = (
  id: string,
  v: any,
  created_at = "2026-01-01T00:00:00Z",
  price = 10
): any => ({
  id,
  created_at,
  variants: [{ ...v, calculated_price: { calculated_amount: price } }],
})
const ids = (l: any[]) => l.map((p) => p.id)

test("bestelbaar: voorraad > 0, geen voorraadbeheer of backorder; onbekend telt als bestelbaar", () => {
  assert.equal(isVariantOrderable(op), true)
  assert.equal(isVariantOrderable(nul), false)
  assert.equal(isVariantOrderable({ manage_inventory: false }), true)
  assert.equal(
    isVariantOrderable({
      manage_inventory: true,
      allow_backorder: true,
      inventory_quantity: 0,
    }),
    true
  )
  assert.equal(isVariantOrderable({ manage_inventory: true }), true)
  assert.equal(isVariantOrderable({}), true)
  assert.equal(isVariantOrderable(null), false)
  assert.equal(isProductOrderable({ variants: [] }), false)
  assert.equal(isProductOrderable({ variants: [nul, op] }), true)
})

test("orderableFirst: bestelbaar eerst, volgorde binnen de groepen blijft", () => {
  const l = [
    prod("a", nul),
    prod("b", op),
    prod("c", nul),
    prod("d", { manage_inventory: false }),
  ]
  assert.deepEqual(ids(orderableFirst(l)), ["b", "d", "a", "c"])
})

test("sortProducts: bij elke sortering staan niet-bestelbare producten achteraan", () => {
  const l = () => [
    prod("goedkoop-op", nul, "2026-01-03T00:00:00Z", 5),
    prod("duur", op, "2026-01-01T00:00:00Z", 30),
    prod("midden", op, "2026-01-02T00:00:00Z", 20),
  ]
  assert.deepEqual(ids(sortProducts(l(), "price_asc")), [
    "midden",
    "duur",
    "goedkoop-op",
  ])
  assert.deepEqual(ids(sortProducts(l(), "price_desc")), [
    "duur",
    "midden",
    "goedkoop-op",
  ])
  assert.deepEqual(ids(sortProducts(l(), "created_at")), [
    "midden",
    "duur",
    "goedkoop-op",
  ])
})

test("label op de productkaart, home en gerelateerd sorteren bestelbaar eerst", () => {
  const card = readFileSync(
    "src/modules/products/components/product-preview/index.tsx",
    "utf8"
  )
  assert.match(card, /!orderable &&/)
  assert.match(card, /t\("product\.outOfStock"\)/)
  const home = readFileSync("src/lib/data/home.ts", "utf8")
  assert.match(home, /\+variants\.inventory_quantity/)
  assert.equal((home.match(/orderableFirst\(/g) ?? []).length, 2)
  const related = readFileSync(
    "src/modules/products/components/related-products/index.tsx",
    "utf8"
  )
  assert.match(related, /orderableFirst\(/)
})
