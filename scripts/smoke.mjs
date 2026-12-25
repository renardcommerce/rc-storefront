#!/usr/bin/env node
// Smoke-test voor rcchoice.nl (tot de verhuizing: shop.rcchoice.nl, geef dan --shop mee): draai vóór (en na) elke deploy.
//
//   node scripts/smoke.mjs
//   node scripts/smoke.mjs --shop https://rcchoice.nl --api https://api.rcchoice.nl
//   node scripts/smoke.mjs --index aan     (na livegang: indexering moet AAN staan)
//   node scripts/smoke.mjs --mandje pad    (bewaking: hergebruikt de winkelwagen waarvan het id in dit bestand staat)
//   node scripts/smoke.mjs --sleutel optioneel   (zonder publishable key: catalogus en checkout overslaan in plaats van falen)
//
// Publishable key: env NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY, anders uit .env.local.
// Leest alleen, behalve één ding: er wordt één anonieme winkelwagen gemaakt
// (alleen land NL, geen naam/adres/e-mail) en tot de betaalstap gebracht:
// verzendmethode gekozen, betaalmethodes opgehaald. Geen betaalsessie,
// geen bestelling, geen mail. Exitcode 1 als een stap faalt.

import { readFileSync, existsSync, writeFileSync } from "node:fs"

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc), [])
)
const SHOP = (args.shop || "https://rcchoice.nl").replace(/\/$/, "")
const API = (args.api || "https://api.rcchoice.nl").replace(/\/$/, "")
const CC = args.country || "nl" // deel van het adres: nl, be, fr of en
const LAND = { fr: "be", en: "nl", de: "be" }[CC] ?? CC // land in Medusa, zie src/lib/i18n/markets.ts
const TAAL = ["fr", "en", "de"].includes(CC) ? CC : "nl"
const EXPECT_INDEX = (args.index || "uit").toLowerCase() === "aan"
const MANDJE = args.mandje
const SLEUTEL_OPTIONEEL = args.sleutel === "optioneel"
const TIMEOUT = 20000

function publishableKey() {
  if (process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY) return process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY.trim()
  if (existsSync(".env.local")) {
    const m = readFileSync(".env.local", "utf8").match(/^NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=(.*)$/m)
    if (m) return m[1].trim().replace(/^["']|["']$/g, "")
  }
  return null
}
const PK = publishableKey()

let failed = 0
const t0 = Date.now()
async function step(name, fn) {
  const s = Date.now()
  try {
    const info = await fn()
    console.log(`✅ ${name}${info ? ` — ${info}` : ""} (${Date.now() - s} ms)`)
    return true
  } catch (e) {
    failed++
    console.log(`❌ ${name} — ${e.message}`)
    return false
  }
}
const ok = (cond, msg) => { if (!cond) throw new Error(msg) }

async function http(url, opts = {}) {
  const r = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(TIMEOUT), ...opts })
  const text = await r.text()
  let json = null
  try { json = JSON.parse(text) } catch {}
  return { status: r.status, text, json, headers: r.headers }
}
async function store(path, { method = "GET", body } = {}) {
  const r = await http(API + path, {
    method,
    headers: { "x-publishable-api-key": PK, ...(body ? { "content-type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  })
  ok(r.status >= 200 && r.status < 300, `${method} ${path} → ${r.status} ${(r.json?.message || "").slice(0, 120)}`)
  return r.json
}

console.log(`Smoke-test ${SHOP} (API ${API}), land ${CC}\n`)

// 1. Basis
await step("Shop health (/api/health)", async () => {
  const r = await http(`${SHOP}/api/health`)
  ok(r.status === 200 && r.json?.status === "ok", `status ${r.status}`)
  return `uptime ${r.json.uptime}s`
})
await step("Backend health (/health)", async () => {
  const r = await http(`${API}/health`)
  ok(r.status === 200, `status ${r.status}`)
})
await step("Homepage", async () => {
  const r = await http(`${SHOP}/${CC}`)
  ok(r.status === 200, `status ${r.status}`)
  ok(/<title>[^<]*RC Choice/.test(r.text), "titel zonder 'RC Choice'")
  if (TAAL === "nl") ok(/<html[^>]*lang="nl"/.test(r.text), "geen lang=nl")
  else ok(r.text.includes({ fr: "Tous les produits", en: "All products", de: "Alle Produkte" }[TAAL]), `menu niet in ${TAAL}`)
})
await step("Account (inlogpagina)", async () => {
  const r = await http(`${SHOP}/${CC}/account`)
  ok(r.status === 200, `status ${r.status}`)
})
await step("Onbekend pad: 404 mét header", async () => {
  const r = await http(`${SHOP}/${CC}/smoke-bestaat-niet-${Date.now()}`)
  ok(r.status === 404, `status ${r.status}`)
  ok(r.text.includes('data-testid="nav-store-link"'), "404 zonder header")
})
await step("Onbekend bestand in de root: 404", async () => {
  for (const p of [`/smoke-bestaat-niet-${Date.now()}.txt`, "/smoke-bestaat-niet.html"]) {
    const r = await http(`${SHOP}${p}`)
    ok(r.status === 404, `${p} geeft ${r.status} (soft 404?)`)
  }
})
await step(`Indexering staat ${EXPECT_INDEX ? "AAN" : "UIT"} (robots.txt + X-Robots-Tag)`, async () => {
  const robots = await http(`${SHOP}/robots.txt`)
  const home = await http(`${SHOP}/${CC}`)
  const xr = home.headers.get("x-robots-tag") || ""
  const disallowAll = /Disallow: \/\s*$/m.test(robots.text)
  if (EXPECT_INDEX) {
    ok(!disallowAll && !/noindex/.test(xr), `nog geblokkeerd (robots.txt Disallow: / = ${disallowAll}, x-robots-tag="${xr}")`)
    return "indexeerbaar"
  }
  ok(disallowAll && /noindex/.test(xr), `laat indexeren toe (x-robots-tag="${xr}"); bewust? draai dan met --index aan`)
  return "noindex"
})
await step(`Sitemap ${EXPECT_INDEX ? "gevuld (NL + BE, canonical op de shop)" : "leeg"}`, async () => {
  const r = await http(`${SHOP}/sitemap.xml`)
  ok(r.status === 200, `status ${r.status}`)
  const locs = [...r.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  if (!EXPECT_INDEX) {
    ok(locs.length === 0, `${locs.length} URL's terwijl indexering UIT staat`)
    return "leeg"
  }
  const robots = await http(`${SHOP}/robots.txt`)
  ok(robots.text.includes(`Sitemap: ${SHOP}/sitemap.xml`), "robots.txt verwijst niet naar de sitemap op de shop")
  ok(locs.length > 0 && locs.every((u) => u.startsWith(`${SHOP}/`)), "URL's niet allemaal op de shop (NEXT_PUBLIC_BASE_URL?)")
  const n = (k) => locs.filter((u) => u.includes(k)).length
  ok(n(`${SHOP}/nl/products/`) > 0 && n(`${SHOP}/nl/products/`) === n(`${SHOP}/be/products/`), "producten niet gelijk voor NL en BE")
  if (TAAL !== "nl") ok(n(`${SHOP}/${CC}/products/`) === n(`${SHOP}/nl/products/`), `producten niet gelijk voor NL en ${CC.toUpperCase()}`)
  ok(n("/categories/") > 0, "geen categorieën")
  ok(/hreflang="nl-BE"/.test(r.text), "geen hreflang")
  return `${locs.length} URL's, ${n("/nl/products/")} producten, ${n("/nl/categories/")} categorieën per land`
})
// De feeds zijn per land, niet per taal.
if (TAAL === "nl") await step(`Google-feed ${CC.toUpperCase()} ${EXPECT_INDEX ? "gevuld, gelijk aan de sitemap" : "leeg"}`, async () => {
  const r = await http(`${SHOP}/feeds/google-${CC}.xml`)
  ok(r.status === 200, `status ${r.status}`)
  const links = new Set([...r.text.matchAll(/<g:link>([^<]+)<\/g:link>/g)].map((m) => m[1].replace(/&amp;/g, "&")))
  if (!EXPECT_INDEX) {
    ok(links.size === 0, `${links.size} producten terwijl indexering UIT staat`)
    return "leeg"
  }
  const sm = await http(`${SHOP}/sitemap.xml`)
  const products = [...sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(`${SHOP}/${CC}/products/`))
  ok(links.size > 0, "feed is leeg")
  ok(links.size === products.length && products.every((u) => links.has(u)), `feed ${links.size}, sitemap ${products.length} producten (details: node scripts/feed-check.mjs)`)
  return `${links.size} producten, gelijk aan de sitemap`
})

// 2. Catalogus

let product, region
if (!PK && SLEUTEL_OPTIONEEL) console.log("⚠️  Geen publishable key: catalogus, winkelwagen en checkout zijn NIET gecontroleerd")
const haveKey = (PK || !SLEUTEL_OPTIONEEL) && await step("Publishable key gevonden", async () => { ok(PK, "zet NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY of draai vanuit rc-storefront (.env.local)") })
if (haveKey) {
  await step(`Regio voor ${CC.toUpperCase()}`, async () => {
    const { regions } = await store("/store/regions")
    region = regions.find((r) => r.countries?.some((c) => c.iso_2 === LAND))
    ok(region, `geen regio met land ${LAND}`)
    return `${region.name} (${region.currency_code})`
  })
  if (region) {
    await step("Product met prijs", async () => {
      // Bestelbaar product kiezen: na de voorraadstap (rest-op-nul) staan de meeste op 0.
      const { products, count } = await store(`/store/products?limit=200&region_id=${region.id}&fields=id,handle,title,*variants.calculated_price,+variants.inventory_quantity,+variants.manage_inventory,+variants.allow_backorder`)
      const orderable = (v) => v && (!v.manage_inventory || v.allow_backorder || (v.inventory_quantity ?? 0) > 0)
      product = products.find((p) => p.variants?.[0]?.calculated_price?.calculated_amount > 0 && orderable(p.variants[0]))
      ok(product, "geen bestelbaar product met prijs")
      return `${count} producten; test met "${product.title.slice(0, 40)}"`
    })
  }
  if (product) {
    await step("Productpagina", async () => {
      const r = await http(`${SHOP}/${CC}/products/${product.handle}`)
      ok(r.status === 200, `status ${r.status}`)
      ok(r.text.includes("add-product-button"), "geen 'In winkelwagen'-knop")
    })
  }
  if (product) {
    await step("Product zonder landcode: 301 naar het product", async () => {
      const r = await http(`${SHOP}/products/${product.handle}`)
      const loc = new URL(r.headers.get("location") || "/", SHOP).pathname
      ok(r.status === 301 && loc === `/nl/products/${product.handle}`, `status ${r.status} naar ${loc}`)
    })
  }
  await step("Categoriepagina", async () => {
    const r = await http(`${SHOP}/${CC}/categories/audio-video`)
    ok(r.status === 200, `status ${r.status}`)
  })
  await step("Zoeken (netwerkkabel, cat8 2m, onzin)", async () => {
    const found = async (q) => {
      const r = await http(`${SHOP}/${CC}/store?q=${encodeURIComponent(q)}`)
      ok(r.status === 200, `${q}: status ${r.status}`)
      const html = r.text.replace(/<!--.*?-->/g, "")
      return Number((html.match(/data-testid="product-count"[^>]*>\s*(\d+)/) ?? [])[1] ?? 0)
    }
    const [breed, smal, onzin] = await Promise.all(["netwerkkabel", "cat8 2m", "xyzzy"].map(found))
    ok(breed >= 20, `netwerkkabel geeft ${breed} producten`)
    ok(smal >= 1 && smal < breed, `cat8 2m geeft ${smal} producten`)
    ok(onzin === 0, `xyzzy geeft ${onzin} producten`)
  })
  await step("Te hoog paginanummer gaat naar de laatste pagina", async () => {
    for (const p of ["store?page=999", "store?q=hdmi&page=999"]) {
      const r = await http(`${SHOP}/${CC}/${p}`, { redirect: "manual" })
      ok(r.status === 307, `${p}: status ${r.status}`)
    }
  })
  await step("Onbekend product geeft 404", async () => {
    const r = await http(`${SHOP}/${CC}/products/smoke-bestaat-niet-${Date.now()}`)
    ok(r.status === 404, `status ${r.status} (soft 404?)`)
  })
  await step("Servicepagina's", async () => {
    const slugs = ["algemene-voorwaarden", "privacybeleid", "retourneren", "verzending", "contact", "faq", "modelformulier-herroeping"]
    const bad = []
    for (const s of slugs) { const r = await http(`${SHOP}/${CC}/content/${s}`); if (r.status !== 200) bad.push(`${s}=${r.status}`) }
    const h = await http(`${SHOP}/${CC}/herroepen`); if (h.status !== 200) bad.push(`herroepen=${h.status}`)
    ok(!bad.length, bad.join(", "))
    return `${slugs.length + 1} pagina's`
  })

  // 3. Winkelwagen → checkout tot de betaalstap
  let cart
  if (MANDJE && existsSync(MANDJE) && region && product) {
    // Bestaat het mandje niet meer, is het besteld of is het product veranderd: dan gewoon een nieuw mandje.
    const id = readFileSync(MANDJE, "utf8").trim()
    const oud = /^cart_\w+$/.test(id) ? (await store(`/store/carts/${id}?fields=+completed_at`).catch(() => null))?.cart : null
    if (oud && !oud.completed_at && oud.region_id === region.id && oud.items?.length === 1 && oud.items[0].variant_id === product.variants[0].id) cart = oud
  }
  if (cart) {
    await step("Bestaande winkelwagen bijwerken", async () => {
      ;({ cart } = await store(`/store/carts/${cart.id}/line-items/${cart.items[0].id}`, { method: "POST", body: { quantity: 1 } }))
      ok(cart.items?.length === 1 && cart.total > 0, `totaal ${cart.total}`)
      ok(cart.tax_total > 0, "geen btw berekend")
      return `totaal ${cart.total} ${cart.currency_code}`
    })
  } else if (region && product) {
    await step("Winkelwagen maken + product toevoegen", async () => {
      // zoals de shop: winkelwagen meteen met verzendland (nodig voor btw)
      ;({ cart } = await store("/store/carts", { method: "POST", body: { region_id: region.id, shipping_address: { country_code: LAND } } }))
      ;({ cart } = await store(`/store/carts/${cart.id}/line-items`, { method: "POST", body: { variant_id: product.variants[0].id, quantity: 1 } }))
      ok(cart.items?.length === 1 && cart.total > 0, `totaal ${cart.total}`)
      ok(cart.tax_total > 0, "geen btw berekend")
      if (MANDJE) writeFileSync(MANDJE, cart.id)
      return `totaal ${cart.total} ${cart.currency_code}, btw ${Math.round(cart.tax_total * 100) / 100}`
    })
  }
  if (cart) {
    await step("Verzendmethode kiezen", async () => {
      const { shipping_options } = await store(`/store/shipping-options?cart_id=${cart.id}`)
      ok(shipping_options?.length, "geen verzendopties")
      ;({ cart } = await store(`/store/carts/${cart.id}/shipping-methods`, { method: "POST", body: { option_id: shipping_options[0].id } }))
      ok(cart.shipping_methods?.length === 1, "verzendmethode niet gezet")
      return `${shipping_options[0].name}; totaal nu ${cart.total}`
    })
    await step("Betaalstap: betaalmethodes beschikbaar", async () => {
      const { payment_providers } = await store(`/store/payment-providers?region_id=${region.id}`)
      const ids = (payment_providers || []).map((p) => p.id)
      ok(ids.length, "geen betaalmethodes")
      return ids.map((i) => i.replace(/^pp_(mollie_)?/, "")).join(", ")
    })
    await step("Checkoutpagina laadt met deze winkelwagen", async () => {
      const r = await http(`${SHOP}/${CC}/checkout?step=address`, { headers: { cookie: `_medusa_cart_id=${cart.id}` } })
      ok(r.status === 200, `status ${r.status}`)
      const woorden = { nl: ["Afrekenen", "Verzendadres"], fr: ["Adresse de livraison"], en: ["Delivery address"], de: ["Lieferadresse"] }[TAAL]
      ok(woorden.some((w) => r.text.includes(w)), "checkout-inhoud ontbreekt")
    })
  }
}

console.log(`\n${failed ? `❌ ${failed} stap(pen) mislukt` : "✅ Alles groen"} in ${((Date.now() - t0) / 1000).toFixed(1)} s`)
process.exit(failed ? 1 : 0)
