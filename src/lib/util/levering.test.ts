import { test } from "node:test"
import assert from "node:assert/strict"
import { LEVERING, levertijdDagen, levertijdTekst } from "./levering"
import { LEVERTIJD } from "../content/pages"

test("huidige levertijd blijft 2 tot 4 werkdagen (site ongewijzigd)", () => {
  assert.deepEqual(levertijdDagen(), { min: 2, max: 4 })
  assert.equal(levertijdTekst(), "2 tot 4 werkdagen")
  assert.equal(LEVERTIJD, levertijdTekst())
})

test("levertijdTekst: enkelvoud, gelijk en bereik", () => {
  const base = { ...LEVERING, cutoff: "16:00" }
  assert.equal(levertijdTekst({ ...base, verwerking: { min: 0, max: 0 }, transport: { min: 1, max: 1 } }), "1 werkdag")
  assert.equal(levertijdTekst({ ...base, verwerking: { min: 1, max: 1 }, transport: { min: 1, max: 1 } }), "2 werkdagen")
  assert.equal(levertijdTekst({ ...base, verwerking: { min: 0, max: 1 }, transport: { min: 1, max: 2 } }), "1 tot 3 werkdagen")
})

test("config is consistent", () => {
  for (const r of [LEVERING.verwerking, LEVERING.transport]) {
    assert.ok(Number.isInteger(r.min) && Number.isInteger(r.max) && r.min >= 0 && r.min <= r.max)
  }
  assert.ok(LEVERING.cutoff === null || /^([01]\d|2[0-3]):[0-5]\d$/.test(LEVERING.cutoff))
})
