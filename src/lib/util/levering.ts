import type { Lang } from "@lib/i18n/markets"

/**
 * Levertijd: de enige plek om hem te wijzigen.
 * Leest mee: de site (verzendpagina, FAQ, algemene voorwaarden art. 7, productpagina) en de Google-feed
 * (g:min_handling_time / g:max_handling_time). Merchant Center (verzendbeleid) moet dezelfde
 * verwerkings- en transporttijd hebben: zie docs/LIVEGANG.md sectie K.
 */
export type Levering = {
  /** Werkdagen tussen bestelling en overdracht aan de vervoerder (E-Freight -> DHL). */
  verwerking: { min: number; max: number }
  /** Werkdagen onderweg bij de vervoerder (DHL, NL en BE). */
  transport: { min: number; max: number }
  /**
   * Besteltijd (lokale tijd, "HH:MM") tot wanneer een order dezelfde werkdag verzonden wordt.
   * null = geen afgesproken cut-off. Pas zetten als E-Freight hem bevestigt; dan ook in Merchant Center
   * (verzendbeleid -> Order cutoff time) invullen.
   */
  cutoff: string | null
}

export const LEVERING: Levering = {
  verwerking: { min: 1, max: 1 },
  transport: { min: 1, max: 3 },
  cutoff: null,
}

/** Totale levertijd in werkdagen (verwerking + transport). */
export function levertijdDagen(l: Levering = LEVERING): { min: number; max: number } {
  return { min: l.verwerking.min + l.transport.min, max: l.verwerking.max + l.transport.max }
}

/** Tekst voor de site, bijvoorbeeld "2 tot 4 werkdagen" of "1 werkdag". */
export function levertijdTekst(l: Levering = LEVERING, lang: Lang = "nl"): string {
  const { min, max } = levertijdDagen(l)
  if (lang === "fr") return min === max ? `${min} ${min === 1 ? "jour ouvrable" : "jours ouvrables"}` : `${min} à ${max} jours ouvrables`
  if (lang === "en") return min === max ? `${min} working ${min === 1 ? "day" : "days"}` : `${min} to ${max} working days`
  if (lang === "de") return min === max ? `${min} ${min === 1 ? "Werktag" : "Werktage"}` : `${min} bis ${max} Werktage`
  if (min === max) return `${min} ${min === 1 ? "werkdag" : "werkdagen"}`
  return `${min} tot ${max} werkdagen`
}
