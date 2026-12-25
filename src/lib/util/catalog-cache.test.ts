import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

// Elke force-cache in deze bestanden hoort elke 5 minuten te verversen; anders blijft de stand van de laatste build staan.
for (const file of ["categories", "collections"]) {
  test(`${file}: elke 5 minuten verversen`, () => {
    const code = readFileSync(`src/lib/data/${file}.ts`, "utf8")
    const blokken = code.match(/const next = \{[^}]*\}/g) ?? []
    assert.ok(blokken.length > 0)
    for (const blok of blokken) assert.match(blok, /revalidate: 300/)
  })
}
