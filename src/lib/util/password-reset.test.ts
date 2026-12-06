import { test } from "node:test"
import assert from "node:assert/strict"
import { RESET_MESSAGES, isEmail, validateNewPassword } from "./password-reset"

test("e-mailvalidatie", () => {
  assert.equal(isEmail("klant@example.com"), true)
  assert.equal(isEmail(" klant@example.com "), true)
  assert.equal(isEmail("geen-mail"), false)
  assert.equal(isEmail(undefined), false)
})

test("nieuw wachtwoord", () => {
  assert.equal(validateNewPassword("kort", "kort"), RESET_MESSAGES.too_short)
  assert.equal(validateNewPassword("lang-genoeg", "anders123"), RESET_MESSAGES.mismatch)
  assert.equal(validateNewPassword("lang-genoeg", "lang-genoeg"), null)
})
