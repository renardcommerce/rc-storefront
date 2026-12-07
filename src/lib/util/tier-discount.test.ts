import assert from "node:assert/strict"
import { test } from "node:test"

import { promotionLabel, TIER_DISCOUNTS } from "./tier-discount"

test("staffels gelijk aan Medusa (STAFFEL-2/4/8 = 4/8/12%)", () => {
  assert.deepEqual(
    TIER_DISCOUNTS.map((t) => [t.quantity, t.percentage]),
    [
      [2, 4],
      [4, 8],
      [8, 12],
    ]
  )
})

test("automatische staffel heet Staffelkorting, codes blijven code", () => {
  assert.equal(promotionLabel({ code: "STAFFEL-2", is_automatic: true }), "Staffelkorting")
  assert.equal(promotionLabel({ code: "STAFFEL-8", is_automatic: true }), "Staffelkorting")
  assert.equal(promotionLabel({ code: "WELKOM10", is_automatic: false }), "WELKOM10")
  // Handmatig ingevoerde code die toevallig zo heet: geen staffel.
  assert.equal(promotionLabel({ code: "STAFFEL-2", is_automatic: false }), "STAFFEL-2")
  assert.equal(promotionLabel({ code: null, is_automatic: false }), "Korting")
})
