// Meldt welke producten en categorieën nog geen goede vertaling hebben. Alleen lezen.
//   npx tsx scripts/vertaal-check.mjs                 alle live talen
//   npx tsx scripts/vertaal-check.mjs --talen fr,de   zelf kiezen (ook een concepttaal)
//   npx tsx scripts/vertaal-check.mjs --md uit.md     ook als tekst voor een GitHub-issue
//   npx tsx scripts/vertaal-check.mjs --bestand x.json  proef met een eigen lijstje
// Exit 0: niets mist. Exit 1: er is werk (zie docs/vertalingen.md). Exit 2: controle zelf mislukt.
import { writeFileSync } from "node:fs"
import { missingKeys } from "../src/lib/i18n/index"
import { ontbrekend, zonderProducttekst } from "../src/lib/i18n/coverage"
import { MARKETS } from "../src/lib/i18n/markets"
import { catalogus } from "./catalogus.mjs"

const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : undefined }
const talen = arg("talen")?.split(",") ?? [...new Set(MARKETS.filter((m) => m.status === "live" && m.lang !== "nl").map((m) => m.lang))]

try {
  const { producten, categorieen } = await catalogus(arg("bestand"))
  console.log(`${producten.length} producten (${producten.filter((p) => p.bestelbaar).length} te koop), ${categorieen.length} categorieën`)
  const md = []
  let totaal = 0
  for (const lang of talen) {
    const punten = ontbrekend(producten, categorieen, lang)
    const schermteksten = missingKeys(lang)
    const teksten = zonderProducttekst(lang)
    const n = punten.length + schermteksten.length + teksten.length
    totaal += n
    console.log(`${n ? "❌" : "✅"} ${lang}: ${n ? `${n} punten` : "alles vertaald"}`)
    if (!n) continue
    const regels = [
      ...["ontbreekt", "verouderd", "kort"].flatMap((stand) =>
        punten.filter((p) => p.stand === stand).map((p) => `${stand}: ${p.soort} van \`${p.handle}\`: "${p.nl}"${p.delen?.length ? ` (onbekend: ${p.delen.map((d) => `"${d}"`).join(", ")})` : ""}`)),
      ...teksten.map((h) => `ontbreekt: eigen producttekst van \`${h}\``),
      ...schermteksten.map((k) => `ontbreekt: schermtekst \`${k}\``),
    ]
    regels.forEach((r) => console.log(`   ${r}`))
    md.push(`**${lang.toUpperCase()}: ${n}**`, "", ...regels.slice(0, 60).map((r) => `- ${r}`), ...(regels.length > 60 ? [`- en nog ${regels.length - 60}`] : []), "")
  }
  if (arg("md")) writeFileSync(arg("md"), md.join("\n"))
  process.exitCode = totaal ? 1 : 0
} catch (e) {
  console.error(`❌ controle mislukt: ${e.message}`)
  process.exitCode = 2
}
