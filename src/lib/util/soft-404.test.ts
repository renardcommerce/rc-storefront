import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readdirSync } from "node:fs"
import { join } from "node:path"

// Een loading.tsx zet een Suspense-grens om de pagina. Next stuurt dan eerst
// HTTP 200 en kan bij notFound() de status niet meer naar 404 zetten (soft 404:
// "Pagina niet gevonden" met status 200). Deze routes roepen notFound() aan
// voor onbekende producten/categorieën en mogen daarom geen loading.tsx hebben.
const ROUTES = [
  "src/app/[countryCode]/(main)/products/[handle]",
  "src/app/[countryCode]/(main)/categories/[...category]",
  "src/app/[countryCode]/(main)/content/[slug]",
]

// Een catch-all ([...x]) onder [countryCode] botst met de parallel routes van
// /account (@dashboard/@login): /account gaf live een 500 ("entryCSSFiles").
// Onbekende paden vallen daarom op app/not-found.tsx (die zelf header+footer toont).
test("geen catch-all op het hoogste niveau onder [countryCode] (breekt /account)", () => {
  const root = "src/app/[countryCode]"
  const dirs = (d: string) =>
    readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)
  // [countryCode] zelf en de route groups daaronder, zoals (main) en (checkout).
  const levels = [root, ...dirs(root).filter((n) => n.startsWith("(")).map((n) => join(root, n))]
  const bad = levels.flatMap((l) => dirs(l).filter((n) => n.startsWith("[...") || n.startsWith("[[...")).map((n) => join(l, n)))
  assert.deepEqual(bad, [])
})

test("routes met notFound() hebben geen loading.tsx (anders soft 404)", () => {
  for (const r of ROUTES) {
    assert.ok(existsSync(join(r, "page.tsx")), `${r}/page.tsx bestaat`)
    assert.equal(existsSync(join(r, "loading.tsx")), false, `${r}/loading.tsx moet weg`)
  }
})
