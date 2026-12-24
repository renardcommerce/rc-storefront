import { Metadata } from "next"

import { DEFAULT_MARKET, MARKETS, marketFor } from "@lib/i18n/markets"
import { getBaseURL } from "@lib/util/env"

/**
 * SEO-basis (title/meta per pagina, canonicals, BreadcrumbList, uitgebreide sitemap).
 * Standaard UIT. Aan met NEXT_PUBLIC_SEO_ENABLED=true (los testen, site blijft
 * noindex), en automatisch aan zodra NEXT_PUBLIC_SITE_INDEXABLE=true: livegang = één vlag.
 * De omgekeerde kant geldt niet: SEO aan zet indexering NIET aan.
 */
export function seoFlags(env: Record<string, string | undefined> = process.env) {
  const indexable = env.NEXT_PUBLIC_SITE_INDEXABLE === "true"
  return { indexable, seo: indexable || env.NEXT_PUBLIC_SEO_ENABLED === "true" }
}

// Letterlijk process.env.NEXT_PUBLIC_… lezen: alleen zo bakt Next de waarde in (ook client-side).
const FLAGS = seoFlags({
  NEXT_PUBLIC_SITE_INDEXABLE: process.env.NEXT_PUBLIC_SITE_INDEXABLE,
  NEXT_PUBLIC_SEO_ENABLED: process.env.NEXT_PUBLIC_SEO_ENABLED,
})

/** Indexering aan (robots.txt Allow, geen X-Robots-Tag, gevulde sitemap). */
export const SITE_INDEXABLE = FLAGS.indexable
export const SEO_ENABLED = FLAGS.seo

const BRAND = "RC Choice"

/** Metadata-extra's alleen toepassen als de vlag aan staat; anders blijft `current` ongewijzigd. */
export function withSeo(current: Metadata, extra: () => Metadata): Metadata {
  return SEO_ENABLED ? withLanguageAlternates({ ...current, ...extra() }) : current
}

/** Live adressen van de shop met hun hreflang (uit lib/i18n/markets.ts; concepttalen staan er niet in). Zelfde taal, ander land: zonder hreflang ziet Google /nl en /be als dubbele content. */
export const SHOP_LOCALES: Record<string, string> = Object.fromEntries(
  MARKETS.filter((m) => m.status === "live").map((m) => [m.code, m.hreflang])
)
export const DEFAULT_COUNTRY = DEFAULT_MARKET.code

/** Is dit eerste padsegment een echt shopland (/nl, /be)? Al het andere hoort een 404 te geven. */
export function isShopCountry(segment: string): boolean {
  return marketFor(segment) !== null
}

/** hreflang-varianten voor een pad dat met /{land} begint; null als het pad geen shopland heeft. */
export function languageAlternates(path: string): Record<string, string> | null {
  const m = path.match(/^\/([a-z]{2})(\/.*)?$/)
  if (!m || !SHOP_LOCALES[m[1]]) return null
  const rest = m[2] ?? ""
  const out: Record<string, string> = {}
  for (const [cc, lang] of Object.entries(SHOP_LOCALES)) out[lang] = `/${cc}${rest}`
  out["x-default"] = `/${DEFAULT_COUNTRY}${rest}`
  return out
}

/** Voegt alternates.languages toe op basis van de canonical (als die er is en geen languages heeft). */
export function withLanguageAlternates(meta: Metadata): Metadata {
  const canonical = meta.alternates?.canonical
  if (typeof canonical !== "string" || meta.alternates?.languages) return meta
  const languages = languageAlternates(canonical)
  return languages ? { ...meta, alternates: { ...meta.alternates, languages } } : meta
}

/** Titel met merknaam en (vanaf pagina 2) paginanummer. */
export function seoTitle(title: string, page = 1): string {
  const suffix = page > 1 ? ` – pagina ${page}` : ""
  return `${title}${suffix} | ${BRAND}`
}

/** Canoniek pad: alleen ?page= (vanaf pagina 2); sortering en zoekterm horen er niet in. */
export function canonicalPath(pathname: string, page = 1): string {
  return page > 1 ? `${pathname}?page=${page}` : pathname
}

/** Tekst voor meta description: HTML eruit, spaties samenvoegen, max. 155 tekens. */
export function metaText(raw: string | null | undefined, fallback: string): string {
  const text = (raw || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, " ")
    .trim()
  const value = text || fallback
  return value.length > 155 ? `${value.slice(0, 152).trimEnd()}...` : value
}

export type Crumb = { name: string; path: string }

/** schema.org BreadcrumbList; `path` is relatief aan de basis-URL (bv. "/nl/store"). */
export function breadcrumbJsonLd(crumbs: Crumb[], baseUrl = getBaseURL()) {
  const base = baseUrl.replace(/\/$/, "")
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${base}${c.path}`,
    })),
  }
}

/** ?page= voor titel/canonical: positief geheel getal, anders pagina 1. */
export function seoPage(raw: string | string[] | undefined): number {
  if (typeof raw !== "string" || !/^[0-9]+$/.test(raw)) return 1
  const n = Number(raw)
  return Number.isSafeInteger(n) && n > 1 ? n : 1
}

/** Sitemap-regel met absolute hreflang-URL's (alleen voor URL's onder `base`). */
export function withSitemapAlternates<T extends { url: string }>(
  entry: T,
  base: string
): T & { alternates?: { languages: Record<string, string> } } {
  if (!entry.url.startsWith(base)) return entry
  const langs = languageAlternates(entry.url.slice(base.length))
  if (!langs) return entry
  const languages = Object.fromEntries(
    Object.entries(langs).map(([k, v]) => [k, `${base}${v}`])
  )
  return { ...entry, alternates: { languages } }
}
