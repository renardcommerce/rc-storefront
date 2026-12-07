import { test } from "node:test"
import assert from "node:assert/strict"
import { backendErrorLogLine, isUsableCart } from "./cart-state"

test("afgeronde winkelwagen is niet meer bruikbaar", () => {
  assert.equal(isUsableCart(null), false)
  assert.equal(isUsableCart(undefined), false)
  assert.equal(isUsableCart({ completed_at: null }), true)
  assert.equal(isUsableCart({}), true)
  assert.equal(isUsableCart({ completed_at: "2026-12-07T15:56:41.348Z" }), false)
  assert.equal(isUsableCart({ completed_at: new Date() }), false)
})

test("logregel: status en melding, zonder token of e-mailadres", () => {
  const err = Object.assign(new Error("Cart cart_01ABC is already completed."), { status: 400 })
  assert.equal(
    backendErrorLogLine("login-winkelwagen", err),
    "[login-winkelwagen] mislukt: status=400 melding=Cart cart_01ABC is already completed."
  )
  const leak = backendErrorLogLine("x", new Error("Bearer abc.def-ghi voor jan@example.com"))
  assert.equal(leak.includes("abc.def"), false)
  assert.equal(leak.includes("jan@example.com"), false)
  assert.ok(backendErrorLogLine("x", "kapot").includes("status=onbekend"))
  assert.ok(backendErrorLogLine("x", { message: "a".repeat(500) }).length < 260)
})
