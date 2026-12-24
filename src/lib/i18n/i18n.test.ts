import assert from "node:assert/strict"
import { test } from "node:test"

import { translator } from "./index"
import {
  activeMarkets,
  countryOf,
  langOf,
  languageChoices,
  marketFor,
  MARKETS,
  previewCodes,
  switchMarketPath,
} from "./markets"
import { en } from "./messages/en"
import { fr } from "./messages/fr"
import { nl } from "./messages/nl"
import { frSpaces, frSpacesDeep } from "./spaces"

const alles = activeMarkets(["fr", "en"])

test("zonder instelling bestaan alleen /nl en /be", () => {
  assert.deepEqual(activeMarkets([]).map((m) => m.code), ["nl", "be"])
  assert.equal(marketFor("fr", activeMarkets([])), null)
  assert.equal(languageChoices("nl", activeMarkets([])).length, 1)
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
  assert.equal(countryOf("de", alles), "de")
  assert.equal(langOf("fr", alles), "fr")
  assert.equal(langOf("de", alles), "nl")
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

test("vertalingen: Frans compleet, zelfde invulvelden als het Nederlands (Engels mag nog gaten hebben)", () => {
  const velden = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort()
  for (const [naam, dict] of Object.entries({ fr, en })) {
    for (const [k, bron] of Object.entries(nl)) {
      const tekst = dict[k as keyof typeof nl]
      if (naam === "fr") assert.ok(tekst, `${naam}: ${k} ontbreekt`)
      if (!tekst) continue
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
