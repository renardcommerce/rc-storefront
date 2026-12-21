// Draaien: npm run test:specs
import assert from "node:assert/strict"
import { test } from "node:test"

import { COMPANY, CONTENT_PAGES, LEVERTIJD, RETURN_ADDRESS } from "./pages"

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

const hrefs = (slug: string) =>
  CONTENT_PAGES[slug].blocks.flatMap((b) => (b.type === "link" ? [b.href] : []))

test("bedrijfsgegevens uit COMPANY staan op contact, voorwaarden en privacy", () => {
  for (const key of ["legalName", "address", "email", "kvk", "vat"] as const) {
    assert.ok(COMPANY[key].trim(), `COMPANY.${key} is leeg`)
  }
  for (const slug of ["contact", "algemene-voorwaarden", "privacybeleid"]) {
    const t = pageText(slug)
    for (const v of [COMPANY.address, COMPANY.email, COMPANY.kvk, COMPANY.vat]) {
      assert.ok(t.includes(v), `${slug}: ${v} ontbreekt`)
    }
  }
})

test("herroeping: ontbindingsknop gelinkt vanaf retour en contact", () => {
  assert.ok(hrefs("retourneren").includes("/herroepen"))
  assert.ok(hrefs("contact").includes("/herroepen"))
  assert.ok(hrefs("retourneren").includes("/content/modelformulier-herroeping"))
})

test("herroeping volgens modelinstructie: 14 dagen, kosten retour, terugbetaling incl. standaardverzending", () => {
  const t = pageText("retourneren")
  assert.match(t, /binnen 14 dagen zonder opgave van reden/)
  assert.match(t, /kosten van het terugsturen zijn voor jouw rekening/)
  assert.match(t, /inclusief de kosten voor standaardverzending/)
  assert.match(t, /uiterlijk 14 dagen nadat we je herroeping hebben ontvangen/)
})

test("modelformulier: wettelijke tekst voor goederen", () => {
  const t = pageText("modelformulier-herroeping")
  assert.match(t, /verkoop van de volgende goederen herroep\/herroepen/)
  assert.match(t, /Doorhalen wat niet van toepassing is/)
  assert.ok(t.includes(COMPANY.email))
})

test("privacy: verwerkers, bewaartermijnen, rechten en cookies", () => {
  const t = pageText("privacybeleid")
  for (const w of ["Medusa", "Mollie", "Resend", "E-Freight", "vervoerder", "7 jaar", "binnen een maand", "Autoriteit Persoonsgegevens", "_medusa_cart_id", "alleen met je toestemming", "Google Analytics", "Cookie-instellingen", "Google Ireland", "14 maanden"]) {
    assert.ok(t.includes(w), `privacy: "${w}" ontbreekt`)
  }
})
