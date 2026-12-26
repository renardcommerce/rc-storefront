#!/usr/bin/env node
// Nagebootste toestellen: iPhone en iPad in WebKit (de motor van Safari), Android in Chromium.
//
//   node scripts/toestellen/check.mjs --shop https://rcchoice.nl --landen nl,be,fr,en,de --deel webkit --uit uitslag
//
// Doet twee dingen: elke pagina uit de sitemap nameten, en per adres een aankoop doorlopen tot en met de
// betaalmethodes. Er wordt niets betaald en geen betaalsessie gestart. Per adres en toestel blijft er één
// anonieme winkelwagen met een verzonnen testadres achter in Medusa; draai dit dus niet op een klok.
// Playwright staat niet in package.json: `npm i --no-save playwright@1.66.1` (zie .github/workflows/toestellen.yml).
import fs from "node:fs"
import { chromium, devices, webkit } from "playwright"

import { dekFn, meetFn } from "./meet.mjs"

const args = Object.fromEntries(process.argv.slice(2).reduce((l, a, i, all) => (a.startsWith("--") ? [...l, [a.slice(2), all[i + 1]]] : l), []))
const SHOP = (args.shop || "https://rcchoice.nl").replace(/\/$/, "")
const LANDEN = (args.landen || "nl,be,fr,en,de").split(",")
const DEEL = args.deel || "webkit"
const UIT = args.uit || "uitslag"
const WERKERS = Number(args.werkers || 4)
const TOESTELLEN = {
  webkit: { "iPhone SE": devices["iPhone SE (3rd gen)"], "iPhone 15": devices["iPhone 15"], "iPhone 15 Pro Max liggend": devices["iPhone 15 Pro Max landscape"], "iPad Mini": devices["iPad Mini"] },
  android: { "Galaxy S9+": devices["Galaxy S9+"], "Pixel 7": devices["Pixel 7"], "Pixel 7 liggend": devices["Pixel 7 landscape"] },
}[DEEL]
const GOOGLE = /google-analytics|googletagmanager|doubleclick|google\.[a-z.]+\/(ads|pagead|ccm)|googleadservices/
// Meldingen over verzoeken die we zelf tegenhouden of afbreken (Google, vooruit laden terwijl de test al verder klikt), en de 404 die we opvragen.
const RUIS = /Failed to fetch RSC payload|^TypeError: Load failed$|ERR_FAILED|Blocked by|access control|due to|status of 404/

fs.mkdirSync(UIT, { recursive: true })
const browser = await (DEEL === "webkit" ? webkit.launch() : chromium.launch({ channel: args.kanaal })) // lokaal: --kanaal chrome
const fouten = []
const meld = (soort, waar, wat) => fouten.push({ soort, waar, wat: String(wat).slice(0, 220) })

async function pagina(toestel, waar, { thema = "light", consent = true } = {}) {
  const { defaultBrowserType, ...opties } = TOESTELLEN[toestel]
  const ctx = await browser.newContext({ ...opties, reducedMotion: "reduce" })
  await ctx.route(GOOGLE, (r) => r.abort())
  await ctx.addInitScript(([m, ok]) => {
    try {
      localStorage.setItem("rc-theme", m)
      if (ok) localStorage.setItem("rc-consent", JSON.stringify({ v: 1, analytics: false, marketing: false, at: Date.now() }))
    } catch {}
  }, [thema, consent])
  const t = await ctx.newPage()
  t.on("console", (x) => x.type() === "error" && !RUIS.test(x.text()) && meld("CONSOLE", waar, x.text()))
  t.on("pageerror", (x) => meld("JSFOUT", waar, x.message))
  // De shop meldt een getoonde foutpagina hier. Zelf opvangen: dan staat hij in de uitslag en niet in de telling van de shop.
  await ctx.route("**/api/fout", (r) => { meld("FOUTPAGINA", waar, r.request().postData()); return r.fulfill({ status: 204 }) })
  return t
}

async function meet(t, waar, { onderaan = true } = {}) {
  await t.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)) }
    scrollTo(0, document.body.scrollHeight)
    await Promise.race([Promise.all([...document.images].map((x) => x.complete || new Promise((r) => { x.onload = x.onerror = r }))), new Promise((r) => setTimeout(r, 2000))])
  })
  const uit = onderaan ? await t.evaluate(dekFn) : []
  await t.evaluate(() => scrollTo(0, 0))
  uit.push(...(await t.evaluate(meetFn, true)))
  // iOS zoomt vanzelf in op een veld met letters kleiner dan 16 px.
  uit.push(...(await t.evaluate(() => [...document.querySelectorAll("input:not([type=hidden]):not([type=radio]):not([type=checkbox]),select,textarea")]
    .filter((e) => e.checkVisibility() && e.getBoundingClientRect().width > 2 && parseFloat(getComputedStyle(e).fontSize) < 16)
    .map((e) => ["INZOOMEN", `${e.name || e.id || e.tagName} ${getComputedStyle(e).fontSize}`]))))
  for (const [soort, ...rest] of uit) meld(soort, waar, rest.join(" | "))
}

// 1. Alle pagina's. Het toestel wisselt per pagina, zodat elk toestel elk paginatype ziet zonder dat de test uren duurt.
const sitemap = await (await fetch(`${SHOP}/sitemap.xml`)).text()
const paden = [...sitemap.matchAll(/<loc>[^<]*?\/nl(\/[^<]*)?<\/loc>/g)].map((m) => m[1] ?? "")
const extra = ["/store?q=hdmi", "/store?q=bestaatniet", "/cart", "/account", "/wachtwoord-vergeten", "/herroepen", "/bestaat-niet"]
const vast = ["", "/store", paden.find((p) => p.startsWith("/categories/")), paden.find((p) => p.startsWith("/products/")), "/content/contact", "/account"]
const namen = Object.keys(TOESTELLEN)
const klussen = []
LANDEN.forEach((cc, l) => [...paden, ...extra].forEach((pad, i) => {
  for (const n of vast.includes(pad) ? namen : [namen[(i + l) % namen.length]]) klussen.push({ cc, pad, n, thema: (i + l) % 2 ? "dark" : "light" })
}))
let metingen = 0
async function werker() {
  for (let k; (k = klussen.shift()); ) {
    const waar = `/${k.cc}${k.pad} · ${k.n} · ${k.thema}`
    let t
    try {
      t = await pagina(k.n, waar, k)
      const r = await t.goto(`${SHOP}/${k.cc}${k.pad}`, { waitUntil: "load", timeout: 45000 })
      if (r.status() !== (k.pad === "/bestaat-niet" ? 404 : 200)) meld("STATUS", waar, r.status())
      await t.waitForTimeout(700)
      await meet(t, waar)
      if (vast.includes(k.pad) && ["nl", "fr", "de"].includes(k.cc)) await t.screenshot({ path: `${UIT}/${k.cc}${k.pad.replace(/\W+/g, "_") || "_home"}-${k.n.replace(/\W+/g, "")}.jpg`, type: "jpeg", quality: 60 })
      metingen++
    } catch (e) { meld("LAADTNIET", waar, e.message) }
    await t?.context().close()
  }
}
await Promise.all(Array.from({ length: WERKERS }, werker))

// 2. De aankoop: cookiebanner, menu, zoeken, taal, licht/donker, winkelwagen, adres, verzending, betaalmethodes.
const id = (x) => `[data-testid="${x}"]`
const product = paden.find((p) => p.startsWith("/products/displayport-naar-hdmi-kabel")) ?? paden.find((p) => p.startsWith("/products/"))
const stappen = []
for (const cc of LANDEN) {
  const n = DEEL === "webkit" ? "iPhone 15" : "Pixel 7"
  let stap = "start"
  const waar = () => `aankoop /${cc} · ${n} · ${stap}`
  const foto = (naam) => t.screenshot({ path: `${UIT}/aankoop-${cc}-${naam}.jpg`, type: "jpeg", quality: 60 })
  const t = await pagina(n, `aankoop /${cc} · ${n}`, { consent: false })
  t.setDefaultTimeout(20000)
  try {
    stap = "cookiebanner"
    await t.goto(`${SHOP}/${cc}`, { waitUntil: "load" })
    const banner = t.locator('[data-testid="consent-reject"]')
    await banner.waitFor({ timeout: 8000 })
    await foto("cookiebanner")
    await banner.tap()
    await banner.waitFor({ state: "hidden" })
    stap = "menu"
    await t.locator(id("nav-menu-button")).tap()
    await t.locator(id("nav-menu-popup")).waitFor()
    await meet(t, waar(), { onderaan: false }) // het menu ligt over de pagina heen
    await foto("menu")
    await t.locator(id("close-menu-button")).tap()
    await t.locator(id("nav-menu-popup")).waitFor({ state: "hidden" })
    stap = "licht/donker"
    await t.locator(id("theme-toggle")).first().tap()
    if ((await t.evaluate(() => document.documentElement.dataset.mode)) !== "dark") throw new Error("thema wisselt niet")
    await t.locator(id("theme-toggle")).first().tap()
    stap = "taalkiezer"
    await t.locator(id("language-switcher")).tap()
    await t.locator(id("language-menu")).waitFor()
    await foto("taal")
    await t.keyboard.press("Escape")
    stap = "zoeken"
    await t.locator(id("nav-search-input")).first().fill("hdmi")
    await t.keyboard.press("Enter")
    await t.waitForURL(/q=hdmi/)
    stap = "in winkelwagen"
    await t.goto(`${SHOP}/${cc}${product}`, { waitUntil: "load" })
    await t.waitForTimeout(1000)
    await t.locator(id("add-product-button")).first().tap()
    await t.locator(id("add-to-cart-toast")).waitFor()
    await foto("toegevoegd")
    stap = "winkelwagen"
    await t.goto(`${SHOP}/${cc}/cart`, { waitUntil: "load" })
    await meet(t, waar())
    await foto("winkelwagen")
    await t.locator(id("checkout-button")).first().tap()
    stap = "adres"
    await t.waitForURL(/\/checkout/)
    await t.locator(id("shipping-email-input")).waitFor()
    await meet(t, waar())
    const land = (await t.locator(id("shipping-country-select")).inputValue()) || "nl"
    for (const [veld, waarde] of [["email", `test+${cc}@example.com`], ["first-name", "Test"], ["last-name", "Klant"], ["address", "Teststraat 1"], ["postal-code", land === "be" ? "1000" : "1234 AB"], ["city", "Teststad"]]) await t.locator(id(`shipping-${veld}-input`)).fill(waarde)
    await foto("adres")
    await t.locator(id("submit-address-button")).tap()
    stap = "verzending"
    const optie = t.locator(id("delivery-option-radio")).first()
    const verder = t.locator(id("submit-delivery-option-button"))
    await verder.waitFor()
    await meet(t, waar())
    if (await optie.count()) await optie.tap()
    await t.waitForTimeout(1500)
    await foto("verzending")
    await verder.tap()
    stap = "betaalmethodes"
    await t.locator(id("submit-payment-button")).waitFor()
    await t.waitForTimeout(1500)
    if (await t.locator(id("no-payment-methods")).count()) throw new Error("geen betaalmethodes")
    await meet(t, waar())
    await t.locator(id("submit-payment-button")).scrollIntoViewIfNeeded()
    await foto("betalen")
    const lijst = await t.evaluate(() => [...document.querySelectorAll("[role=radio]")].map((e) => e.closest("label,[role=radio]")?.innerText.trim().split("\n")[0]).filter(Boolean))
    stappen.push(`✅ /${cc}: tot en met de betaalmethodes (${lijst.join(", ")})`)
  } catch (e) {
    await foto(`FOUT`).catch(() => {})
    meld("AANKOOP", waar(), e.message.split("\n")[0])
    stappen.push(`❌ /${cc}: vastgelopen bij ${stap}`)
  }
  await t.context().close()
}
await browser.close()

// Bewust afgekapt: de naam op een kaart na drie regels, en in de vaste balk onderaan na één regel.
const kort = (f) => /^TEKST/.test(f.soort) && /^(product|mobile)-title/.test(f.wat)
const groepen = {}
const namenKort = fouten.filter(kort).length
for (const f of fouten) {
  if (kort(f)) continue
  const k = `${f.soort} | ${f.wat}`
  ;(groepen[k] ??= []).push(f.waar)
}
const regels = [`${DEEL}: ${metingen} pagina's gemeten op ${namen.join(", ")}`, ...stappen, `Productnamen bewust afgekapt: ${namenKort}`, ...Object.entries(groepen).sort((a, b) => b[1].length - a[1].length).map(([k, w]) => `${w.length}× ${k} | bv. ${w.slice(0, 3).join(" ; ")}`)]
fs.writeFileSync(`${UIT}/uitslag.txt`, regels.join("\n") + "\n")
console.log(regels.slice(0, 120).join("\n"))
process.exit(Object.keys(groepen).length ? 1 : 0)
