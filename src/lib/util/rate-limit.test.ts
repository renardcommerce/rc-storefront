import assert from "node:assert/strict"
import { test } from "node:test"

import { clientIp, createLimiter } from "./rate-limit"

test("ip: de laatste waarde telt, een zelf meegestuurde waarde niet", () => {
  assert.equal(clientIp("1.1.1.1, 203.0.113.7"), "203.0.113.7")
  assert.equal(clientIp("203.0.113.7"), "203.0.113.7")
  assert.equal(clientIp(null), "onbekend")
  assert.equal(clientIp(""), "onbekend")
})

test("rem: na het maximum dicht, na het tijdvak weer open, per sleutel", () => {
  const limited = createLimiter(2, 1000)
  assert.deepEqual([0, 1, 2].map((t) => limited("a", t)), [false, false, true])
  assert.equal(limited("b", 3), false)
  assert.equal(limited("a", 2000), false)
})

test("rem: veel nieuwe sleutels wissen een actieve sleutel niet meteen", () => {
  const limited = createLimiter(1, 1000, 3)
  limited("x", 0)
  limited("k1", 1)
  limited("k2", 2)
  assert.equal(limited("x", 3), true)
  limited("k3", 4)
  assert.equal(limited("x", 5), true)
})
