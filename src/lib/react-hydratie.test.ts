import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"

const { repareer } = createRequire(import.meta.url)("./react-hydratie.js")

for (const soort of ["production", "development"]) {
  test(`React-reparatie past op de geïnstalleerde Next (${soort})`, () => {
    const bron = readFileSync(`node_modules/next/dist/compiled/react-dom/cjs/react-dom-client.${soort}.js`, "utf8")
    const uit = repareer(bron)
    assert.match(uit, /=== hydrationParentFiber\) \{\n\s+if \(isHydrating\)/)
    assert.doesNotThrow(() => new Function("exports", "require", "process", "module", uit))
  })
}

test("React-reparatie weigert een onbekend bestand", () => {
  assert.throws(() => repareer("function iets() {}"), /past niet meer/)
})
