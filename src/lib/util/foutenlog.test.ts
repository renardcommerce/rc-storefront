import assert from "node:assert/strict"
import { beforeEach, test } from "node:test"

import { foutcode, magMelden, noteer, overzicht, paginaSoort, schoon } from "./foutenlog"

beforeEach(() => {
  delete (globalThis as any).__rcFouten
})

test("van een adres blijft alleen de soort pagina over", () => {
  assert.equal(paginaSoort("/nl"), "home")
  assert.equal(paginaSoort("/fr/order/order_01ABC/confirmed?token=x"), "order")
  assert.equal(paginaSoort("/[countryCode]/(main)/products/[handle]"), "products")
  assert.equal(paginaSoort("/[countryCode]/(checkout)/checkout"), "checkout")
  assert.equal(paginaSoort("/nl/jan@voorbeeld.nl"), "overig")
  assert.equal(paginaSoort("/feeds/[file]"), "feeds")
  assert.equal(paginaSoort("/iets-geks"), "overig")
  assert.equal(paginaSoort({}), "onbekend")
})

test("foutcode laat geen vrije tekst door", () => {
  assert.equal(foutcode("1234567890"), "1234567890")
  assert.equal(foutcode(42), "42")
  assert.equal(foutcode("<b>hoi</b>"), "-")
  assert.equal(foutcode(undefined), "-")
})

test("de logregel bevat geen persoonsgegevens of sleutels", () => {
  const s = schoon("Fout bij jan.jansen@voorbeeld.nl\n/order?token=geheim cart_01JQZ8ABCDEF1234567890 tel +31 6 1234 5678")
  assert.doesNotMatch(s, /jan|geheim|01JQZ8|1234/)
  assert.match(s, /^Fout bij \[e-mail\]/)
  assert.ok(!s.includes("\n"))
  assert.ok(schoon("x ".repeat(5000)).length <= 200)
  assert.equal(schoon("Cannot read properties of undefined (reading 'id')"), "Cannot read properties of undefined (reading 'id')")
})

test("telt per soort, pagina en code, met een venster van een half uur", () => {
  const t = 1_800_000_000_000
  noteer("server", "/nl/cart", "1", t)
  noteer("server", "/be/cart", "1", t + 1000)
  noteer("browser", "/nl/cart", "1", t + 2000)
  const nu = overzicht(t + 3000)
  assert.equal(nu.laatsteHalfUur, 3)
  assert.deepEqual(nu.fouten.map((f) => [f.soort, f.aantal]), [["browser", 1], ["server", 2]])
  assert.equal(overzicht(t + 31 * 60_000).laatsteHalfUur, 0)
  assert.equal(overzicht(t + 31 * 60_000).laatsteDag, 3)
  assert.equal(overzicht(t + 25 * 3600_000).fouten.length, 0)
})

test("het geheugen blijft klein, maar er blijft niets ongeteld", () => {
  for (let i = 0; i < 300; i++) noteer("server", "/nl/cart", String(i), 1_800_000_000_000 + i)
  const o = overzicht(1_800_000_001_000)
  assert.ok(o.fouten.length <= 52)
  assert.equal(o.laatsteDag, 300)
})

test("hooguit 20 browsermeldingen per minuut", () => {
  const t = 1_800_000_000_000
  assert.equal(Array.from({ length: 25 }, () => magMelden(t)).filter(Boolean).length, 20)
  assert.equal(magMelden(t + 61_000), true)
})
