import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import {
  INDEXNOW_ENDPOINT,
  INDEXNOW_KEY,
  indexNowPayload,
  sitemapLocs,
  submitSitemapToIndexNow,
} from "./indexnow"

const BASE = "https://rcchoice.nl"
const XML = `<?xml version="1.0"?><urlset>
<url><loc>https://rcchoice.nl/nl</loc><xhtml:link rel="alternate" hreflang="nl-BE" href="https://rcchoice.nl/be"/></url>
<url><loc> https://rcchoice.nl/be </loc></url>
<url><loc>https://rcchoice.nl/nl/products/a?x=1&amp;y=2</loc></url>
<url><loc>https://rcchoice.nl/nl</loc></url>
<url><loc>https://ander-domein.nl/nl</loc></url>
</urlset>`

test("indexnow: sleutel heeft de juiste vorm en staat openbaar in public/", () => {
  assert.match(INDEXNOW_KEY, /^[a-f0-9]{8,128}$/)
  const file = path.join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`)
  assert.equal(fs.readFileSync(file, "utf8"), INDEXNOW_KEY)
})

test("indexnow: adressen uit de sitemap, zonder dubbele", () => {
  assert.deepEqual(sitemapLocs(XML), [
    "https://rcchoice.nl/nl",
    "https://rcchoice.nl/be",
    "https://rcchoice.nl/nl/products/a?x=1&y=2",
    "https://ander-domein.nl/nl",
  ])
  assert.deepEqual(sitemapLocs(""), [])
})

test("indexnow: melding bevat alleen adressen van de eigen site", () => {
  const p = indexNowPayload(`${BASE}/`, sitemapLocs(XML))
  assert.equal(p.host, "rcchoice.nl")
  assert.equal(p.key, INDEXNOW_KEY)
  assert.equal(p.keyLocation, `https://rcchoice.nl/${INDEXNOW_KEY}.txt`)
  assert.equal(p.urlList.length, 3)
  assert.ok(p.urlList.every((u) => u.startsWith("https://rcchoice.nl/")))
})

test("indexnow: leest de eerste bereikbare sitemap en meldt met POST", async () => {
  const calls: { url: string; init?: RequestInit }[] = []
  const fetchImpl = async (url: string, init?: RequestInit) => {
    calls.push({ url, init })
    if (url.startsWith("http://127.0.0.1")) throw new Error("niet bereikbaar")
    if (url.endsWith("/sitemap.xml")) return new Response(XML, { status: 200 })
    return new Response("", { status: 202 })
  }
  const r = await submitSitemapToIndexNow({
    base: BASE,
    sitemapUrls: ["http://127.0.0.1:8000/sitemap.xml", `${BASE}/sitemap.xml`],
    fetchImpl,
  })
  assert.deepEqual(r, { ok: true, status: 202, count: 3 })
  const post = calls.at(-1)!
  assert.equal(post.url, INDEXNOW_ENDPOINT)
  assert.equal(post.init?.method, "POST")
  assert.equal(JSON.parse(String(post.init?.body)).urlList.length, 3)
})

test("indexnow: lege sitemap of fout bij het melden gooit niet", async () => {
  const leeg = await submitSitemapToIndexNow({
    base: BASE,
    sitemapUrls: [`${BASE}/sitemap.xml`],
    fetchImpl: async () => new Response("<urlset/>", { status: 200 }),
  })
  assert.equal(leeg.ok, false)
  assert.equal(leeg.count, 0)
  const fout = await submitSitemapToIndexNow({
    base: BASE,
    sitemapUrls: [`${BASE}/sitemap.xml`],
    fetchImpl: async (url: string) => {
      if (url.endsWith("/sitemap.xml")) return new Response(XML, { status: 200 })
      return new Response("", { status: 403 })
    },
  })
  assert.deepEqual(fout, { ok: false, status: 403, count: 3 })
})
