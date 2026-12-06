import { test } from "node:test"
import assert from "node:assert/strict"
import { navIconClass } from "./nav-styles"

test("header-icoonknoppen hebben een tikdoel van minimaal 44 × 44 px", () => {
  assert.match(navIconClass, /(^| )min-h-tap( |$)/)
  assert.match(navIconClass, /(^| )min-w-tap( |$)/)
})

test("header-icoonknoppen hebben een zichtbare focus", () => {
  assert.match(navIconClass, /focus-visible:shadow-focus/)
})
