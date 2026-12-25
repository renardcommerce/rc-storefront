#!/usr/bin/env node
// Meet of de shop bereikbaar blijft tijdens een deploy (alleen GET-verzoeken).
//   node scripts/deploy-watch.mjs                     # 1 minuut meten
//   node scripts/deploy-watch.mjs --sec 600 --wissel  # wachten op de wissel, stopt 20 s erna
// Exitcode 1 = minstens één verzoek gaf een 5xx of geen antwoord.
// Exitcode 2 = alleen fouten van de eigen verbinding (bijvoorbeeld een VPN die opnieuw verbindt): meet opnieuw.
// Een 503 "stopping" op /api/health telt niet mee: zo meldt de oude container zich bewust af (src/lib/util/drain.ts).

const arg = (naam, std) => {
  const i = process.argv.indexOf(`--${naam}`)
  return i < 0 ? std : process.argv[i + 1]
}
const SHOP = arg("shop", "https://rcchoice.nl").replace(/\/+$/, "")
const SEC = Number(arg("sec", 60))
const PER_SEC = Math.min(Number(arg("per-sec", 4)), 10)
const WISSEL = process.argv.includes("--wissel")
const PADEN = ["/api/health", "/nl", "/api/health", "/be"]

const start = Date.now()
const fouten = []
const eigen = []
// Deze codes geeft de eigen computer af: het verzoek is nooit verstuurd.
const EIGEN = ["EACCES", "ENETUNREACH", "ENETDOWN"]
const bezig = new Set()
let n = 0
let afgemeld = 0
let gewisseld = 0
let jongsteStart = Infinity

async function meet(pad) {
  const t = new Date()
  n++
  try {
    const res = await fetch(SHOP + pad, { redirect: "manual", signal: AbortSignal.timeout(15000) })
    const tekst = await res.text()
    const stopt = pad === "/api/health" && res.status === 503 && tekst.includes('"stopping"')
    if (stopt) afgemeld++
    else if (res.status >= 500) fouten.push(`${t.toISOString()} ${pad} ${res.status}`)
    if (pad === "/api/health" && res.ok) {
      // Starttijd van de container die antwoordt; een duidelijk latere starttijd = de nieuwe container.
      const gestart = Date.now() - JSON.parse(tekst).uptime * 1000
      if (jongsteStart !== Infinity && gestart > jongsteStart + 5000 && !gewisseld) {
        gewisseld = Date.now()
        console.log(`${t.toISOString()} nieuwe container antwoordt`)
      }
      if (jongsteStart === Infinity || gestart > jongsteStart + 5000) jongsteStart = gestart
    }
  } catch (e) {
    const code = e.cause?.code ?? e.name
    ;(EIGEN.includes(code) ? eigen : fouten).push(`${t.toISOString()} ${pad} ${code}`)
  }
}

while (Date.now() - start < SEC * 1000) {
  if (WISSEL && gewisseld && Date.now() - gewisseld > 20000) break
  const p = meet(PADEN[n % PADEN.length])
  bezig.add(p)
  p.finally(() => bezig.delete(p))
  await new Promise((r) => setTimeout(r, 1000 / PER_SEC))
}
await Promise.all(bezig)

for (const f of fouten) console.log(`❌ ${f}`)
if (afgemeld) console.log(`ℹ️ ${afgemeld} × health "stopping" van de oude container (hoort zo)`)
if (WISSEL && !gewisseld) console.log("⚠️ Geen wissel van container gezien in deze tijd")
if (eigen.length) console.log(`⚠️ ${eigen.length} × eigen verbinding weg (${eigen[0]} t/m ${eigen[eigen.length - 1]}): in die tijd is niets gemeten`)
console.log(`${fouten.length ? "❌" : "✅"} ${n} verzoeken in ${Math.round((Date.now() - start) / 1000)} s, ${fouten.length} fout`)
process.exit(fouten.length ? 1 : eigen.length ? 2 : 0)
