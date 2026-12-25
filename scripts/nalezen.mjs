// Maakt een naleesbestand voor de hele shop: links Nederlands, rechts de vertaling.
// Gebruik: npx tsx scripts/nalezen.mjs fr uit.html [vragen.html]
// vragen.html = een eerder naleesbestand; de lijsten met vragen daaruit komen bovenaan.
import fs from "node:fs"
import { CATEGORY_CONTENT_HANDLES } from "../src/lib/content/categories"
import { GUIDES } from "../src/lib/content/guides"
import { homeIntro } from "../src/lib/content/home"
import { localCategoryContent, localPage, localProductText } from "../src/lib/content/local"
import { CONTENT_PAGES } from "../src/lib/content/pages"
import { PRODUCT_TEXT_HANDLES } from "../src/lib/content/product-texts"
import { nl } from "../src/lib/i18n/messages/nl"
import { fr } from "../src/lib/i18n/messages/fr"
import { en } from "../src/lib/i18n/messages/en"
import { de } from "../src/lib/i18n/messages/de"

const [lang, uit, vragenBestand] = process.argv.slice(2)
if (!["fr", "en", "de"].includes(lang) || !uit) throw new Error("Gebruik: npx tsx scripts/nalezen.mjs fr|en|de uit.html [vragen.html]")
const NAAM = { fr: "Frans", en: "Engels", de: "Duits" }[lang]
const messages = { fr, en, de }[lang]

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const plat = (s) => s.replace(/<li>/g, "\n- ").replace(/<\/p>/g, "\n").replace(/<[^>]+>/g, "").trim()
const NIET = new Set(["type", "href", "slug", "variant", "concept", "categories", "keyword"])
let rijen = 0

function paren(a, b, uitvoer = []) {
  if (typeof a === "string" || typeof b === "string") uitvoer.push([a ?? "", b ?? ""])
  else if (a && b && typeof a === "object")
    for (const k of Object.keys(a)) if (!NIET.has(k)) paren(a[k], b[k], uitvoer)
  return uitvoer
}
const tabel = (lijst) => {
  rijen += lijst.length
  return `<table><tr><th>Nederlands</th><th>${NAAM}</th></tr>${lijst
    .map(([a, b]) => `<tr><td>${esc(plat(a))}</td><td>${esc(plat(b))}</td></tr>`)
    .join("")}</table>`
}
const blok = (kop, a, b) => `<h3>${esc(kop)}</h3>${tabel(paren(a, b))}`

const groepen = {}
for (const k of Object.keys(nl)) (groepen[k.split(".")[0]] ??= []).push([nl[k], messages[k] ?? ""])
const ui = Object.entries(groepen).map(([g, l]) => `<h3>${esc(g)}</h3>${tabel(l)}`).join("")
const producten = PRODUCT_TEXT_HANDLES.map((h) => {
  const x = localProductText(h, lang)
  return `<h3>${esc(x.title)}</h3><p>Omschrijving (zelf geschreven op basis van de Nederlandse productdata):</p><blockquote>${esc(
    plat(x.description)
  )}</blockquote>${tabel(paren(localProductText(h, "nl"), x))}`
}).join("")
const cats =
  blok("Homepage", homeIntro("nl"), homeIntro(lang)) +
  CATEGORY_CONTENT_HANDLES.map((h) => blok(h, localCategoryContent(h, "nl"), localCategoryContent(h, lang))).join("")
const paginas = (lijst) => Object.keys(lijst).map((s) => blok(lijst[s].title, localPage(s, "nl"), localPage(s, lang))).join("")

const vragen = vragenBestand
  ? (fs.readFileSync(vragenBestand, "utf8").match(/<h2>Vragen[\s\S]*?<\/ol>/g) ?? []).join("")
  : ""
const html = `<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>${NAAM} nalezen: hele shop</title><style>body{font:15px/1.5 Calibri,Arial,sans-serif;max-width:1100px;margin:32px auto;padding:0 16px;color:#111}table{border-collapse:collapse;width:100%;table-layout:fixed;margin-bottom:32px}td,th{border:1px solid #ccc;padding:8px;vertical-align:top;text-align:left;overflow-wrap:anywhere;white-space:pre-line}th{background:#f2f0eb}blockquote{white-space:pre-line;margin:0 0 16px;padding:8px 16px;background:#faf9f6}h2{margin-top:48px;border-top:2px solid #111;padding-top:16px}</style></head><body><h1>${NAAM} nalezen: hele shop</h1><p>Concept, niet zichtbaar voor bezoekers. Links staat de Nederlandse tekst van de site, rechts de vertaling. Woorden tussen accolades, zoals {aantal}, vult de site zelf in.</p><p><a href="#ui">1. Knoppen en schermen</a> · <a href="#product">2. Producten</a> · <a href="#cat">3. Homepage en categorieën</a> · <a href="#gids">4. Koopgidsen</a> · <a href="#jur">5. Klantenservice en juridisch</a></p>${vragen}<h2 id="ui">1. Knoppen en schermen</h2>${ui}<h2 id="product">2. Producten</h2>${producten}<h2 id="cat">3. Homepage en categorieën</h2>${cats}<h2 id="gids">4. Koopgidsen</h2>${paginas(GUIDES)}<h2 id="jur">5. Klantenservice en juridisch</h2>${paginas(CONTENT_PAGES)}</body></html>`
fs.writeFileSync(uit, html)
const leeg = (html.match(/<td><\/td>/g) ?? []).length
const woorden = (html.match(/<tr><td>[\s\S]*?<\/td><td>([\s\S]*?)<\/td>/g) ?? [])
  .map((r) => r.split("</td><td>")[1].split(/\s+/).length).reduce((a, b) => a + b, 0)
console.log(`${uit}: ${rijen} regels, ongeveer ${woorden} woorden ${NAAM}, ${leeg} lege cellen`)
