import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"

// Besluit Renard 04-12: blok "Bestelling koppelen" (vraagt een Bestel-ID dat
// klanten niet kennen) niet tonen op de bestellingenpagina.
test("bestellingenpagina toont geen 'Bestelling koppelen'-formulier", () => {
  const src = readFileSync(
    join(process.cwd(), "src/app/[countryCode]/(main)/account/@dashboard/orders/page.tsx"),
    "utf8"
  )
  assert.ok(!src.includes("TransferRequestForm"))
})
