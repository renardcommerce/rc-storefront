import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

// "@stripe/stripe-js" (zonder /pure) laadt js.stripe.com al bij import, op elke checkout.
// Alleen /pure of type-only imports toegestaan.
function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? files(p) : /\.(ts|tsx)$/.test(p) ? [p] : []
  })
}

test("geen eager import van @stripe/stripe-js", () => {
  const offenders = files("src").filter((f) =>
    readFileSync(f, "utf8")
      .split("\n")
      .some((l) => /^import\s+(?!type\b)[^;]*from\s+["']@stripe\/stripe-js["']/.test(l))
  )
  assert.deepEqual(offenders, [])
})
