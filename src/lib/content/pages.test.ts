// Draaien: npm run test:specs
import assert from "node:assert/strict"
import { test } from "node:test"

import { CONTENT_PAGES, LEVERTIJD, RETURN_ADDRESS } from "./pages"

const pageText = (slug: string) =>
  CONTENT_PAGES[slug].blocks
    .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : ""))
    .join("\n")

test("levertijd: één waarde, zichtbaar op verzending, FAQ en voorwaarden", () => {
  assert.equal(LEVERTIJD, "2 tot 4 werkdagen")
  for (const slug of ["verzending", "faq", "algemene-voorwaarden"]) {
    assert.ok(
      pageText(slug).includes(`De levertijd is ${LEVERTIJD}.`),
      `${slug}: zin met levertijd ontbreekt`
    )
  }
})

test("het token [LEVERTIJD] verschijnt nergens meer", () => {
  for (const slug of Object.keys(CONTENT_PAGES)) {
    assert.ok(!pageText(slug).includes("[LEVERTIJD]"), `${slug}: [LEVERTIJD] zichtbaar`)
  }
})

test("retouradres E-Freight staat op retour, FAQ en voorwaarden", () => {
  assert.equal(RETURN_ADDRESS, "RC CHOICE Retouren, p/a E-Freight, Vanadiumweg 13, 3812 PX Amersfoort, Nederland")
  for (const slug of ["retourneren", "faq", "algemene-voorwaarden"]) {
    assert.ok(pageText(slug).includes("Vanadiumweg 13, 3812 PX Amersfoort"), `${slug}: retouradres ontbreekt`)
  }
})

test("geen placeholder of 'adres dat wij je doorgeven' meer", () => {
  for (const slug of Object.keys(CONTENT_PAGES)) {
    const t = pageText(slug)
    assert.ok(!t.includes("[RETOURADRES"), `${slug}: placeholder zichtbaar`)
    assert.ok(!t.includes("adres dat wij je"), `${slug}: vaag retouradres`)
  }
})
