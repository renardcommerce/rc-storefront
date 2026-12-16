#!/usr/bin/env node
// Controleert de redirect van de 8 oude domeinen naar de shop (LIVEGANG I1).
//   node scripts/redirect-check.mjs
// Elke variant (8 hosts × http/https) moet 301 geven met Location https://shop.rcchoice.nl/
// en over https een geldig certificaat hebben (anders faalt fetch).

const DOEL = "https://shop.rcchoice.nl/"
const HOSTS = [
  "rcchoice.nl",
  "www.rcchoice.nl",
  "rcchoice.com",
  "www.rcchoice.com",
  "rc-choice.nl",
  "www.rc-choice.nl",
  "rc-choice.com",
  "www.rc-choice.com",
]

let fout = 0
for (const host of HOSTS) {
  for (const proto of ["http", "https"]) {
    const url = `${proto}://${host}/`
    let regel
    try {
      const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000) })
      const loc = res.headers.get("location")
      const ok = res.status === 301 && loc === DOEL
      if (!ok) fout++
      regel = `${ok ? "✅" : "❌"} ${url} → ${res.status}${loc ? ` ${loc}` : ""}`
    } catch (e) {
      fout++
      regel = `❌ ${url} → ${e.cause?.code ?? e.message}`
    }
    console.log(regel)
  }
}
console.log(fout ? `\n❌ ${fout} van ${HOSTS.length * 2} niet goed` : `\n✅ Alle ${HOSTS.length * 2} varianten 301 naar ${DOEL}`)
process.exit(fout ? 1 : 0)
