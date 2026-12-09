import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import {
  CART_UPDATE_FAILED,
  STOCK_ERROR_MESSAGE,
  cartErrorMessage,
  isStockError,
  maxOrderable,
} from "./stock"

test("maxOrderable: begrensd op voorraad als Medusa die beheert", () => {
  assert.equal(
    maxOrderable({ manage_inventory: true, inventory_quantity: 3 }, 99),
    3
  )
  assert.equal(
    maxOrderable({ manage_inventory: true, inventory_quantity: 500 }, 99),
    99
  )
  assert.equal(
    maxOrderable({ manage_inventory: true, inventory_quantity: 0 }, 99),
    0
  )
  assert.equal(
    maxOrderable({ manage_inventory: true, inventory_quantity: -2 }, 10),
    0
  )
})

test("maxOrderable: geen beperking zonder voorraadbeheer, met nabestellen of zonder getal", () => {
  assert.equal(
    maxOrderable({ manage_inventory: false, inventory_quantity: 0 }, 99),
    99
  )
  assert.equal(
    maxOrderable(
      { manage_inventory: true, allow_backorder: true, inventory_quantity: 1 },
      10
    ),
    10
  )
  assert.equal(maxOrderable({ manage_inventory: true }, 10), 10)
  assert.equal(maxOrderable(undefined, 10), 10)
})

test("voorraadfouten van Medusa worden herkend en vertaald", () => {
  for (const m of [
    "Some variant does not have the required inventory",
    "Variant variant_01 does not have the required inventory",
    "Not enough stock available for item iitem_01 at location sloc_01",
    "Insufficient inventory",
  ]) {
    assert.ok(isStockError(m), m)
    assert.equal(cartErrorMessage(new Error(m)), STOCK_ERROR_MESSAGE)
  }
  assert.equal(
    cartErrorMessage({
      response: {
        data: { message: "Some variant does not have the required inventory" },
      },
    }),
    STOCK_ERROR_MESSAGE
  )
})

test("andere fouten: algemene Nederlandse melding, nooit de Engelse backendtekst", () => {
  assert.equal(isStockError("Cart not found"), false)
  assert.equal(isStockError(undefined), false)
  assert.equal(
    cartErrorMessage(new Error("Cart not found")),
    CART_UPDATE_FAILED
  )
  assert.equal(cartErrorMessage("x"), CART_UPDATE_FAILED)
})

test("winkelwagen-acties gooien niet (server action) maar geven de melding terug", () => {
  const src = readFileSync("src/lib/data/cart.ts", "utf8")
  for (const fn of ["addToCart", "updateLineItem"]) {
    const body = src
      .slice(src.indexOf(`export async function ${fn}(`))
      .split("\nexport ")[0]
    assert.match(body, /Promise<CartActionResult>/, fn)
    assert.match(body, /return \{ error: cartErrorMessage\(error\) \}/, fn)
    assert.doesNotMatch(body, /\.catch\(medusaError\)/, fn)
  }
  const actions = readFileSync(
    "src/modules/products/components/product-actions/index.tsx",
    "utf8"
  )
  assert.match(actions, /max=\{maxQuantity\}/)
  assert.match(actions, /result\?\.error/)
  const item = readFileSync(
    "src/modules/cart/components/item/index.tsx",
    "utf8"
  )
  assert.match(item, /maxOrderable\(item\.variant, MAX_QUANTITY\)/)
  assert.match(item, /result\?\.error/)
})
