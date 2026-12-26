import type { Lang } from "../i18n/markets"

// Paginatitel van een product (tabblad en zoekresultaat). De productnaam zelf blijft gelijk: op de
// pagina, in de feed en in de structured data. Google toont ongeveer 60 tekens; onze namen hebben er
// tot 92. Vooraan staat wat het product is, daarna waarin het verschilt van de andere: vorm, lengte, kleur.
const BRAND = " | RC Choice"
const MAX = 60

/** internetkabel-cat8-…-tot-40gbps-rj45-platte-utp-kabel-zwart-0-5-meter */
const NETWERK = /^internetkabel-(cat\d)-ethernet-netwerk-tot-(\d+)([mg])bps-rj45-(platte|ronde)-utp-kabel-(zwart|wit)-(\d+(?:-\d+)?)-meter$/

const WOORD: Record<Lang, { plat: string; rond: string; zwart: string; wit: string }> = {
  nl: { plat: "plat", rond: "rond", zwart: "zwart", wit: "wit" },
  fr: { plat: "plat", rond: "rond", zwart: "noir", wit: "blanc" },
  en: { plat: "flat", rond: "round", zwart: "black", wit: "white" },
  de: { plat: "flach", rond: "rund", zwart: "schwarz", wit: "weiß" },
}

function networkTitle(handle: string, lang: Lang): string | null {
  const m = handle.match(NETWERK)
  if (!m) return null
  const w = WOORD[lang]
  const cat = m[1].toUpperCase()
  const snelheid = `${m[2]} ${m[3].toUpperCase()}bps`
  const vorm = m[4] === "platte" ? w.plat : w.rond
  const kleur = m[5] === "zwart" ? w.zwart : w.wit
  const n = Number(m[6].replace("-", "."))
  const lengte = String(n).replace(".", lang === "en" ? "." : ",")
  if (lang === "fr") return `Câble réseau ${cat} ${vorm} ${lengte} m ${kleur} - ${snelheid} max.`
  if (lang === "en") return `${cat} network cable ${lengte} m ${vorm} ${kleur} - up to ${snelheid}`
  if (lang === "de") return `${cat} Netzwerkkabel ${lengte} m ${vorm} ${kleur} - bis ${snelheid}`
  return `Internetkabel ${cat} ${vorm} ${lengte} meter ${kleur} - tot ${snelheid}`
}

/** "DP Male naar HDMI Male": staat al in "DisplayPort naar HDMI Kabel". Niet bij verlengkabels: daar is het juist het verschil. */
const STEKKERS = /\b(?:male|female|mâle|femelle)\b|-(?:Stecker|Buchse)\b/i
const VERLENG = /verlengkabel|rallonge|extension|verlängerung/i
const NYLON = /^(?:sterk en flexibel nylon(?: kabel)?|nylon solide et flexible|strong, flexible nylon|robustes, flexibles nylon)$/i

/** Koppelstuk: twee keer dezelfde stekker hoeft er maar één keer te staan. */
const ZELFDE = /^(\S+) (?:naar|vers|to|auf) \1$/
const VULWOORD = /^verlengstuk$/i

export function productPageTitle(product: { title?: string | null; handle?: string | null }, lang: Lang): string {
  const naam = product.title ?? ""
  const delen = naam.split(" - ")
  const kort =
    networkTitle(product.handle ?? "", lang) ??
    delen
      .filter((d, i) => i === 0 || VERLENG.test(delen[0]) || !(STEKKERS.test(d) || VULWOORD.test(d)))
      .map((d) => (NYLON.test(d) ? "Nylon" : d.replace(ZELFDE, "$1")))
      .join(" - ")
  // De merknaam staat in Google al boven de titel; hij mag weg als hij niet past.
  return kort.length + BRAND.length <= MAX ? kort + BRAND : kort
}
