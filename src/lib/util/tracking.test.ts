import assert from "node:assert/strict"
import { test } from "node:test"
import { trackingOf } from "./tracking"

test("track & trace: uniek, zonder geannuleerde zendingen, alleen https-links", () => {
  assert.deepEqual(
    trackingOf([
      { labels: [{ tracking_number: "3S1", tracking_url: "" }] },
      { labels: [{ tracking_number: "3S1", tracking_url: "https://vervoerder.example/3S1" }, { tracking_number: " " }] },
      { canceled_at: "2026-12-01", labels: [{ tracking_number: "3S2" }] },
      { labels: [{ tracking_number: "3S3", tracking_url: "javascript:alert(1)" }] },
      { labels: null },
      null,
    ]),
    [
      { number: "3S1", url: "https://vervoerder.example/3S1" },
      { number: "3S3", url: null },
    ]
  )
  assert.deepEqual(trackingOf(undefined), [])
})
