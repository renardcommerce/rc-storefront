#!/usr/bin/env node
// Controleert wat Search Console meldt: omleidingen, dubbele pagina's en canonicals. Alleen lezen, ± 30 s.
//   node scripts/seo-check.mjs [--shop https://rcchoice.nl]
// 1. Sitemap: elk adres direct 200, canonical op zichzelf, geen noindex, hreflang per markt + x-default.
// 2. Titel en meta description per land uniek binnen de sitemap.
// 3. Alle interne links (vanaf de homepage): geen omleiding, geen fout, en indexeerbaar = met canonical.

const i = process.argv.indexOf("--shop")
const SHOP = (i > 0 ? process.argv[i + 1] : "https://rcchoice.nl").replace(/\/+$/, "")
const CANON = "https://rcchoice.nl" // canonicals wijzen altijd naar productie
const MAX = 600
// Door robots.txt uitgesloten: Google leest ze niet, een canonical is dan zinloos.
const DICHT = /^\/(nl|be|fr|en|de)\/(cart|checkout|account|order)(\/|\?|$)/

const fouten = []
const seen = new Map()
const from = new Map()
const queue = []
const add = (pad, van) => {
  if (seen.has(pad) || seen.size >= MAX) return
  seen.set(pad, null)
  from.set(pad, van)
  queue.push(pad)
}

async function lees(pad) {
  const res = await fetch(SHOP + pad, { redirect: "manual", signal: AbortSignal.timeout(20000) })
  const html = /html/.test(res.headers.get("content-type") ?? "") ? await res.text() : ""
  const pak = (re) => html.match(re)?.[1]
  return {
    status: res.status,
    naar: res.headers.get("location"),
    canonical: pak(/<link rel="canonical" href="([^"]+)"/),
    robots: pak(/<meta name="robots" content="([^"]+)"/) ?? res.headers.get("x-robots-tag") ?? "",
    talen: [...html.matchAll(/hrefLang="([^"]+)"/gi)].map((m) => m[1]).sort().join(","),
    titel: pak(/<title>([^<]*)/),
    description: pak(/<meta name="description" content="([^"]*)/),
    links: [...html.matchAll(/<a\b[^>]*href="([^"#]+)/g)].map((m) => m[1].replace(/&amp;/g, "&")),
  }
}

// Welke markten live staan, blijkt uit de sitemap zelf.
const HREFLANG = { nl: "nl-NL", be: "nl-BE", fr: "fr-BE", en: "en", de: "de-BE" }
const xml = await (await fetch(`${SHOP}/sitemap.xml`)).text()
const sitemap = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
const LANDEN = [...new Set(sitemap.map((p) => p.split("/")[1]))]
const TALEN = [...LANDEN.map((l) => HREFLANG[l]), "x-default"].sort().join(",")
if (!sitemap.length) fouten.push("sitemap is leeg")
for (const p of [...LANDEN.map((l) => `/${l}`), ...sitemap]) add(p, "sitemap")

let bezig = 0
await Promise.all(
  Array.from({ length: 10 }, async () => {
    while (queue.length || bezig) {
      const pad = queue.shift()
      if (!pad) {
        await new Promise((r) => setTimeout(r, 50))
        continue
      }
      bezig++
      try {
        const p = await lees(pad)
        seen.set(pad, p)
        for (const l of p.links) {
          const href = l.startsWith(CANON) ? l.slice(CANON.length) || "/" : l
          if (href.startsWith("/") && !href.startsWith("//") && !/^\/(_next|api)\//.test(href)) add(href, pad)
        }
      } catch (e) {
        fouten.push(`${pad}: ${e.cause?.code ?? e.message}`)
      }
      bezig--
    }
  })
)

for (const pad of sitemap) {
  const p = seen.get(pad)
  if (!p) continue
  if (p.status !== 200) fouten.push(`sitemap ${pad}: ${p.status} ${p.naar ?? ""}`)
  else if (p.canonical !== CANON + pad) fouten.push(`sitemap ${pad}: canonical ${p.canonical}`)
  else if (/noindex/.test(p.robots)) fouten.push(`sitemap ${pad}: noindex`)
  else if (p.talen !== TALEN) fouten.push(`sitemap ${pad}: hreflang ${p.talen}`)
}
for (const land of LANDEN) {
  for (const veld of ["titel", "description"]) {
    const m = new Map()
    for (const pad of sitemap.filter((p) => p.split("/")[1] === land)) {
      const v = seen.get(pad)?.[veld]
      m.set(v, [...(m.get(v) ?? []), pad])
    }
    for (const [v, p] of m) if (p.length > 1) fouten.push(`${land}: zelfde ${veld} op ${p.length} pagina's (${p.join(" ")}): ${v?.slice(0, 60)}`)
  }
}
for (const [pad, p] of seen) {
  if (!p || sitemap.includes(pad)) continue
  if (p.status !== 200) fouten.push(`link ${pad}: ${p.status} ${p.naar ?? ""} (vanaf ${from.get(pad)})`)
  else if (!p.canonical && !/noindex/.test(p.robots) && !DICHT.test(pad)) fouten.push(`link ${pad}: indexeerbaar zonder canonical`)
}

for (const f of fouten) console.log(`❌ ${f}`)
if (seen.size >= MAX) console.log(`⚠️ gestopt bij ${MAX} adressen`)
console.log(`${fouten.length ? "❌" : "✅"} ${sitemap.length} sitemap-adressen en ${seen.size} interne adressen bekeken, ${fouten.length} fout`)
process.exit(fouten.length ? 1 : 0)
