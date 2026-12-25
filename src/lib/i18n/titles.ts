import { AANVULLING } from "../content/vertalingen"
import type { Lang } from "./markets"

// Productnamen zonder eigen vertaling. De Nederlandse titels volgen vaste patronen: delen met " - "
// ertussen. Elk deel wordt apart vertaald: eerst "delen" uit content/vertalingen, dan de regels hieronder.
// Is een deel onbekend, dan blijft de hele titel Nederlands, zodat er nooit een half vertaalde naam staat
// (zie titles.test.ts). scripts/vertaal-check.mjs meldt zo'n deel.
type Vertaald = Exclude<Lang, "nl">

const KLEUR: Record<string, Record<Vertaald, string>> = {
  zwart: { fr: "Noir", en: "Black", de: "Schwarz" },
  wit: { fr: "Blanc", en: "White", de: "Weiß" },
}
const GESLACHT: Record<string, Record<Vertaald, string>> = {
  male: { fr: "mâle", en: "male", de: "Stecker" },
  female: { fr: "femelle", en: "female", de: "Buchse" },
}
/** Deel dat in elke taal hetzelfde is: "4K 60Hz", "Full HD 60Hz", "USB 2.0", "Aluminium". */
const ZELFDE = /^(?:\d+K \d+ ?Hz|Full HD \d+Hz|USB \d\.\d|Aluminium)$/i
/** Aansluiting: "Mini DisplayPort", "USB C", "USB 3.0". */
const POORT = "(?:Mini |Micro )?(?:DisplayPort|HDMI)|VGA|Ethernet|USB[ -][ABC]|USB \\d\\.\\d"
const poort = (s: string) => s.replace(/USB ([ABC])\b/g, "USB-$1")

const meter = (n: string, lang: Vertaald) => {
  const getal = Number(n.replace(",", "."))
  if (lang === "de") return `${n.replace(".", ",")} Meter`
  // Frans: meervoud pas vanaf 2. Engels: alleen 1 is enkelvoud.
  return lang === "fr"
    ? `${n.replace(".", ",")} ${getal < 2 ? "mètre" : "mètres"}`
    : `${n.replace(",", ".")} ${getal === 1 ? "metre" : "metres"}`
}

type Regel = [RegExp, (m: string[], lang: Vertaald) => string]
const maak = (fr: string, en: string, de: string): Regel[1] => (m, lang) =>
  ({ fr, en, de })[lang].replace(/\$(\d)/g, (_, i) => poort(m[Number(i)]))
/** Duits koppelt samenstellingen met streepjes: "Mini-DisplayPort-auf-HDMI-Kabel". */
const koppel = (fr: string, en: string, soort: string): Regel[1] => (m, lang) =>
  lang === "de" ? `${poort(m[1])}-auf-${poort(m[2])}-${soort}`.replace(/ /g, "-") : maak(fr, en, "")(m, lang)

const REGELS: Regel[] = [
  [ZELFDE, (m) => m[0].replace(/(\d) Hz/, "$1Hz")],
  [/^([\d.,]+) meter$/i, (m, lang) => meter(m[1], lang)],
  [/^(zwart|wit)$/i, (m, lang) => KLEUR[m[1].toLowerCase()][lang]],
  [/^sterk en flexibel nylon( kabel)?$/i, maak("Nylon solide et flexible", "Strong, flexible nylon", "Robustes, flexibles Nylon")],
  [/^compact$/i, maak("Compact", "Compact", "Kompakt")],
  [/^USB voeding$/i, maak("Alimentation USB", "USB powered", "USB-Stromversorgung")],
  [/^actieve adapter$/i, maak("Adaptateur actif", "Active adapter", "Aktiver Adapter")],
  [/^actieve kabel$/i, maak("Câble actif", "Active cable", "Aktives Kabel")],
  [/^actieve nylon kabel$/i, maak("Câble actif en nylon", "Active nylon cable", "Aktives Nylonkabel")],
  [/^(\d+) ?([GM]bps)$/i, maak("$1 $2", "$1 $2", "$1 $2")],
  [/^gigabit LAN (\d+) ?Mbps$/i, maak("LAN Gigabit $1 Mbps", "Gigabit LAN $1 Mbps", "Gigabit-LAN $1 Mbps")],
  [/^(CAT\d) ethernet netwerk tot (\d+)([GM]bps)$/i, maak("$1, Ethernet jusqu'à $2 $3", "$1, Ethernet up to $2 $3", "$1, Ethernet bis $2 $3")],
  [/^RJ45 (platte|ronde) UTP kabel$/i, (m, lang) => {
    const plat = m[1].toLowerCase() === "platte"
    if (lang === "de") return `${plat ? "Flaches" : "Rundes"} RJ45-UTP-Kabel`
    return lang === "fr" ? `Câble UTP ${plat ? "plat" : "rond"} RJ45` : `${plat ? "Flat" : "Round"} RJ45 UTP cable`
  }],
  [/^(\d) naar (\d)$/, maak("$1 vers $2", "$1 to $2", "$1 auf $2")],
  [/^RJ45 naar RJ45$/i, maak("RJ45 vers RJ45", "RJ45 to RJ45", "RJ45 auf RJ45")],
  [/^verlengstuk$/i, maak("Prolongateur", "Extender", "Verlängerung")],
  [/^(\d+) stuks$/i, maak("$1 pièces", "$1 pieces", "$1 Stück")],
  [/^internet ?kabel koppelstuk$/i, maak("Coupleur pour câble réseau", "Network cable coupler", "Kupplung für Netzwerkkabel")],
  [/^USB (\d\.\d) verlengkabel$/i, maak("Rallonge USB $1", "USB $1 extension cable", "USB-$1-Verlängerungskabel")],
  [/^USB[ -]C en USB[ -]A naar USB[ -]B printerkabel$/i, maak("Câble d'imprimante USB-C et USB-A vers USB-B", "USB-C and USB-A to USB-B printer cable", "USB-C- und USB-A-auf-USB-B-Druckerkabel")],
  // "DP Male naar HDMI Female"
  [/^((?:Mini )?DP|HDMI|VGA|USB-C|USB) (male|female) naar ((?:Mini )?DP|HDMI|VGA|USB-C|USB) (male|female)$/i, (m, lang) =>
    lang === "de" ? `${m[1].replace(" ", "-")}-${GESLACHT[m[2].toLowerCase()].de} auf ${m[3].replace(" ", "-")}-${GESLACHT[m[4].toLowerCase()].de}` :
    `${m[1]} ${GESLACHT[m[2].toLowerCase()][lang]} ${lang === "fr" ? "vers" : "to"} ${m[3]} ${GESLACHT[m[4].toLowerCase()][lang]}`],
  [new RegExp(`^(${POORT}) naar (${POORT}) adapter kabel$`, "i"), koppel("Câble adaptateur $1 vers $2", "$1 to $2 adapter cable", "Adapterkabel")],
  [new RegExp(`^(${POORT}) naar (${POORT}) adapter$`, "i"), koppel("Adaptateur $1 vers $2", "$1 to $2 adapter", "Adapter")],
  [new RegExp(`^(${POORT}) naar (${POORT}) kabel$`, "i"), koppel("Câble $1 vers $2", "$1 to $2 cable", "Kabel")],
]

function vertaalDeel(deel: string, lang: Vertaald): string | null {
  const eigen = AANVULLING[lang]?.delen[deel.toLowerCase()]
  if (eigen) return eigen
  const regel = REGELS.find(([re]) => re.test(deel))
  return regel ? regel[1]([...deel.match(regel[0])!], lang) : null
}

const isInternetkabel = (deel: string) => /^internetkabel$/i.test(deel)

/** Delen van een titel waar nog geen vertaling voor is. */
export const onbekendeDelen = (title: string, lang: Lang): string[] =>
  lang === "nl" ? [] : title.trim().split(" - ").filter((d) => !isInternetkabel(d) && !vertaalDeel(d, lang))

/** De delen van een Nederlandse producttitel in een andere taal, of null als een deel onbekend is. */
export function titleParts(title: string, lang: Lang): string[] | null {
  if (lang === "nl") return null
  // "Internetkabel - CAT8 Ethernet Netwerk tot 40Gbps" → "Câble réseau CAT8 - Ethernet jusqu'à 40 Gbps"
  const delen = title.trim().split(" - ")
  const out: string[] = []
  for (const deel of delen) {
    if (isInternetkabel(deel)) continue
    const vertaald = vertaalDeel(deel, lang)
    if (!vertaald) return null
    out.push(vertaald)
  }
  if (isInternetkabel(delen[0]) && out[0]?.includes(", ")) {
    const [cat, snelheid] = out[0].split(", ")
    out.splice(0, 1, { fr: `Câble réseau ${cat}`, en: `${cat} network cable`, de: `${cat} Netzwerkkabel` }[lang], snelheid)
  }
  return out.length ? out : null
}

export const translateTitle = (title: string, lang: Lang): string | null => titleParts(title, lang)?.join(" - ") ?? null
