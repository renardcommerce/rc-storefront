import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { join } from "node:path"
import { ORGANIZATION_LOGO_PATH, organizationJsonLd, websiteJsonLd } from "./organization-jsonld"
import { COMPANY } from "../content/pages"
import { RETOUR } from "../util/retour"

test("Organization: naam, logo en klantenservice; geen adres of telefoon", () => {
  const o = organizationJsonLd("https://rcchoice.nl/") as any
  assert.equal(o["@type"], "Organization")
  assert.equal(o.name, "RC Choice")
  assert.equal(o.url, "https://rcchoice.nl")
  assert.equal(o.logo, "https://rcchoice.nl/rc-choice-logo.png")
  assert.equal(o.contactPoint.email, COMPANY.email)
  assert.deepEqual(o.contactPoint.areaServed, ["NL", "BE"])
  assert.equal(o.hasMerchantReturnPolicy.merchantReturnDays, RETOUR.dagen)
  assert.equal(o.address, undefined)
  assert.equal(o.telephone, undefined)
  assert.ok(!JSON.stringify(o).includes(COMPANY.address))
})

test("Organization: het logobestand bestaat in public/", () => {
  assert.ok(existsSync(join(process.cwd(), "public", ORGANIZATION_LOGO_PATH)))
})

test("WebSite: naam van de site en verwijzing naar de organisatie", () => {
  const w = websiteJsonLd("https://rcchoice.nl") as any
  assert.equal(w.name, "RC Choice")
  assert.equal(w.url, "https://rcchoice.nl")
  assert.equal(w.publisher["@id"], organizationJsonLd("https://rcchoice.nl")["@id"])
})
