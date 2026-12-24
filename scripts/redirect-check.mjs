#!/usr/bin/env node
// Controleert de domeinen na de verhuizing naar https://rcchoice.nl (LIVEGANG J).
//   node scripts/redirect-check.mjs
// - 8 hosts × http/https: 301 naar https://rcchoice.nl met hetzelfde pad en dezelfde query.
// - http://rcchoice.nl: doorgestuurd naar https://rcchoice.nl/ (de proxy van Coolify).
// - https://rcchoice.nl/: 200 (de shop zelf).
// Over https faalt fetch bij een ongeldig certificaat; dat telt als fout.

const DOEL = "https://rcchoice.nl"
const HOSTS = [
  "www.rcchoice.nl",
  "shop.rcchoice.nl",
  "rcchoice.com",
  "www.rcchoice.com",
  "rc-choice.nl",
  "www.rc-choice.nl",
  "rc-choice.com",
  "www.rc-choice.com",
]
// Pad + query moeten mee (oude links in mails, ook de resetlink met token).
const PADEN = ["/", "/nl/products/voorbeeld?x=1&y=2"]

let fout = 0
let n = 0
async function check(url, verwacht) {
  n++
  let regel
  try {
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000) })
    const loc = res.headers.get("location")
    const ok = verwacht(res.status, loc)
    if (!ok) fout++
    regel = `${ok ? "✅" : "❌"} ${url} → ${res.status}${loc ? ` ${loc}` : ""}`
  } catch (e) {
    fout++
    regel = `❌ ${url} → ${e.cause?.code ?? e.message}`
  }
  console.log(regel)
}

// Per host na elkaar, de 8 hosts naast elkaar: zelfde controles, veel sneller.
await Promise.all(HOSTS.map(async (host) => {
  for (const proto of ["http", "https"]) {
    for (const pad of PADEN) {
      await check(`${proto}://${host}${pad}`, (s, loc) => s === 301 && loc === `${DOEL}${pad}`)
    }
  }
}))
await check("http://rcchoice.nl/", (s, loc) => [301, 302, 307, 308].includes(s) && loc === `${DOEL}/`)
await check(`${DOEL}/`, (s, loc) => s === 200 || (s === 307 && /^\/(nl|be)\/?$|^https:\/\/rcchoice\.nl\/(nl|be)\/?$/.test(loc ?? "")))

console.log(fout ? `\n❌ ${fout} van ${n} niet goed` : `\n✅ Alle ${n} controles goed (8 hosts × http/https × ${PADEN.length} paden, plus rcchoice.nl zelf)`)
process.exit(fout ? 1 : 0)
