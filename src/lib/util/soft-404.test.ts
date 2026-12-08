import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { join } from "node:path"

// Een loading.tsx zet een Suspense-grens om de pagina. Next stuurt dan eerst
// HTTP 200 en kan bij notFound() de status niet meer naar 404 zetten (soft 404:
// "Pagina niet gevonden" met status 200). Deze routes roepen notFound() aan
// voor onbekende producten/categorieën en mogen daarom geen loading.tsx hebben.
const ROUTES = [
  "src/app/[countryCode]/(main)/products/[handle]",
  "src/app/[countryCode]/(main)/categories/[...category]",
  "src/app/[countryCode]/(main)/content/[slug]",
  "src/app/[countryCode]/(main)/[...onbekend]",
]

test("routes met notFound() hebben geen loading.tsx (anders soft 404)", () => {
  for (const r of ROUTES) {
    assert.ok(existsSync(join(r, "page.tsx")), `${r}/page.tsx bestaat`)
    assert.equal(existsSync(join(r, "loading.tsx")), false, `${r}/loading.tsx moet weg`)
  }
})
