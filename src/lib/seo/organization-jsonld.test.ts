import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { join } from "node:path"
import { BRAND_LOGO_PATH, ORGANIZATION_LOGO_PATH, organizationJsonLd, websiteJsonLd } from "./organization-jsonld"
import { COMPANY } from "../content/pages"
import { RETOUR } from "../util/retour"

test("Organization: Renard Commerce (KvK) met merk RC Choice; geen adres of telefoon", () => {
  const o = organizationJsonLd("https://rcchoice.nl/") as any
  assert.equal(o["@type"], "Organization")
  assert.equal(o["@id"], "https://renardcommerce.com/#organization")
  assert.equal(o.name, "Renard Commerce")
  assert.equal(o.url, "https://renardcommerce.com/")
  assert.deepEqual(o.sameAs, ["https://renardcommerce.com/", "https://rcchoice.nl"])
  assert.equal(o.logo, "https://rcchoice.nl/renard-commerce-logo.png")
  assert.deepEqual(o.identifier, { "@type": "PropertyValue", propertyID: "KvK", value: COMPANY.kvk })
  assert.equal(o.iso6523Code, "0106:80198961")
  assert.equal(o.brand.name, "RC Choice")
  assert.equal(o.brand.url, "https://rcchoice.nl")
  assert.equal(o.brand.logo, "https://rcchoice.nl/rc-choice-logo.png")
  assert.equal(o.contactPoint.email, COMPANY.email)
  assert.deepEqual(o.contactPoint.areaServed, ["NL", "BE"])
  assert.equal(o.hasMerchantReturnPolicy.merchantReturnDays, RETOUR.dagen)
  assert.equal(o.address, undefined)
  assert.equal(o.telephone, undefined)
  assert.ok(!JSON.stringify(o).includes(COMPANY.address))
})

test("Organization: beide logobestanden bestaan in public/", () => {
  for (const pad of [ORGANIZATION_LOGO_PATH, BRAND_LOGO_PATH]) assert.ok(existsSync(join(process.cwd(), "public", pad)))
})

test("WebSite: naam van de site en verwijzing naar de organisatie", () => {
  const w = websiteJsonLd("https://rcchoice.nl") as any
  assert.equal(w.name, "RC Choice")
  assert.equal(w.url, "https://rcchoice.nl")
  assert.equal(w.publisher["@id"], organizationJsonLd("https://rcchoice.nl")["@id"])
})
