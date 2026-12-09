import { test } from "node:test"
import assert from "node:assert/strict"
import { resolveCountryCode } from "./country-code"

test("landcode uit de params gaat voor", () => {
  assert.equal(resolveCountryCode("be", "/nl/store"), "be")
  assert.equal(resolveCountryCode(["nl"], "/be/x"), "nl")
})

test("zonder params (algemene 404): landcode uit het pad", () => {
  assert.equal(resolveCountryCode(undefined, "/be/dit-bestaat-niet"), "be")
  assert.equal(resolveCountryCode(undefined, "/nl/a/b/c"), "nl")
})

test("geen bruikbare landcode: standaard nl, nooit 'undefined'", () => {
  assert.equal(resolveCountryCode(undefined, "/"), "nl")
  assert.equal(resolveCountryCode(undefined, null), "nl")
  assert.equal(resolveCountryCode(undefined, "/producten/x"), "nl")
  assert.equal(resolveCountryCode("undefined", "/x"), "nl")
})
