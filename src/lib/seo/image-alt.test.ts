import { test } from "node:test"
import assert from "node:assert/strict"
import { galleryAlts, imageKind, productImageAlt } from "./image-alt"

const cdn = (name: string) => `https://cdn.rcchoice.nl/8720648987908/${encodeURIComponent(name)}`
const T = "DisplayPort naar VGA Adapter Kabel"

test("soort foto uit de bestandsnaam", () => {
  assert.equal(imageKind(cdn("1 Vooraanzicht - DisplayPort naar VGA.jpg")), "vooraanzicht")
  assert.equal(imageKind(cdn("2 Unique Selling Point - DisplayPort naar VGA.jpg")), "kenmerken")
  assert.equal(imageKind(cdn("3 Detail - DisplayPort naar VGA.jpg")), "detail")
  assert.equal(imageKind(cdn("4 In situatie - DisplayPort naar VGA.jpg")), "in gebruik")
  assert.equal(imageKind(cdn("5 In verpakking - DisplayPort naar VGA.jpg")), "in de verpakking")
  assert.equal(imageKind(cdn("6 Anders - DisplayPort naar VGA.jpg")), null)
  assert.equal(imageKind("https://x/foto.jpg"), null)
  assert.equal(imageKind("https://x/%E0%A4%A.jpg"), null) // ongeldige codering: geen fout
  assert.equal(imageKind(null), null)
})

test("alt: titel + soort, anders titel + volgnummer", () => {
  assert.equal(productImageAlt(T, cdn("4 In situatie - x.jpg"), 3, 8), `${T} – in gebruik`)
  assert.equal(productImageAlt(T, cdn("6 Anders - x.jpg"), 5, 8), `${T} – afbeelding 6 van 8`)
  assert.equal(productImageAlt(undefined, cdn("1 Vooraanzicht - x.jpg"), 0, 8), "Productafbeelding 1 van 8")
})

test("galerij: elke foto een eigen alt, ook bij twee keer hetzelfde soort", () => {
  const urls = [
    "1 Vooraanzicht - x.jpg", "2 Unique Selling Point - x.jpg", "3 Detail - x.jpg", "4 In situatie - x.jpg",
    "5 In verpakking - x.jpg", "6 Anders - x.jpg", "7 Anders - x.jpg", "8 Detail - x.jpg",
  ].map(cdn)
  const alts = galleryAlts(T, urls)
  assert.equal(alts.length, 8)
  assert.equal(new Set(alts).size, 8)
  assert.equal(alts[0], `${T} – vooraanzicht`)
  assert.equal(alts[7], `${T} – detail (8 van 8)`)
  assert.ok(alts.every((a) => a.startsWith(T)))
})
