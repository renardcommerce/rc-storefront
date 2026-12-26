import { test } from "node:test"
import assert from "node:assert/strict"
import { GUIDES } from "../content/guides"
import { GUIDE_PUBLISHED, guideJsonLd } from "./guide-jsonld"
import { ORGANIZATION_ID } from "./organization-jsonld"

test("Article: elke gepubliceerde gids heeft een echte datum", () => {
  const live = Object.keys(GUIDES).filter((s) => !GUIDES[s].concept)
  assert.deepEqual(Object.keys(GUIDE_PUBLISHED).sort(), live.sort())
  for (const d of Object.values(GUIDE_PUBLISHED)) assert.match(d, /^202\d-\d\d-\d\d$/)
})

test("Article: titel, taal en het bedrijf als schrijver", () => {
  const a = guideJsonLd("cat6-snelheid", GUIDES["cat6-snelheid"], { url: "https://rcchoice.nl/nl/content/cat6-snelheid", lang: "nl" })
  assert.equal(a.headline, GUIDES["cat6-snelheid"].title)
  assert.equal(a.author["@id"], ORGANIZATION_ID)
  assert.equal(a.inLanguage, "nl")
  assert.equal(a.datePublished, "2026-12-25")
})
