// Eén bron voor de adressen van de shop: het eerste deel van het pad (/nl, /be, /fr, /en, /de).
// Een "markt" = adres + taal + land. Het land bepaalt regio, btw en verzendland; de taal de teksten.
//
// Stand van een markt:
// - "live":    bereikbaar, in de sitemap en in hreflang.
// - "concept": bestaat alleen als NEXT_PUBLIC_LANG_PREVIEW het adres noemt (bv. "fr,en").
//              Dan bereikbaar en zichtbaar in de taalschakelaar, maar noindex en niet in sitemap of hreflang.
// Een taal live zetten = stand op "live", na akkoord van R. Zie docs/i18n.md.
export type Lang = "nl" | "fr" | "en" | "de"

export type Market = {
  /** Eerste deel van het pad. */
  code: string
  lang: Lang
  /** Land in Medusa (iso_2): regio, btw en verzendland. */
  country: "nl" | "be"
  hreflang: string
  status: "live" | "concept"
}

export const MARKETS: Market[] = [
  { code: "nl", lang: "nl", country: "nl", hreflang: "nl-NL", status: "live" },
  { code: "be", lang: "nl", country: "be", hreflang: "nl-BE", status: "live" },
  { code: "fr", lang: "fr", country: "be", hreflang: "fr-BE", status: "live" },
  { code: "en", lang: "en", country: "nl", hreflang: "en", status: "live" },
  // Duits: concept, besluit R 26-12-2026. Alleen live na een letterlijk "ja, Duits live" van R.
  // Voor Duitstalig België: we leveren niet in Duitsland. Komt dat er wel, dan land "de" en hreflang "de".
  { code: "de", lang: "de", country: "be", hreflang: "de-BE", status: "concept" },
]

export const DEFAULT_MARKET = MARKETS[0]

export const LANG_NAMES: Record<Lang, string> = { nl: "Nederlands", fr: "Français", en: "English", de: "Deutsch" }

/** Adressen uit NEXT_PUBLIC_LANG_PREVIEW ("fr,en"). */
export function previewCodes(raw: string | undefined): string[] {
  return (raw ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean)
}

/** Adres van een taal die (nog) niet live staat, zoals /de. De middleware stuurt zo'n adres door naar een taal die er wel is. */
export const isConceptCode = (code: string | undefined, active = ACTIVE): boolean =>
  MARKETS.some((m) => m.code === code) && !active.some((m) => m.code === code)

export function activeMarkets(preview: string[], all: Market[] = MARKETS): Market[] {
  return all.filter((m) => m.status === "live" || preview.includes(m.code))
}

// Letterlijk process.env.NEXT_PUBLIC_… lezen: alleen zo bakt Next de waarde in (ook client-side).
const ACTIVE = activeMarkets(previewCodes(process.env.NEXT_PUBLIC_LANG_PREVIEW))

/** Markt bij een padsegment, of null als die niet (of nog niet) bestaat. */
/** Interne kop van de middleware naar de pagina: het adres (nl, be, fr, en) uit de URL. */
export const MARKET_HEADER = "x-rc-market"

export function marketFor(code: string | null | undefined, active = ACTIVE): Market | null {
  return active.find((m) => m.code === code) ?? null
}

/** Land in Medusa bij een padsegment. Onbekend: de code zelf (dan volgt gewoon "geen regio"). */
export function countryOf(code: string, active = ACTIVE): string {
  return marketFor(code, active)?.country ?? code
}

export function langOf(code: string | null | undefined, active = ACTIVE): Lang {
  return marketFor(code, active)?.lang ?? DEFAULT_MARKET.lang
}

/**
 * Adres waar een klant verdergaat als het verzendland bekend is (checkout, bestelling).
 * Nederlands: het land zelf (/nl of /be). Een andere taal blijft in die taal, ook bij verzending naar het andere land.
 */
export function marketForCountry(current: unknown, country: string, active = ACTIVE): string {
  const here = typeof current === "string" ? marketFor(current, active) : null
  if (!here || here.lang === DEFAULT_MARKET.lang) return country
  return active.find((m) => m.lang === here.lang && m.country === country)?.code ?? here.code
}

/** Talen die live staan, voor structured data. Eén taal: gewoon de code. */
export function liveLangs(all: Market[] = MARKETS): Lang | Lang[] {
  const langs = [...new Set(activeMarkets([], all).map((m) => m.lang))]
  return langs.length === 1 ? langs[0] : langs
}

/** Notatie van datums (Intl). Engels: dag eerst, zoals in Nederland en België. */
export const DATE_LOCALES: Record<Lang, string> = { nl: "nl-NL", fr: "fr-BE", en: "en-GB", de: "de-BE" }

/** Keuzes voor de taalschakelaar vanaf een adres: één per taal, bij voorkeur hetzelfde land. */
export function languageChoices(code: string, active = ACTIVE): Market[] {
  const here = marketFor(code, active) ?? DEFAULT_MARKET
  const langs = [...new Set(active.map((m) => m.lang))]
  return langs.map((lang) => {
    if (lang === here.lang) return here
    const options = active.filter((m) => m.lang === lang)
    return options.find((m) => m.country === here.country) ?? options[0]
  })
}

/**
 * Markt voor een bezoeker die zonder taal binnenkomt (rcchoice.nl), uit de taalinstelling van het toestel.
 * - De hoogste taal die we hebben wint; "nl-BE" gaat naar /be.
 * - Staat Engels bovenaan maar Nederlands ook in de lijst, dan Nederlands: veel Nederlanders hebben een Engelstalig toestel.
 * - Een andere taal (Pools, Spaans): Engels. Geen of een onbruikbare instelling (zoekmachines): het standaardadres.
 */
export function marketForLanguages(header: string | null | undefined, active = ACTIVE): Market {
  const wens = (header ?? "")
    .slice(0, 500)
    .split(",")
    .map((deel, i) => {
      const [tag, ...opties] = deel.trim().toLowerCase().split(";")
      const q = opties.map((o) => /^\s*q=([\d.]+)\s*$/.exec(o)?.[1]).find(Boolean)
      return { tag, q: q === undefined ? 1 : Number(q), i }
    })
    .filter((w) => /^[a-z]{2,3}(-[a-z0-9]+)*$/.test(w.tag) && w.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i)
  if (!wens.length) return DEFAULT_MARKET

  const taal = (tag: string) => tag.split("-")[0]
  const bekend = wens.filter((w) => active.some((m) => m.lang === taal(w.tag)))
  const nl = bekend.find((w) => taal(w.tag) === "nl")
  const keus = bekend[0] && taal(bekend[0].tag) === "en" && nl ? nl : bekend[0]
  if (!keus) return active.find((m) => m.lang === "en") ?? DEFAULT_MARKET

  const opTaal = active.filter((m) => m.lang === taal(keus.tag))
  return opTaal.find((m) => keus.tag.endsWith(`-${m.country}`)) ?? opTaal[0]
}

/** Onthoudt de taal die een bezoeker zelf koos (marktcode). Staat in het privacybeleid; alleen gezet na een klik in de taalkiezer. */
export const CHOICE_COOKIE = "_medusa_locale"
export const CHOICE_MAX_AGE = 60 * 60 * 24 * 365

/** Markt voor een adres zonder taal: eerst de eigen keuze, anders de taal van het toestel. */
export const marketForVisitor = (choice: string | undefined, acceptLanguage: string | null | undefined, active = ACTIVE): Market =>
  marketFor(choice, active) ?? marketForLanguages(acceptLanguage, active)

/** Zelfde pagina in een andere markt: /be/store?page=2 → /fr/store?page=2. */
export function switchMarketPath(pathname: string, from: string, to: string): string {
  const parts = pathname.split("/")
  if (parts[1] === from) parts[1] = to
  else return `/${to}`
  return parts.join("/")
}
