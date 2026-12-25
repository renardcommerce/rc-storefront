import { test } from "node:test"
import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"

// Elke force-cache hoort zelf te verversen; anders blijft de stand van de laatste build (of het
// eerste bezoek) staan. Winkelwagen en klant verversen op hun tag, na elke wijziging door de klant.
const OP_TAG = new Set(["cart.ts", "customer.ts", "locales.ts"])

for (const file of readdirSync("src/lib/data").filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"))) {
  const code = readFileSync(`src/lib/data/${file}`, "utf8")
  if (!code.includes(`cache: "force-cache"`) || OP_TAG.has(file)) continue
  test(`${file}: elke 5 minuten verversen`, () => {
    const cached = code.split(`cache: "force-cache"`).slice(0, -1)
    for (const voor of cached) {
      const blok = voor.slice(voor.lastIndexOf("const next = {"))
      assert.match(blok, /revalidate: 300/)
    }
  })
}

test("bestellingen komen nooit uit de cache: de status verandert buiten de shop om", () => {
  const code = readFileSync("src/lib/data/orders.ts", "utf8")
  assert.ok(!code.includes("force-cache"))
  assert.equal(code.match(/cache: "no-store"/g)?.length, 3)
})

test("klanten krijgen nooit de ruwe foutmelding van de backend", () => {
  for (const f of ["orders", "customer", "returns"]) {
    const code = readFileSync(`src/lib/data/${f}.ts`, "utf8")
    assert.doesNotMatch(code, /error: err(or)?\.(message|toString)/, f)
  }
})
