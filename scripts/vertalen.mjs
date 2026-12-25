// Ontbrekende vertalingen aanvullen, in drie stappen (uitleg: docs/vertalingen.md):
//   npx tsx scripts/vertalen.mjs open      maakt vertaalwerk.json: Nederlands met lege velden per taal
//   npx tsx scripts/vertalen.mjs verwerk   controleert het ingevulde bestand en zet het in src/lib/content/vertalingen/
//   npx tsx scripts/vertalen.mjs pr        branch, tests, commit en pull request
// Extra: "bron" legt de huidige Nederlandse teksten vast als "gecontroleerd" (na een verouderd-melding).
// Opties: --talen fr,en  --bestand proef.json (eigen catalogus)  --kort (ook te korte omschrijvingen)
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { ownProduct } from "../src/lib/i18n/catalog"
import { ontbrekend } from "../src/lib/i18n/coverage"
import { MARKETS } from "../src/lib/i18n/markets"
import { getallen, vingerafdruk, zelfdeGetallen } from "../src/lib/content/vertalingen"
import { catalogus } from "./catalogus.mjs"

const MAP = "src/lib/content/vertalingen"
const WERK = "vertaalwerk.json"
const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : undefined }
const talen = arg("talen")?.split(",") ?? [...new Set(MARKETS.map((m) => m.lang).filter((l) => l !== "nl"))]
const lees = (f) => JSON.parse(readFileSync(f, "utf8"))
const schrijf = (f, v) => writeFileSync(f, JSON.stringify(v, null, 2) + "\n")
const leeg = () => Object.fromEntries(talen.map((l) => [l, ""]))
const sorteer = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)))

const NEDERLANDS = /\b(de|het|een|naar|voor|niet|met|en|kabel|meter|zwart|wit|stuks|verlengkabel)\b/i
const NEDERLANDS_PER_TAAL = { de: /\b(het|een|naar|voor|niet|met|zwart|wit|stuks|verlengkabel)\b/i, fr: /\b(het|een|naar|voor|niet|met|kabel|meter|zwart|wit|stuks)\b/i }
const tags = (s) => (s.match(/<\/?[a-z0-9]+/gi) ?? []).join(" ")

/** Fouten in één vertaling, of een lege lijst. */
export function keur(nl, tekst, lang, { html = false } = {}) {
  const f = []
  if (typeof tekst !== "string" || !tekst.trim()) return ["leeg"]
  if (tekst.trim() === nl.trim() && NEDERLANDS.test(nl)) f.push("nog Nederlands")
  if (!zelfdeGetallen(getallen(nl), getallen(tekst))) f.push(`andere getallen (${getallen(nl).join(" ")} ≠ ${getallen(tekst).join(" ")})`)
  const m = tekst.replace(/<[^>]+>/g, " ").match(NEDERLANDS_PER_TAAL[lang] ?? NEDERLANDS)
  if (m) f.push(`Nederlands woord "${m[0]}"`)
  if (html ? /<(?!\/?(?:p|ul|li|strong|br)\b)/i.test(tekst) || tags(nl) !== tags(tekst) : /[<>]/.test(tekst)) f.push("andere opmaak dan het Nederlands")
  if (/€|\bEUR\b/.test(tekst) && !/€|\bEUR\b/.test(nl)) f.push("noemt een prijs")
  return f
}

async function open() {
  if (existsSync(WERK)) throw new Error(`${WERK} bestaat al: verwerk het eerst of haal het weg`)
  const { producten, categorieen } = await catalogus(arg("bestand"))
  const bij = new Map(producten.map((p) => [p.handle, p]))
  const w = { uitleg: "Vul elke lege tekst in. Zelfde getallen en dezelfde HTML als het Nederlands. Daarna: npx tsx scripts/vertalen.mjs verwerk", talen, delen: {}, producten: {}, categorieen: {}, waarden: {} }
  for (const lang of talen)
    for (const p of ontbrekend(producten, categorieen, lang)) {
      const zet = (groep, sleutel, nl) => { ((w[groep][sleutel] ??= { nl })[lang] = "") }
      if (p.soort === "categorie") zet("categorieen", p.handle, p.nl)
      else if (p.soort === "materiaal") zet("waarden", p.nl.toLowerCase(), p.nl)
      else if (p.soort === "titel" && p.stand === "ontbreekt") p.delen.forEach((d) => zet("delen", d.toLowerCase(), d))
      else if (p.stand === "verouderd" || (p.stand === "kort" && process.argv.includes("--kort"))) {
        const nl = bij.get(p.handle)
        const x = (w.producten[p.handle] ??= { nl: { title: nl.title, description: nl.description } })
        const was = ownProduct(p.handle, lang)
        x[lang] = { title: "", description: "", ...(was ? { was } : {}) }
      }
    }
  const n = ["delen", "producten", "categorieen", "waarden"].reduce((s, g) => s + Object.keys(w[g]).length, 0)
  if (!n) return console.log("✅ Niets te vertalen.")
  schrijf(WERK, w)
  console.log(`${WERK}: ${n} teksten in ${talen.join(", ")}`)
}

async function verwerk() {
  const w = lees(WERK)
  const { producten } = await catalogus(arg("bestand"))
  const nu = new Map(producten.map((p) => [p.handle, p]))
  const fouten = []
  const data = Object.fromEntries(w.talen.map((l) => [l, lees(`${MAP}/${l}.json`)]))
  const bron = lees(`${MAP}/bron.json`)
  for (const lang of w.talen) {
    for (const groep of ["delen", "categorieen", "waarden"])
      for (const [k, v] of Object.entries(w[groep])) {
        if (!(lang in v)) continue
        const f = keur(v.nl, v[lang], lang)
        if (f.length) fouten.push(`${lang} ${groep} "${k}": ${f.join(", ")}`)
        else data[lang][groep][k] = v[lang].trim()
      }
    for (const [h, v] of Object.entries(w.producten)) {
      if (!(lang in v)) continue
      const p = nu.get(h)
      if (!p || p.title !== v.nl.title || p.description !== v.nl.description) { fouten.push(`${h}: het Nederlands is intussen gewijzigd, begin opnieuw met "open"`); continue }
      const f = [...keur(p.title, v[lang].title, lang).map((x) => `titel ${x}`), ...keur(p.description, v[lang].description, lang, { html: true }).map((x) => `omschrijving ${x}`)]
      if (f.length) fouten.push(`${lang} ${h}: ${f.join(", ")}`)
      else data[lang].producten[h] = { title: v[lang].title.trim(), description: v[lang].description.trim() }
    }
  }
  if (fouten.length) throw new Error(`niets opgeslagen, ${fouten.length} fout(en):\n  ${fouten.join("\n  ")}`)
  for (const h of Object.keys(w.producten)) bron[h] = vastleggen(nu.get(h))
  for (const l of w.talen) schrijf(`${MAP}/${l}.json`, Object.fromEntries(Object.entries(data[l]).map(([g, v]) => [g, sorteer(v)])))
  schrijf(`${MAP}/bron.json`, sorteer(bron))
  rmSync(WERK)
  console.log("✅ Verwerkt. Kijk het na met: git diff " + MAP)
}

const vastleggen = (p) => ({ titel: p.title, omschrijving: vingerafdruk(p.description), getallen: getallen(p.description).join(" ") })

/** Legt vast op welk Nederlands de eigen vertalingen gebaseerd zijn. Pas doen als de vertaling is nagelopen. */
async function bronBijwerken() {
  const { producten } = await catalogus(arg("bestand"))
  const alleen = arg("handle")
  const bron = lees(`${MAP}/bron.json`)
  for (const p of producten) if ((!alleen || p.handle === alleen) && talen.some((l) => ownProduct(p.handle, l))) bron[p.handle] = vastleggen(p)
  schrijf(`${MAP}/bron.json`, sorteer(bron))
  console.log(`✅ bron.json: ${Object.keys(bron).length} producten`)
}

function pr() {
  const git = (...a) => execFileSync("git", a, { encoding: "utf8" }).trim()
  const gewijzigd = git("status", "--porcelain").split("\n").filter(Boolean).map((r) => r.slice(3))
  if (!gewijzigd.length) throw new Error("geen gewijzigde vertalingen")
  const vreemd = gewijzigd.filter((f) => !f.startsWith(MAP))
  if (vreemd.length) throw new Error(`andere wijzigingen in de werkmap: ${vreemd.join(", ")}`)
  const npx = (...a) => execFileSync("npx", a, { stdio: "inherit", shell: process.platform === "win32" })
  npx("tsc", "--noEmit")
  npx("--yes", "tsx", "--test", "src/lib/i18n/titles.test.ts", "src/lib/i18n/coverage.test.ts", "src/lib/content/local.test.ts")
  const branch = `claude/vertalingen-${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "")}`
  git("switch", "-c", branch)
  git("add", MAP)
  git("commit", "-m", "Vertalingen aangevuld voor nieuwe of gewijzigde producten")
  git("push", "-u", "origin", branch)
  const tekst = "Aanvulling uit `scripts/vertalen.mjs`. Alleen teksten op de anderstalige adressen; het Nederlands en Medusa wijzigen niet.\n\nZichtbaar op de site: eerst laten zien, mergen na \"ja\" van R."
  console.log(execFileSync("gh", ["pr", "create", "--repo", "renardcommerce/rc-storefront", "--base", "main", "--head", branch, "--title", "Vertalingen aangevuld", "--body", tekst], { encoding: "utf8" }).trim())
}

const stap = { open, verwerk, pr, bron: bronBijwerken }[process.argv[2]]
if (process.argv[1]?.endsWith("vertalen.mjs")) {
  if (!stap) { console.error("Gebruik: npx tsx scripts/vertalen.mjs open|verwerk|pr|bron"); process.exit(2) }
  Promise.resolve().then(stap).catch((e) => { console.error(`❌ ${e.message}`); process.exit(1) })
}
