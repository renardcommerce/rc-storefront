import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"

// Regressie: een onbekende product-URL gaf een 500 i.p.v. 404, omdat de
// afbeeldingen werden opgehaald vóór de notFound()-check.
test("productpagina: notFound() vóór gebruik van het product", () => {
  const src = readFileSync(
    join(process.cwd(), "src/app/[countryCode]/(main)/products/[handle]/page.tsx"),
    "utf8"
  )
  const body = src.slice(src.indexOf("export default async function ProductPage"))
  const check = body.indexOf("if (!pricedProduct)")
  const use = body.indexOf("getImagesForVariant(pricedProduct")
  assert.ok(check > 0 && use > 0, "verwachte code niet gevonden")
  assert.ok(check < use, "notFound-check moet vóór getImagesForVariant staan")
})
