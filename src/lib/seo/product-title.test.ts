import { test } from "node:test"
import assert from "node:assert/strict"
import { deProducts } from "../content/de/products"
import { enProducts } from "../content/en/products"
import { frProducts } from "../content/fr/products"
import { PRODUCT_TEXT_HANDLES } from "../content/product-texts"
import { productPageTitle } from "./product-title"

const kabel = (cat: string, snel: string, vorm: string, lengte: string) => ({
  handle: `internetkabel-${cat}-ethernet-netwerk-tot-${snel}-rj45-${vorm}-utp-kabel-zwart-${lengte}-meter`,
  title: "Internetkabel",
})

test("paginatitel netwerkkabel: categorie, vorm, lengte en kleur, hooguit 60 tekens", () => {
  assert.equal(productPageTitle(kabel("cat8", "40gbps", "platte", "0-5"), "nl"), "Internetkabel CAT8 plat 0,5 meter zwart - tot 40 Gbps")
  assert.equal(productPageTitle(kabel("cat6", "1000mbps", "platte", "2"), "fr"), "Câble réseau CAT6 plat 2 m noir - 1000 Mbps max. | RC Choice")
  assert.equal(productPageTitle(kabel("cat8", "40gbps", "ronde", "1-5"), "en"), "CAT8 network cable 1.5 m round black - up to 40 Gbps")
  assert.equal(productPageTitle(kabel("cat8", "40gbps", "platte", "3"), "de"), "CAT8 Netzwerkkabel 3 m flach schwarz - bis 40 Gbps")
})

test("paginatitel: stekkers en 'sterk en flexibel' eruit, behalve bij verlengkabels", () => {
  const t = (title: string) => productPageTitle({ title, handle: "x" }, "nl")
  assert.equal(t("DisplayPort naar HDMI Kabel - 4K 30Hz - 3 Meter - DP Male naar HDMI Male"), "DisplayPort naar HDMI Kabel - 4K 30Hz - 3 Meter | RC Choice")
  assert.equal(t("DisplayPort naar HDMI Adapter Kabel - 8K 60Hz - Sterk en Flexibel Nylon"), "DisplayPort naar HDMI Adapter Kabel - 8K 60Hz - Nylon")
  assert.equal(t("HDMI kabel"), "HDMI kabel | RC Choice")
  assert.notEqual(
    t("USB 3.0 Verlengkabel - 5Gbps - USB Male naar USB Female - 3 Meter"),
    t("USB 3.0 Verlengkabel - 5Gbps - USB Male naar USB Male - 3 Meter")
  )
})

test("paginatitel: vertaalde titels zijn kort en allemaal verschillend", () => {
  for (const [lang, products] of [["fr", frProducts], ["en", enProducts], ["de", deProducts]] as const) {
    const titels = PRODUCT_TEXT_HANDLES.map((handle) => productPageTitle({ handle, title: products[handle].title }, lang))
    assert.equal(new Set(titels).size, titels.length, lang)
    for (const x of titels) assert.ok(x.length <= 65, `${lang}: ${x.length} ${x}`)
  }
})

test("koppelstuk: past in 60 tekens en houdt 1 naar 2 en het aantal", () => {
  const h = "internet-kabel-koppelstuk"
  const nl = productPageTitle({ handle: h, title: "Internet Kabel Koppelstuk - 1 naar 2 - RJ45 naar RJ45 - Verlengstuk - 2 Stuks" }, "nl")
  assert.equal(nl, "Internet Kabel Koppelstuk - 1 naar 2 - RJ45 - 2 Stuks")
  const fr = productPageTitle({ handle: h, title: "Coupleur pour câble réseau - 1 vers 2 - RJ45 vers RJ45 - 2 pièces" }, "fr")
  assert.equal(fr, "Coupleur pour câble réseau - 1 vers 2 - RJ45 - 2 pièces")
})
