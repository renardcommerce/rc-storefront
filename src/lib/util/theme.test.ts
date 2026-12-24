import { test } from "node:test"
import assert from "node:assert/strict"
import vm from "node:vm"
import { THEME_INIT_SCRIPT, THEME_STORAGE_KEY, nextTheme, resolveTheme } from "./theme"

test("eigen keuze wint, anders licht", () => {
  assert.equal(resolveTheme("dark"), "dark")
  assert.equal(resolveTheme("light"), "light")
  assert.equal(resolveTheme(null), "light")
  assert.equal(resolveTheme("rommel"), "light")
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
    window: { matchMedia: () => ({ matches: true }) }, // apparaat staat op donker
    document: { documentElement: { setAttribute: (k: string, v: string) => (attrs[k] = v) } },
  }
  vm.runInNewContext(THEME_INIT_SCRIPT, ctx)
  return attrs["data-mode"]
}

test("init-script zet data-mode vóór de eerste paint", () => {
  assert.equal(runInit("dark"), "dark")
  assert.equal(runInit("light"), "light")
  // Geen keuze: licht, ook als het apparaat op donker staat
  assert.equal(runInit(null), "light")
  assert.equal(runInit("rommel"), "light")
  // localStorage geblokkeerd (privémodus): geen fout, attribuut blijft staan (licht, uit de server-HTML)
  assert.equal(runInit(null, true), undefined)
})
