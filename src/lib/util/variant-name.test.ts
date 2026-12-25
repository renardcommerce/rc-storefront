import assert from "node:assert/strict"
import test from "node:test"

import { hasVariantName } from "./variant-name"

test("de naam 'Standaard' van een variant zonder keuze tonen we niet", () => {
  for (const v of ["Standaard", "default", "Default variant ", "", null, undefined]) assert.equal(hasVariantName(v), false)
  assert.equal(hasVariantName("2 meter"), true)
})
