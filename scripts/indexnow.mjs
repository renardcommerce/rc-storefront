// Meldt met de hand alle adressen uit de live sitemap bij IndexNow (Bing e.a.).
// Normaal doet de site dit zelf na elke deploy (src/instrumentation.ts).
// Gebruik: node scripts/indexnow.mjs            (melden)
//          node scripts/indexnow.mjs --dry      (alleen tonen wat er gemeld zou worden)
import fs from "node:fs"

const BASE = (process.env.SHOP_URL || "https://rcchoice.nl").replace(/\/+$/, "")
const DRY = process.argv.includes("--dry")
const src = fs.readFileSync(new URL("../src/lib/seo/indexnow.ts", import.meta.url), "utf8")
const key = src.match(/INDEXNOW_KEY = "([a-f0-9]+)"/)?.[1]
const endpoint = src.match(/INDEXNOW_ENDPOINT = "([^"]+)"/)?.[1]
if (!key || !endpoint) throw new Error("sleutel of adres niet gevonden in src/lib/seo/indexnow.ts")

const keyRes = await fetch(`${BASE}/${key}.txt`)
const keyBody = keyRes.ok ? (await keyRes.text()).trim() : ""
if (keyBody !== key) {
  console.error(`❌ Sleutelbestand niet goed bereikbaar op ${BASE}/<sleutel>.txt (status ${keyRes.status})`)
  process.exit(1)
}
const xml = await (await fetch(`${BASE}/sitemap.xml`)).text()
const urls = [...new Set([...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&")))].filter((u) =>
  u.startsWith(`${BASE}/`)
)
console.log(`Sleutelbestand bereikbaar; ${urls.length} adressen in de sitemap.`)
if (DRY || !urls.length) process.exit(urls.length ? 0 : 1)

const res = await fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(BASE).host, key, keyLocation: `${BASE}/${key}.txt`, urlList: urls }),
})
const ok = res.status === 200 || res.status === 202
console.log(`${ok ? "✅" : "❌"} IndexNow antwoordt met status ${res.status}${res.status === 202 ? " (ontvangen, sleutel wordt gecontroleerd)" : ""}`)
process.exit(ok ? 0 : 1)
