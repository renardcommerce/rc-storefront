import { test } from "node:test"
import assert from "node:assert/strict"
import vm from "node:vm"
import { THEME_INIT_SCRIPT, THEME_STORAGE_KEY, nextTheme, resolveTheme } from "./theme"

test("eigen keuze wint, anders de standaard", () => {
  assert.equal(resolveTheme("dark", false), "dark")
  assert.equal(resolveTheme("light", true), "light")
  assert.equal(resolveTheme(null, true, "light"), "light")
  assert.equal(resolveTheme(null, true, "system"), "dark")
  assert.equal(resolveTheme("rommel", false, "system"), "light")
})

test("wisselen", () => {
  assert.equal(nextTheme("light"), "dark")
  assert.equal(nextTheme("dark"), "light")
})

function runInit(stored: string | null, throws = false) {
  const attrs: Record<string, string> = {}
  const ctx = {
    localStorage: {
      getItem: (k: string) => {
        if (throws) throw new Error("geblokkeerd")
        return k === THEME_STORAGE_KEY ? stored : null
      },
    },
    window: { matchMedia: () => ({ matches: true }) },
    document: { documentElement: { setAttribute: (k: string, v: string) => (attrs[k] = v) } },
  }
  vm.runInNewContext(THEME_INIT_SCRIPT, ctx)
  return attrs["data-mode"]
}

test("init-script zet data-mode vóór de eerste paint", () => {
  assert.equal(runInit("dark"), "dark")
  assert.equal(runInit("light"), "light")
  // Geen keuze: volgt het apparaat (in deze test donker)
  assert.equal(runInit(null), "dark")
  // localStorage geblokkeerd (privémodus): geen fout, attribuut blijft staan
  assert.equal(runInit(null, true), undefined)
})
