import type { HttpTypes } from "@medusajs/types"

// Zoeken in de winkel, over de volledige catalogus die toch al in de cache staat.
// De zoekfunctie van Medusa zoekt op losse stukjes tekst: "netwerkkabel" gaf 2 van de
// 58 netwerkkabels en "cat8 2m" niets, terwijl "2 m" alles gaf. Hier: elk zoekwoord moet
// passen, met synoniemen, lengtes ("2m" = "2 meter" = "200 cm"), EAN en kleine typefouten.

type SearchableProduct = Pick<HttpTypes.StoreProduct, "title"> &
  Partial<Pick<HttpTypes.StoreProduct, "handle" | "description" | "categories" | "variants">>

export type SearchResult<T> = {
  /** Op relevantie, beste eerst. */
  products: T[]
  /** false: niet alle zoekwoorden kwamen samen voor; dit zijn de producten die het dichtst in de buurt komen. */
  exact: boolean
}

/** Woorden die niets onderscheiden in een kabelwinkel. */
const STOP = new Set(
  (
    "kabel kabels snoer snoeren draad naar voor met en of van een de het in op tot to met koop kopen " +
    "bestellen goedkoop goedkope lange lang korte male female rc choice " +
    "cable cables cordon cordons for with the a an and de du des le la les pour avec vers et " +
    "auf fur und oder mit von zu nach ein eine einen der die das den dem kaufen gunstig langes stecker buchse"
  ).split(" ")
)

/** Andere woorden voor hetzelfde. Links zoals de klant typt, rechts het woord in de index. */
const SYNONYMS: Record<string, string> = {
  internet: "netwerk",
  ethernet: "netwerk",
  lan: "netwerk",
  utp: "netwerk",
  patch: "netwerk",
  network: "netwerk",
  reseau: "netwerk",
  dp: "displayport",
  platte: "plat",
  flat: "plat",
  ronde: "rond",
  round: "rond",
  zwarte: "zwart",
  black: "zwart",
  noir: "zwart",
  noire: "zwart",
  witte: "wit",
  white: "wit",
  blanc: "wit",
  blanche: "wit",
  verleng: "verlengkabel",
  verlenging: "verlengkabel",
  verlengstuk: "verlengkabel",
  extension: "verlengkabel",
  rallonge: "verlengkabel",
  printer: "printerkabel",
  imprimante: "printerkabel",
  adapters: "adapter",
  adaptateur: "adapter",
  converter: "adapter",
  verloop: "adapter",
  verloopstuk: "adapter",
  verloopstekker: "adapter",
  omvormer: "adapter",
  koppelstukken: "koppelstuk",
  koppelstukje: "koppelstuk",
  koppeling: "koppelstuk",
  verbinder: "koppelstuk",
  coupler: "koppelstuk",
  coupleur: "koppelstuk",
  netzwerk: "netwerk",
  flach: "plat",
  flache: "plat",
  flaches: "plat",
  rund: "rond",
  runde: "rond",
  rundes: "rond",
  schwarz: "zwart",
  schwarze: "zwart",
  schwarzes: "zwart",
  weiss: "wit",
  weisse: "wit",
  weisses: "wit",
  verlangerung: "verlengkabel",
  verlangerungs: "verlengkabel",
  drucker: "printerkabel",
  konverter: "adapter",
  wandler: "adapter",
  kupplung: "koppelstuk",
  kupplungen: "koppelstuk",
  verteiler: "splitter",
  splitters: "splitter",
  uhd: "4k",
  fullhd: "1080p",
}

const strip = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ß/g, "ss")

/** "2.0" → "2", "1.50" → "1.5" */
const num = (n: number) => String(Math.round(n * 1000) / 1000)

/** Tekst → vergelijkbare woorden, in volgorde. Lengtes worden "len:2". */
export function searchTokens(text: string): string[] {
  const s = strip(text)
    .replace(/<[^>]*>/g, " ")
    .replace(/(\d),(\d)/g, "$1.$2")
    // lengte: 2m, 2 meter, 200 cm
    .replace(/(\d+(?:\.\d+)?)\s*-?\s*(?:meters?|metres?|mtr|m)\b/g, (_, n) => ` len:${num(Number(n))} `)
    .replace(/(\d+(?:\.\d+)?)\s*-?\s*(?:centimeters?|centimetres?|cm)\b/g, (_, n) => ` len:${num(Number(n) / 100)} `)
    // vaste combinaties aan elkaar
    .replace(/\bcat(?:egorie)?[\s.-]*([5-8])\s*(a|e)?\b/g, " cat$1$2 ")
    .replace(/\b(?:usb|type)[\s-]*([abc])\b/g, " usb$1 ")
    .replace(/\busb[\s-]*([23])(?:\.(\d))?\b/g, (_, a, b) => ` usb usb${a}.${b ?? 0} `)
    .replace(/\bdisplay[\s-]*port\b/g, " displayport ")
    .replace(/\brj[\s-]*(\d+)\b/g, " rj$1 ")
    .replace(/\bfull[\s-]*hd\b/g, " 1080p ")
    .replace(/(\d+)\s*(hz|gbps|mbps|k|p)\b/g, " $1$2 ")

  const out: string[] = []
  for (const raw of s.split(/[^a-z0-9.:]+/)) {
    const w = raw.replace(/^[.:]+|[.:]+$/g, "")
    if (!w) continue
    // samenstellingen: "netwerkkabel" → "netwerk", "hdmikabels" → "hdmi"
    const base =
      w === "verlengkabel" || w === "printerkabel" ? w : w.replace(/^(.{2,}?)-?(?:kabels?|snoer|snoeren|cables?)$/, "$1")
    const mapped = SYNONYMS[base] ?? base
    if (STOP.has(mapped)) continue
    out.push(mapped)
  }
  return out
}

/** Bewerkingsafstand, afgekapt: true als a en b hooguit `max` tekens verschillen. */
function within(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    prev = cur
  }
  return prev[b.length] <= max
}

type Doc = { title: string[]; category: Set<string>; codes: string[] }

const index = (p: SearchableProduct): Doc => ({
  title: searchTokens(p.title ?? ""),
  category: new Set((p.categories ?? []).flatMap((c) => searchTokens(c?.name ?? ""))),
  codes: (p.variants ?? []).flatMap((v) => [v?.sku, v?.barcode, v?.ean]).filter((c): c is string => !!c),
})

/** Score van één zoekwoord bij één product; 0 = past niet. */
function wordScore(w: string, d: Doc): number {
  const isLength = w.startsWith("len:")
  if (d.title.includes(w)) return d.category.has(w) ? 13 : 10
  if (isLength) return 0
  if (/^\d{6,}$/.test(w)) return d.codes.some((c) => c.includes(w)) ? 20 : 0
  if (w.length >= 2 && d.title.some((t) => !t.startsWith("len:") && t.startsWith(w))) return 7
  if (d.category.has(w)) return 6
  if (w.length >= 3 && [...d.category].some((t) => t.startsWith(w))) return 4
  return 0
}

/** Lengtes in de omschrijving gaan vaak over andere uitvoeringen ("verkrijgbaar in 1, 2 en 5 meter"). */
const inDescription = (w: string, p: SearchableProduct) =>
  w.length >= 3 && !w.startsWith("len:") && searchTokens(p.description ?? "").includes(w)

/** Woord dat nergens voorkomt: het dichtstbijzijnde woord uit titels en categorieën, of het woord zelf. */
function correct(w: string, vocabulary: Set<string>): string {
  if (w.length < 5 || /\d/.test(w)) return w
  const max = w.length >= 8 ? 2 : 1
  const candidates = [...vocabulary].filter((v) => v.length >= 4 && !/\d/.test(v))
  for (let distance = 1; distance <= max; distance++) {
    const hit = candidates.find((v) => within(w, v, distance))
    if (hit) return hit
  }
  return w
}

export function searchProducts<T extends SearchableProduct>(products: T[], query: string): SearchResult<T> {
  // EAN met spaties of streepjes: "8721 0429 80441"
  const digits = query.replace(/[\s-]/g, "")
  if (/^\d{6,14}$/.test(digits)) {
    const hits = products.filter((p) => index(p).codes.some((c) => c.includes(digits)))
    return { products: hits, exact: true }
  }

  const docs = products.map(index)
  const words = [...new Set(queryWords(query, docs, products))]

  if (!words.length) {
    // Alleen algemene woorden ("kabel", "kabels kopen") tonen alles; losse tekens ("%") niets.
    return { products: /[a-z]{2}/i.test(query) ? [...products] : [], exact: true }
  }

  // De omschrijving telt alleen voor woorden die in geen enkele titel of categorie staan ("monitor"):
  // bijna elke omschrijving noemt ook andere kabels, en dan zou "cat8" ook CAT6-kabels tonen.
  const onlyInDescription = new Set(words.filter((w) => !docs.some((d) => wordScore(w, d) > 0)))

  const scored = products.map((product, i) => {
    const d = docs[i]
    const scores = words.map((w) =>
      onlyInDescription.has(w) ? (inDescription(w, product) ? 1 : 0) : wordScore(w, d)
    )
    const hits = scores.filter(Boolean).length
    let score = scores.reduce((a, b) => a + b, 0)
    // Zelfde volgorde als getypt: "hdmi naar displayport" is iets anders dan "displayport naar hdmi".
    const at = words.map((w) => d.title.findIndex((t) => t === w || t.startsWith(w))).filter((x) => x >= 0)
    if (at.length > 1 && at.every((x, j) => j === 0 || x > at[j - 1])) score += 5
    return { product, i, hits, score }
  })

  const best = Math.max(0, ...scored.map((s) => s.hits))
  const exact = best === words.length
  // Zonder volledige treffer: alleen tonen als minstens de helft van de woorden past.
  if (!best || (!exact && best < words.length / 2)) return { products: [], exact: true }

  return {
    products: scored
      .filter((s) => s.hits === best)
      .sort((a, b) => b.score - a.score || a.i - b.i)
      .map((s) => s.product),
    exact,
  }
}

/** De zoekwoorden, met typefouten hersteld als het woord nergens voorkomt. */
function queryWords(query: string, docs: Doc[], products: SearchableProduct[]): string[] {
  const vocabulary = new Set(docs.flatMap((d) => [...d.title, ...d.category]))
  for (const w of Object.keys(SYNONYMS)) vocabulary.add(w)
  return searchTokens(query).map((w) => {
    if (docs.some((d) => wordScore(w, d) > 0) || products.some((p) => inDescription(w, p))) return w
    const c = correct(w, vocabulary)
    return SYNONYMS[c] ?? c
  })
}
