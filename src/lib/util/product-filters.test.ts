import { test } from "node:test"
import assert from "node:assert/strict"
import { applyFilters, buildFacets, hasFilters, lengthInMeters, parseFilters, productFacetValues } from "./product-filters"

const cat = (handle: string, name: string) => ({ handle, name }) as any
const P = [
  { title: "HDMI kabel 2.1 - 8K - 2 meter", categories: [cat("audio-video", "Audio & Video")] },
  { title: "HDMI kabel 2.1 - 8K - 1 meter", categories: [cat("audio-video", "Audio & Video")] },
  { title: "Netwerkkabel CAT6 plat - 2 meter", categories: [cat("netwerkkabels", "Netwerkkabels")] },
  { title: "Netwerkkabel CAT6 plat - 0,5 meter", categories: [cat("netwerkkabels", "Netwerkkabels")] },
  { title: "Mini DisplayPort naar HDMI Adapter", categories: [cat("audio-video", "Audio & Video")] },
]

test("parseFilters: alleen bekende sleutels, getrimd", () => {
  assert.deepEqual(parseFilters({ lengte: " 2 m ", foo: "x", aansluiting: ["HDMI", "VGA"] }), { lengte: "2 m", aansluiting: "HDMI" })
  assert.equal(hasFilters({}), false)
})

test("facetwaarden uit titel via product-specs", () => {
  const v = productFacetValues(P[0])
  assert.deepEqual(v.categorie, [{ value: "audio-video", label: "Audio & Video" }])
  assert.equal(v.lengte[0]?.value, "2 m")
  assert.equal(v.aansluiting[0]?.value, "HDMI")
})

test("filteren op lengte + categorie", () => {
  assert.deepEqual(applyFilters(P, { lengte: "2 m" }).map((p) => p.title.slice(0, 5)), ["HDMI ", "Netwe"])
  assert.equal(applyFilters(P, { lengte: "2 m", categorie: "netwerkkabels" }).length, 1)
  assert.equal(applyFilters(P, {}).length, P.length)
})

test("facetten tellen over de andere filters; lengte numeriek gesorteerd; actieve waarde blijft zichtbaar", () => {
  const f = buildFacets(P, { categorie: "netwerkkabels" })
  assert.deepEqual(f.lengte.map((o) => [o.label, o.count]), [["0,5 m", 1], ["2 m", 1]])
  assert.deepEqual(f.categorie.map((o) => [o.value, o.count]), [["audio-video", 3], ["netwerkkabels", 2]])
  const g = buildFacets(P, { categorie: "netwerkkabels", aansluiting: "VGA" })
  assert.ok(g.aansluiting.some((o) => o.value === "VGA" && o.count === 0))
})

test("lengthInMeters", () => {
  assert.equal(lengthInMeters("50 cm"), 0.5)
  assert.equal(lengthInMeters("1,5 m"), 1.5)
  assert.equal(lengthInMeters("onbekend"), Infinity)
})
