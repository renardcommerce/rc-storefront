#!/usr/bin/env node
// Controle van de Google Merchant-feeds: feed tegen site, JSON-LD en sitemap. Alleen lezen.
//
//   node scripts/feed-check.mjs                                   (live: https://rcchoice.nl)
//   node scripts/feed-check.mjs --feed http://localhost:8000      (feed uit een preview, links naar live)
//   node scripts/feed-check.mjs --country be          (be-fr = België in het Frans, links naar /fr)
//
// Per land (standaard NL, BE en BE in het Frans):
// - de feed geeft 200 met XML, unieke id's en alle verplichte velden;
// - de producten in de feed zijn precies de producten in de sitemap van dat land;
// - per item: de pagina geeft 200 (geen redirect), de JSON-LD heeft dezelfde prijs, valuta,
//   GTIN, merk en InStock, de prijs staat zichtbaar op de pagina, en de hoofdfoto laadt.
// Exitcode 1 bij een afwijking.

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc), [])
)
const SHOP = (args.shop || "https://rcchoice.nl").replace(/\/$/, "")
const FEED = (args.feed || SHOP).replace(/\/$/, "")
const COUNTRIES = (args.country || "nl,be,be-fr").split(",").map((c) => c.trim().toLowerCase())
const TIMEOUT = 30000
const REQUIRED = ["id", "title", "description", "link", "image_link", "availability", "price", "gtin", "brand", "condition"]

const decode = (s) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&")

async function get(url, method = "GET") {
  const r = await fetch(url, { method, redirect: "manual", signal: AbortSignal.timeout(TIMEOUT) })
  return { status: r.status, type: r.headers.get("content-type") || "", text: method === "GET" ? await r.text() : "" }
}

function parseFeed(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => {
    const item = {}
    for (const [, k, v] of m[1].matchAll(/<g:([a-z_]+)>([\s\S]*?)<\/g:\1>/g)) {
      const val = decode(v)
      if (k === "additional_image_link") (item[k] ||= []).push(val)
      else item[k] = val
    }
    return item
  })
}

function productJsonLd(html) {
  for (const [, raw] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(raw)
      const all = [data, ...(Array.isArray(data) ? data : []), ...(data["@graph"] || [])]
      const p = all.find((x) => x && x["@type"] === "Product")
      if (p) return p
    } catch {}
  }
  return null
}

// "11.95" -> "11,95" zoals de pagina hem toont.
const shownPrice = (amount) => Number(amount).toFixed(2).replace(".", ",")

let failures = 0
const fail = (msg) => {
  failures++
  console.log(`   ❌ ${msg}`)
}

for (const cc of COUNTRIES) {
  const feedUrl = `${FEED}/feeds/google-${cc}.xml`
  const pad = cc === "be-fr" ? "fr" : cc // adres op de site
  console.log(`\nFeed ${cc.toUpperCase()}: ${feedUrl}`)
  const f = await get(feedUrl)
  if (f.status !== 200 || !f.type.includes("xml")) {
    fail(`feed gaf ${f.status} (${f.type})`)
    continue
  }
  const items = parseFeed(f.text)
  if (!items.length) {
    fail("feed heeft geen items")
    continue
  }

  // Feed-structuur
  const ids = items.map((i) => i.id)
  if (new Set(ids).size !== ids.length) fail("dubbele id's in de feed")
  for (const it of items) {
    const missing = REQUIRED.filter((k) => !it[k])
    if (missing.length) fail(`${it.id || "?"}: velden ontbreken: ${missing.join(", ")}`)
    if (!it.link?.startsWith(`${SHOP}/${pad}/products/`)) fail(`${it.id}: link niet op ${SHOP}/${pad}/products/ (${it.link})`)
    if (!/^\d+\.\d{2} EUR$/.test(it.price || "")) fail(`${it.id}: prijs niet in de vorm 0.00 EUR (${it.price})`)
    if (it.title?.length > 150) fail(`${it.id}: titel langer dan 150 tekens`)
    if (it.description?.length > 5000) fail(`${it.id}: omschrijving langer dan 5000 tekens`)
    if (/<[a-z/][^>]*>/i.test(it.description || "")) fail(`${it.id}: HTML in de omschrijving`)
  }

  // Feed tegen sitemap
  const sm = await get(`${SHOP}/sitemap.xml`)
  const smProducts = new Set(
    [...sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1])).filter((u) => u.startsWith(`${SHOP}/${pad}/products/`))
  )
  const feedLinks = new Set(items.map((i) => i.link))
  const notInFeed = [...smProducts].filter((u) => !feedLinks.has(u))
  const notInSitemap = [...feedLinks].filter((u) => !smProducts.has(u))
  if (notInFeed.length) fail(`in sitemap, niet in feed: ${notInFeed.join(", ")}`)
  if (notInSitemap.length) fail(`in feed, niet in sitemap: ${notInSitemap.join(", ")}`)
  console.log(`   ${items.length} items, ${smProducts.size} producten in de sitemap`)

  // Per item: pagina, JSON-LD, zichtbare prijs, foto
  for (const it of items) {
    const before = failures
    const page = await get(it.link)
    if (page.status !== 200) {
      fail(`${it.id}: pagina gaf ${page.status}`)
      continue
    }
    const [amount, currency] = it.price.split(" ")
    const ld = productJsonLd(page.text)
    if (!ld) fail(`${it.id}: geen Product-JSON-LD op de pagina`)
    else {
      const offer = Array.isArray(ld.offers) ? ld.offers[0] : ld.offers
      if (Number(offer?.price) !== Number(amount)) fail(`${it.id}: prijs feed ${amount}, JSON-LD ${offer?.price}`)
      if (offer?.priceCurrency !== currency) fail(`${it.id}: valuta feed ${currency}, JSON-LD ${offer?.priceCurrency}`)
      if (!String(offer?.availability).endsWith("InStock")) fail(`${it.id}: feed in_stock, JSON-LD ${offer?.availability}`)
      const ldGtin = ld.gtin13 || ld.gtin14 || ld.gtin12 || ld.gtin8 || ld.gtin
      if (ldGtin !== it.gtin) fail(`${it.id}: GTIN feed ${it.gtin}, JSON-LD ${ldGtin}`)
      if (ld.brand?.name !== it.brand) fail(`${it.id}: merk feed ${it.brand}, JSON-LD ${ld.brand?.name}`)
      if (ld.name && !it.title.startsWith(ld.name.replace(/[\u00a0\u202f]/g, " "))) fail(`${it.id}: titel feed "${it.title}", JSON-LD "${ld.name}"`)
    }
    if (!page.text.includes(shownPrice(amount))) fail(`${it.id}: prijs € ${shownPrice(amount)} niet zichtbaar op de pagina`)
    const img = await get(it.image_link, "HEAD")
    if (img.status !== 200 || !img.type.startsWith("image/")) fail(`${it.id}: hoofdfoto gaf ${img.status} (${img.type})`)
    if (failures === before) console.log(`   ✅ ${it.id} € ${shownPrice(amount)} — ${it.title.slice(0, 60)}`)
  }
}

console.log(failures ? `\n❌ ${failures} afwijking(en)` : "\n✅ Feed, site, JSON-LD en sitemap komen overeen")
process.exit(failures ? 1 : 0)
