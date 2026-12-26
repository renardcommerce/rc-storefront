import { COMPANY } from "../content/pages"
import type { Lang } from "../i18n/markets"
import { ORGANIZATION_ID } from "./organization-jsonld"

/** Datum (Nederlandse tijd) waarop een gids is gepubliceerd. Nieuwe gids: hier een regel erbij (guide-jsonld.test.ts bewaakt dat). */
export const GUIDE_PUBLISHED: Record<string, string> = {
  "welke-netwerkkabel-heb-ik-nodig": "2026-12-21",
  "verschil-cat6-cat7-cat8": "2026-12-21",
  "netwerkkabel-verlengen": "2026-12-21",
  "platte-of-ronde-netwerkkabel": "2026-12-21",
  "displayport-naar-hdmi-kabel-of-adapter": "2026-12-21",
  "4k-30hz-of-60hz-displayport-naar-hdmi": "2026-12-21",
  "mini-displayport-naar-hdmi-waar-op-letten": "2026-12-21",
  "displayport-naar-vga-oude-monitor-of-beamer": "2026-12-21",
  "wifi-of-kabel": "2026-12-21",
  "laptop-aansluiten-op-tv-of-monitor": "2026-12-24",
  "displayport-naar-hdmi-geen-beeld": "2026-12-24",
  "maximale-lengte-netwerkkabel": "2026-12-24",
  "netwerkkabel-splitsen": "2026-12-25",
  "cat6-snelheid": "2026-12-25",
  "netwerkkabel-wegwerken": "2026-12-25",
  "displayport-naar-hdmi-geen-geluid": "2026-12-25",
  "netwerkbekabeling-in-huis": "2026-12-26",
  "internetkabel-werkt-niet": "2026-12-26",
  "displayport-of-hdmi": "2026-12-26",
}

/** schema.org Article voor een koopgids. Schrijver is het bedrijf zelf; we verzinnen geen persoon. */
export function guideJsonLd(slug: string, guide: { title: string; description: string }, opts: { url: string; lang: Lang }) {
  const org = { "@type": "Organization", "@id": ORGANIZATION_ID, name: COMPANY.legalName, url: `${COMPANY.website}/` }
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    inLanguage: opts.lang,
    mainEntityOfPage: opts.url,
    ...(GUIDE_PUBLISHED[slug] ? { datePublished: GUIDE_PUBLISHED[slug] } : {}),
    author: org,
    publisher: org,
  }
}
