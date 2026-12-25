import assert from "node:assert/strict"
import { test } from "node:test"

import { searchProducts, searchTokens } from "./product-search"

const p = (title: string, ean: string, categories: string[] = [], description = "") => ({
  title,
  description,
  categories: categories.map((name) => ({ name })) as any,
  variants: [{ sku: ean, barcode: ean, ean: null }] as any,
})

const CATALOG = [
  p("Internetkabel - CAT8 Ethernet Netwerk tot 40Gbps - RJ45 Platte UTP Kabel - Zwart - 2 Meter", "8721042980441", ["Netwerkkabels", "CAT8"], "Verkrijgbaar in 1, 2 en 30 meter"),
  p("Internetkabel - CAT8 Ethernet Netwerk tot 40Gbps - RJ45 Ronde UTP Kabel - Zwart - 5 Meter", "8721042980442", ["Netwerkkabels", "CAT8"]),
  p("Internetkabel - CAT6 Ethernet Netwerk tot 1000Mbps - RJ45 Platte UTP Kabel - Wit - 2 Meter", "8721042980443", ["Netwerkkabels", "CAT6"]),
  p("DisplayPort naar HDMI Kabel - 4K 30Hz - 1.8 Meter - DP Male naar HDMI Male", "8721042980444", ["DisplayPort naar HDMI"]),
  p("HDMI naar HDMI Kabel - 8K 60Hz - 2 Meter - Sterk en Flexibel Nylon", "8721042980445", ["HDMI"]),
  p("USB C naar DisplayPort Kabel - 4K 60Hz - 1.8 meter", "8721042980446", ["USB-C Video"]),
  p("USB 3.0 Verlengkabel - 5Gbps - USB Male naar USB Female - 1 Meter", "8721042980447", ["USB 3.0"]),
  p("USB-C en USB-A naar USB-B Printerkabel - USB 2.0 - 3 Meter", "8721042980448", ["USB-C"]),
]
const eans = (q: string) => searchProducts(CATALOG, q).products.map((x) => (x.variants as any)[0].sku.slice(-1)).join("")
const set = (q: string) => [...eans(q)].sort().join("")

test("andere woorden voor netwerkkabel vinden dezelfde producten", () => {
  for (const q of ["netwerkkabel", "netwerk kabel", "internetkabel", "ethernet kabel", "utp-kabel", "lan kabel", "Netwerkkabels", "netwrkkabel"]) {
    assert.equal(set(q), "123", q)
  }
})

test("lengte telt mee, hoe hij ook geschreven is", () => {
  for (const q of ["cat8 2m", "cat 8 2 meter", "CAT8 kabel 200 cm", "cat8 2,0 m"]) assert.equal(eans(q), "1", q)
  assert.equal(eans("displayport hdmi 1,8 meter"), "4")
})

test("lengtes uit de omschrijving tellen niet mee", () => {
  const r = searchProducts(CATALOG, "cat8 30 m")
  assert.equal(r.exact, false)
  assert.equal(r.products.length, 2)
})

test("usb-c, usbc, type c en dp", () => {
  for (const q of ["usb-c", "usb c", "usbc", "type c"]) assert.equal(set(q), "68", q)
  assert.equal(set("dp"), "46")
  assert.equal(set("usb"), "678")
})

test("volgorde: displayport naar hdmi staat boven usb-c naar displayport", () => {
  assert.equal(eans("dp naar hdmi")[0], "4")
})

test("ean: heel, met spaties en een deel", () => {
  assert.equal(eans("8721042980441"), "1")
  assert.equal(eans("8721 0429 80441"), "1")
  assert.equal(eans("980445"), "5")
  assert.equal(eans("0000000000000"), "")
})

test("onzin geeft niets, alleen 'kabel' geeft alles", () => {
  assert.equal(eans("xyzzy"), "")
  assert.equal(eans("%"), "")
  assert.equal(eans("kabels"), "12345678")
})

test("woorden", () => {
  assert.deepEqual(searchTokens("Platte CAT 6 kabel 0,5 meter"), ["plat", "cat6", "len:0.5"])
  assert.deepEqual(searchTokens("USB 3.0 verlengkabel 100cm"), ["usb", "usb3.0", "verlengkabel", "len:1"])
})

test("Duitse en Franse woorden vinden hetzelfde als de Nederlandse", () => {
  for (const [nl, anders] of [
    ["netwerkkabel", "Netzwerkkabel"],
    ["platte kabel zwart", "flaches Kabel schwarz"],
    ["ronde witte kabel", "rundes Kabel weiß"],
    ["displayport naar hdmi", "DisplayPort auf HDMI"],
    ["verlengkabel", "Verlängerungskabel"],
    ["printerkabel", "Druckerkabel"],
    ["koppelstuk", "Kupplung für Netzwerkkabel"],
    ["koppelstuk", "coupleur"],
  ]) {
    const [a, b] = [searchTokens(nl), searchTokens(anders)]
    assert.ok(a.every((w) => b.includes(w)), `${anders}: ${b.join(" ")} mist ${a.join(" ")}`)
  }
})
