import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"

import { FALLBACK_RETURN_REASONS, RETURN_COST_TEXT } from "../content/returns"
import { AUTH_MESSAGES } from "../util/auth-errors"
import { formatOrderDate, orderListStatus } from "../util/order-display"
import { STATUS_LABELS } from "../util/order-status"
import { RESET_MESSAGES } from "../util/password-reset"
import { CART_UPDATE_FAILED, STOCK_ERROR_MESSAGE } from "../util/stock"
import { fromDutch, translator } from "./index"
import {
  activeMarkets,
  countryOf,
  langOf,
  languageChoices,
  marketFor,
  marketForCountry, marketForLanguages,
  MARKETS,
  previewCodes,
  switchMarketPath,
} from "./markets"
import { en } from "./messages/en"
import { fr } from "./messages/fr"
import { nl } from "./messages/nl"
import { frSpaces, frSpacesDeep } from "./spaces"

const alles = activeMarkets([])
// Zo stond het vóór de livegang van Frans en Engels; terugzetten moet blijven werken.
const concept = MARKETS.map((m) => (m.lang === "nl" ? m : { ...m, status: "concept" as const }))

test("live: /nl, /be, /fr en /en; Duits niet zonder letterlijk ja van R", () => {
  assert.deepEqual(alles.map((m) => m.code), ["nl", "be", "fr", "en"])
})

test("een taal in concept bestaat alleen als de preview hem noemt", () => {
  assert.deepEqual(activeMarkets([], concept).map((m) => m.code), ["nl", "be"])
  assert.deepEqual(activeMarkets(["fr"], concept).map((m) => m.code), ["nl", "be", "fr"])
  assert.equal(marketFor("fr", activeMarkets([], concept)), null)
  assert.equal(languageChoices("nl", activeMarkets([], concept)).length, 1)
})

test("elke code staat er één keer in en hoort bij NL of BE", () => {
  assert.equal(new Set(MARKETS.map((m) => m.code)).size, MARKETS.length)
  for (const m of MARKETS) assert.ok(["nl", "be"].includes(m.country), m.code)
})

test("previewCodes leest een kommalijst", () => {
  assert.deepEqual(previewCodes(" FR, en ,"), ["fr", "en"])
  assert.deepEqual(previewCodes(undefined), [])
})

test("taaladres hoort bij een land; onbekend blijft zichzelf", () => {
  assert.equal(countryOf("fr", alles), "be")
  assert.equal(countryOf("en", alles), "nl")
  assert.equal(countryOf("be", alles), "be")
  assert.equal(countryOf("de", activeMarkets(["de"])), "be")
  assert.equal(countryOf("es", alles), "es")
  assert.equal(langOf("fr", alles), "fr")
  assert.equal(langOf("de", activeMarkets(["de"])), "de")
  assert.equal(langOf("de", alles), "nl")
  assert.equal(langOf("es", alles), "nl")
})

test("taalkeuze: één per taal, Nederlands gaat vanaf /fr terug naar /be", () => {
  assert.deepEqual(languageChoices("nl", alles).map((m) => m.code), ["nl", "fr", "en"])
  assert.deepEqual(languageChoices("be", alles).map((m) => m.code), ["be", "fr", "en"])
  assert.deepEqual(languageChoices("fr", alles).map((m) => m.code), ["be", "fr", "en"])
})

test("taal wisselen houdt de pagina vast", () => {
  assert.equal(switchMarketPath("/be/products/be-kabel", "be", "fr"), "/fr/products/be-kabel")
  assert.equal(switchMarketPath("/nl", "nl", "en"), "/en")
  assert.equal(switchMarketPath("/iets", "nl", "en"), "/en")
})

test("vertalingen: Frans en Engels compleet, zelfde invulvelden als het Nederlands", () => {
  const velden = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort()
  for (const [naam, dict] of Object.entries({ fr, en })) {
    for (const [k, bron] of Object.entries(nl)) {
      const tekst = dict[k as keyof typeof nl]
      assert.ok(tekst, `${naam}: ${k} ontbreekt`)
      assert.deepEqual(velden(tekst), velden(bron), `${naam}: ${k}`)
    }
  }
})

test("Frans: vaste spatie voor ? ! : ; » € %", () => {
  assert.equal(frSpaces("Prêt ? 20 € « oui »"), "Prêt\u00a0? 20\u00a0€ «\u00a0oui\u00a0»")
  assert.deepEqual(frSpacesDeep({ href: "/a ?", items: ["a :"] }), { href: "/a ?", items: ["a\u00a0:"] })
})

test("translator vult waarden in", () => {
  assert.equal(translator("nl")("nav.freeShipping", { bedrag: 20 }), "Gratis verzending vanaf € 20 (NL & BE)")
  assert.equal(translator("fr")("nav.cart"), "Panier")
})

test("na het adres: Nederlands volgt het land, Frans blijft Frans", () => {
  for (const land of ["nl", "be"]) {
    for (const hier of ["nl", "be", null, undefined, "", "xx"]) assert.equal(marketForCountry(hier, land, alles), land)
    assert.equal(marketForCountry("fr", land, alles), "fr")
    assert.equal(marketForCountry("en", land, alles), "en")
    // Taal weer in concept: een oude cookie of een verzonnen waarde verandert niets.
    assert.equal(marketForCountry("fr", land, activeMarkets([], concept)), land)
  }
})

test("bekende Nederlandse teksten van de server worden vertaald, de rest blijft staan", () => {
  assert.equal(fromDutch("Bezorgd", "fr"), "Livrée")
  assert.equal(fromDutch("Bezorgd", "nl"), "Bezorgd")
  assert.equal(fromDutch("Onbekende melding", "fr"), "Onbekende melding")
  for (const tekst of [...Object.values(STATUS_LABELS), ...Object.values(AUTH_MESSAGES), ...Object.values(RESET_MESSAGES), ...FALLBACK_RETURN_REASONS, RETURN_COST_TEXT, STOCK_ERROR_MESSAGE, CART_UPDATE_FAILED]) {
    for (const lang of ["fr", "en", "de"] as const) assert.notEqual(fromDutch(tekst, lang), tekst, `${lang} ontbreekt: ${tekst}`)
  }
})

test("elke bestelstatus in de lijst heeft Frans, en de datum volgt de taal", () => {
  for (const status of ["pending", "canceled"])
    for (const payment_status of ["captured", "refunded", "partially_refunded", "not_paid"])
      for (const fulfillment_status of ["not_fulfilled", "shipped", "delivered"]) {
        const label = orderListStatus({ status, payment_status, fulfillment_status })
        for (const lang of ["fr", "en", "de"] as const) assert.notEqual(fromDutch(label, lang), label, `${lang} ontbreekt: ${label}`)
      }
  assert.equal(formatOrderDate("2026-12-07T12:00:00Z"), "7-12-2026")
  assert.match(formatOrderDate("2026-12-07T12:00:00Z", "fr"), /^0?7\/12\/2026$/)
  assert.equal(formatOrderDate("2026-12-07T12:00:00Z", "en"), "07/12/2026")
})

test("Duits: concept, dus nergens zichtbaar en niet in de productiebundel; live vraagt een gewone import", () => {
  const de = MARKETS.find((m) => m.code === "de")!
  const bron = readFileSync("src/lib/i18n/index.ts", "utf8")
  const voorwaardelijk = /process\.env\.NEXT_PUBLIC_LANG_PREVIEW/.test(bron)
  assert.equal(voorwaardelijk, de.status === "concept", "zet de import van messages/de in index.ts om")
  if (de.status === "concept") {
    assert.equal(marketFor("de", activeMarkets([])), null)
    assert.ok(!activeMarkets([]).some((m) => m.lang === "de"))
  }
})

test("taal van het toestel bepaalt het adres bij een eerste bezoek", () => {
  const kies = (h?: string | null) => marketForLanguages(h).code
  for (const leeg of [undefined, null, "", "*", ";;;", "q=1", "<script>"]) assert.equal(kies(leeg), "nl", String(leeg))
  assert.equal(kies("nl-NL,nl;q=0.9,en;q=0.8"), "nl")
  assert.equal(kies("nl-BE"), "be")
  assert.equal(kies("fr-FR,fr;q=0.9,en;q=0.8"), "fr")
  assert.equal(kies("de-AT"), "en") // Duits staat niet live
  assert.equal(marketForLanguages("de-AT", activeMarkets(["de"])).code, "de")
  assert.equal(kies("en-US,en;q=0.9"), "en")
  // Engels toestel van een Nederlander
  assert.equal(kies("en-US,en;q=0.9,nl;q=0.8"), "nl")
  assert.equal(kies("en,nl-BE;q=0.5"), "be")
  // volgorde volgt q, niet de plek; q=0 betekent: niet
  assert.equal(kies("fr;q=0.2,en;q=0.9"), "en")
  assert.equal(kies("de,fr;q=0.2"), "fr")
  assert.equal(kies("de;q=0,fr"), "fr")
  assert.equal(kies("pl-PL,pl;q=0.9"), "en")
})
