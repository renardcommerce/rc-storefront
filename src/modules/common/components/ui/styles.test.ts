import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { badgeClass, buttonClass, cardClass, fieldClass } from "./styles"

test("knoppen hebben altijd een tikdoel van minimaal 44 px", () => {
  for (const v of ["primary", "secondary", "ghost", "accent"] as const) {
    assert.match(buttonClass(v, "md"), /min-h-tap/)
    assert.match(buttonClass(v, "lg"), /min-h-\[3\.25rem\]/)
  }
})

test("goud wordt op licht nooit als tekstkleur gebruikt (contrast)", () => {
  assert.doesNotMatch(badgeClass("gold"), /(^| )text-gold( |$)/)
  assert.match(badgeClass("gold"), /text-gold-ink/)
  // accent-knop: goud vlak met inkt-tekst
  assert.match(buttonClass("accent"), /bg-gold text-ink/)
})

test("kaart en veld gebruiken tokens, geen losse hexwaarden", () => {
  for (const c of [cardClass(true), fieldClass, buttonClass(), badgeClass()]) {
    assert.doesNotMatch(c, /#[0-9a-f]{3,6}/i)
  }
})

// WCAG-contrast van de token-paren, gelezen uit tokens.css
function rgb(css: string, name: string, scope = ":root") {
  const block = css.slice(css.indexOf(scope))
  const m = block.match(new RegExp(`--rc-${name}:\\s*(\\d+) (\\d+) (\\d+)`))
  assert.ok(m, `token ${name} ontbreekt`)
  return [m[1], m[2], m[3]].map(Number)
}
function lum([r, g, b]: number[]) {
  const f = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
function ratio(a: number[], b: number[]) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

test("tekst-tokens halen WCAG AA (4,5:1) op paper en bone", () => {
  const css = readFileSync(join(__dirname, "../../../../styles/tokens.css"), "utf8")
  for (const scope of [":root", '[data-rc-style="wit"]']) {
    const bg = (n: string) => {
      try {
        return rgb(css, n, scope)
      } catch {
        return rgb(css, n)
      }
    }
    for (const fg of ["ink", "muted", "gold-ink"]) {
      for (const b of ["paper", "bone", "surface"]) {
        const r = ratio(rgb(css, fg), bg(b))
        assert.ok(r >= 4.5, `${fg} op ${b} (${scope}) = ${r.toFixed(2)}`)
      }
    }
    // goud als tekst alleen op ink
    assert.ok(ratio(rgb(css, "gold"), rgb(css, "ink")) >= 4.5)
  }
})
