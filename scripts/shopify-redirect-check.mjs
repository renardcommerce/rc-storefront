#!/usr/bin/env node
// Controleert de 301's voor oude Shopify-URL's tegen een draaiende shop (alleen lezen, GET zonder volgen).
// Per pad uit docs/seo/shopify-oude-urls.txt:
//   1. status 301 (geen 302/307/308) met een Location op dezelfde host, onder /nl/, zonder query, niet de homepage;
//   2. de bestemming zelf geeft direct 200 (geen keten, geen 404).
// Gebruik: node scripts/shopify-redirect-check.mjs [--shop https://rcchoice.nl] [--lijst docs/seo/shopify-oude-urls.txt]
import { readFileSync } from "node:fs"

const arg = (name, def) => {
  const i = process.argv.indexOf(`--${name}`)
  return i > -1 ? process.argv[i + 1] : def
}
const SHOP = arg("shop", "https://rcchoice.nl").replace(/\/$/, "")
const LIJST = arg("lijst", "docs/seo/shopify-oude-urls.txt")

const paden = readFileSync(LIJST, "utf8")
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith("#"))

const origin = new URL(SHOP).origin
const get = (url) =>
  fetch(url, { redirect: "manual", headers: { "user-agent": "rc-redirect-check" } })

const fouten = []
const bestemmingen = new Map()
let i = 0

async function check(pad) {
  const res = await get(SHOP + pad)
  const loc = res.headers.get("location")
  if (res.status !== 301) return fouten.push(`${pad}: status ${res.status} (verwacht 301)`)
  if (!loc) return fouten.push(`${pad}: geen Location`)
  const doel = new URL(loc, SHOP)
  if (doel.origin !== origin) return fouten.push(`${pad}: andere host ${doel.origin}`)
  if (doel.search) return fouten.push(`${pad}: query niet weggehaald (${doel.search})`)
  if (!doel.pathname.startsWith("/nl/") || doel.pathname === "/nl/")
    return fouten.push(`${pad}: bestemming ${doel.pathname} (verwacht een pagina onder /nl/, niet de homepage)`)
  if (!bestemmingen.has(doel.pathname)) {
    const r2 = await get(doel.href)
    bestemmingen.set(doel.pathname, r2.status)
  }
  const s2 = bestemmingen.get(doel.pathname)
  if (s2 !== 200) return fouten.push(`${pad} → ${doel.pathname}: bestemming gaf ${s2} (verwacht 200, geen keten)`)
  console.log(`✅ 301 ${pad.length > 70 ? pad.slice(0, 67) + "…" : pad}\n      → ${doel.pathname}`)
}

async function worker() {
  while (i < paden.length) await check(paden[i++])
}

console.log(`Shopify-redirects tegen ${SHOP}: ${paden.length} paden`)
await Promise.all([worker(), worker(), worker(), worker()])
console.log(`\n${bestemmingen.size} verschillende bestemmingen, alle gecontroleerd op 200.`)
if (fouten.length) {
  console.log(`\n❌ ${fouten.length} afwijking(en):\n- ${fouten.join("\n- ")}`)
  process.exit(1)
}
console.log(`✅ Alle ${paden.length} oude paden: 301 naar een bestaande pagina, zonder query en zonder keten.`)
