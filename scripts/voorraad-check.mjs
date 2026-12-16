#!/usr/bin/env node
// Live-controle na de voorraadstap (B18, LIVEGANG stap 3b). Alleen lezen + anonieme
// testwinkelwagens (geen betaalsessie, geen bestelling, geen mail).
//
//   node scripts/voorraad-check.mjs --csv C:/pad/voorraad.csv [--shop URL] [--api URL] [--index aan]
//
// De CSV (sku;aantal) staat NIET in deze (publieke) repo; geef het pad mee.
// Controleert:
//  1. API: CSV-SKU's hebben voorraadbeheer, geen backorder en precies het aantal;
//     alle overige varianten voorraadbeheer met 0.
//  2. Oververkoop-guard: 1 stuk van een bestelbaar product mag in de winkelwagen,
//     (aantal + 1) niet, en een product met 0 ook niet.
//  3. Pagina's: home (hero + rij), alle producten p1/p2, elke categorie uit het menu,
//     zoeken: bestelbaar eerst, label "Niet op voorraad" alleen achteraan, en geen
//     label bij een bestelbaar product.
//  4. yarn smoke voor NL en BE (--index wordt doorgegeven; sinds stap 7 live: --index aan).
// Exitcode 1 = iets klopt niet.

import { readFileSync, existsSync } from "node:fs"
import { execFileSync } from "node:child_process"

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc), [])
)
const SHOP = (args.shop || "https://shop.rcchoice.nl").replace(/\/$/, "")
const API = (args.api || "https://api.rcchoice.nl").replace(/\/$/, "")
if (!args.csv || !existsSync(args.csv)) {
  console.error("Gebruik: node scripts/voorraad-check.mjs --csv <pad naar sku;aantal>")
  process.exit(2)
}

function publishableKey() {
  if (process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY) return process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY.trim()
  if (existsSync(".env.local")) {
    const m = readFileSync(".env.local", "utf8").match(/^NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=(.*)$/m)
    if (m) return m[1].trim().replace(/^["']|["']$/g, "")
  }
  return null
}
const PK = publishableKey()
const H = { "x-publishable-api-key": PK, "content-type": "application/json" }

const want = new Map(
  readFileSync(args.csv, "utf8")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => l.split(/[;,\t]/).map((c) => c.trim()))
    .filter(([, q]) => /^\d+$/.test(q ?? ""))
    .map(([sku, q]) => [sku, Number(q)])
)

let failed = 0
const t0 = Date.now()
const ok = (cond, msg) => {
  if (!cond) throw new Error(msg)
}
async function step(name, fn) {
  try {
    const info = await fn()
    console.log(`✅ ${name}${info ? " — " + info : ""}`)
  } catch (e) {
    failed++
    console.log(`❌ ${name} — ${e.message}`)
  }
}
async function api(path, body) {
  const r = await fetch(API + path, { method: body ? "POST" : "GET", headers: H, body: body && JSON.stringify(body), signal: AbortSignal.timeout(20000) })
  const j = await r.json().catch(() => ({}))
  return { status: r.status, ok: r.ok, json: j }
}
async function html(path) {
  const r = await fetch(SHOP + path, { signal: AbortSignal.timeout(30000), headers: { "cache-control": "no-cache" } })
  ok(r.status === 200, `${path} gaf ${r.status}`)
  return r.text()
}
// Volgorde van productkaarten: V = bestelbaar (geen label), 0 = "Niet op voorraad"
function cards(page) {
  const marker = 'data-testid="product-wrapper"'
  const pos = []
  for (let i = page.indexOf(marker); i !== -1; i = page.indexOf(marker, i + 1)) pos.push(i)
  return pos.map((p, k) => {
    const before = page.slice(Math.max(0, p - 1500), p)
    const href = (before.match(/\/products\/([^"/?&]+)"[^"]*$/) || before.match(/.*\/products\/([^"/?&]+)/s) || [])[1]
    // tot het einde van de kaart (<li>); afbeeldings-URL's maken een kaart lang
    const end = page.indexOf("</li>", p)
    const segment = page.slice(p, Math.min(pos[k + 1] ?? Infinity, end === -1 ? Infinity : end))
    return { label: segment.includes('data-testid="product-out-of-stock"'), href }
  })
}
const pattern = (list) => list.map((c) => (c.label ? "0" : "V")).join("")
const orderableFirst = (p) => !/0V/.test(p)

console.log(`Voorraadcheck ${SHOP} (CSV: ${want.size} SKU's)`)

let region, variants = [], handleOrderable = new Map()
await step("Regio NL", async () => {
  const { json } = await api("/store/regions")
  region = json.regions?.find((r) => r.countries?.some((c) => c.iso_2 === "nl"))
  ok(region, "geen regio NL")
  return region.name
})

await step("API: voorraad per variant", async () => {
  const { json } = await api(`/store/products?limit=200&region_id=${region.id}&fields=handle,title,variants.id,variants.sku,+variants.manage_inventory,+variants.allow_backorder,+variants.inventory_quantity`)
  variants = json.products.flatMap((p) => p.variants.map((v) => ({ ...v, handle: p.handle, title: p.title })))
  const fout = []
  for (const v of variants) {
    const n = want.get(v.sku)
    const orderable = !v.manage_inventory || v.allow_backorder || (v.inventory_quantity ?? 0) > 0
    handleOrderable.set(v.handle, (handleOrderable.get(v.handle) ?? false) || orderable)
    if (n !== undefined) {
      if (!v.manage_inventory || v.allow_backorder || v.inventory_quantity !== n)
        fout.push(`${v.sku}: verwacht ${n}, is manage=${v.manage_inventory} backorder=${v.allow_backorder} voorraad=${v.inventory_quantity}`)
    } else if (orderable) {
      fout.push(`${v.sku}: hoort op 0, is manage=${v.manage_inventory} voorraad=${v.inventory_quantity}`)
    }
  }
  const missing = [...want.keys()].filter((s) => !variants.some((v) => v.sku === s))
  ok(!missing.length, `niet in de shop: ${missing.join(", ")}`)
  ok(!fout.length, `${fout.length} afwijkingen, o.a. ${fout.slice(0, 3).join(" | ")}`)
  const bestelbaar = [...handleOrderable.values()].filter(Boolean).length
  return `${want.size} met juiste aantal, ${variants.length - want.size} op 0; ${bestelbaar} bestelbare producten`
})

await step("Oververkoop-guard (anonieme testwinkelwagen)", async () => {
  const [sku, n] = [...want.entries()].sort((a, b) => a[1] - b[1])[0]
  const op = variants.find((v) => v.sku === sku)
  const nul = variants.find((v) => !want.has(v.sku))
  ok(op && nul, "geen testvarianten gevonden")
  const { json } = await api("/store/carts", { region_id: region.id })
  const id = json.cart?.id
  ok(id, "winkelwagen aanmaken mislukt")
  const een = await api(`/store/carts/${id}/line-items`, { variant_id: op.id, quantity: 1 })
  ok(een.ok, `1 st ${sku} geweigerd: ${een.json.message}`)
  const teVeel = await api(`/store/carts/${id}/line-items`, { variant_id: op.id, quantity: n })
  ok(!teVeel.ok, `${n + 1} st ${sku} (voorraad ${n}) werd toegestaan`)
  const leeg = await api(`/store/carts/${id}/line-items`, { variant_id: nul.id, quantity: 1 })
  ok(!leeg.ok, `${nul.sku} (voorraad 0) werd toegestaan`)
  return `1 st OK; ${n + 1} st en een product met 0 geweigerd ("${String(teVeel.json.message).slice(0, 50)}")`
})

await step("Home: hero en rij bestelbaar", async () => {
  const page = await html("/nl")
  const hero = (page.match(/data-testid="hero-product"[\s\S]{0,2000}?\/products\/([^"/?]+)/) || [])[1]
  const list = cards(page)
  ok(!hero || handleOrderable.get(hero) !== false, `hero ${hero} is niet bestelbaar`)
  ok(!list.some((c) => c.label), `rij heeft labels: ${pattern(list)}`)
  return `hero ${hero ?? "(geen product)"}; rij ${pattern(list)}`
})

const listPages = ["/nl/store", "/nl/store?page=2", "/nl/store?q=hdmi", "/nl/store?q=hdmi&sortBy=price_asc", "/nl/store?sortBy=price_desc"]
await step("Menu: categorieën", async () => {
  const page = await html("/nl")
  const cats = [...new Set([...page.matchAll(/href="\/nl\/categories\/([^"?#]+)"/g)].map((m) => m[1]))]
  listPages.push(...cats.map((c) => `/nl/categories/${c}`))
  return cats.join(", ")
})

for (const path of listPages) {
  await step(`Bestelbaar eerst: ${path}`, async () => {
    const list = cards(await html(path))
    const p = pattern(list)
    ok(list.length, "geen productkaarten")
    ok(orderableFirst(p), `label vóór een bestelbaar product: ${p}`)
    const wrong = list.filter((c) => c.href && handleOrderable.has(c.href) && handleOrderable.get(c.href) === c.label)
    ok(!wrong.length, `label klopt niet bij: ${wrong.map((c) => c.href).slice(0, 3).join(", ")}`)
    return p
  })
}

await step("Alle bestelbare producten vooraan (alle producten p1+p2)", async () => {
  const list = [...cards(await html("/nl/store")), ...cards(await html("/nl/store?page=2"))]
  ok(list.every((c) => c.href), "productlinks niet gevonden in de HTML")
  const total = [...handleOrderable.values()].filter(Boolean).length
  const v = list.filter((c) => !c.label).length
  ok(v === Math.min(total, list.length), `${v} bestelbaar op p1+p2, verwacht ${Math.min(total, list.length)}`)
  return `${v} van ${total} bestelbare producten op p1+p2`
})

for (const cc of ["nl", "be"]) {
  await step(`Smoke ${cc.toUpperCase()}`, async () => {
    try {
      const out = execFileSync(process.execPath, ["scripts/smoke.mjs", "--country", cc, "--shop", SHOP, "--api", API, ...(args.index ? ["--index", args.index] : [])], { encoding: "utf8", timeout: 120000 })
      return (out.match(/Alles groen[^\n]*/) || ["groen"])[0]
    } catch (e) {
      throw new Error(((e.stdout || "") + "").split("\n").filter((l) => l.startsWith("❌")).join(" | ") || e.message)
    }
  })
}

console.log(failed ? `\n❌ ${failed} stap(pen) mislukt in ${((Date.now() - t0) / 1000).toFixed(1)} s` : `\n✅ Alles klopt in ${((Date.now() - t0) / 1000).toFixed(1)} s`)
process.exit(failed ? 1 : 0)
