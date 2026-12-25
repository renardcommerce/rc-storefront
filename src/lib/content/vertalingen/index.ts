// Aanvullende vertalingen voor de catalogus. Alleen data: scripts/vertalen.mjs schrijft deze bestanden,
// na controle van elke tekst. Werkwijze: docs/vertalingen.md. In Medusa wijzigt er niets.
import type { Lang } from "../../i18n/markets"
import bron from "./bron.json"
import de from "./de.json"
import en from "./en.json"
import fr from "./fr.json"

export type Aanvulling = {
  /** Deel van een producttitel (kleine letters, Nederlands) → vertaling. Geldt voor elk product met dat deel. */
  delen: Record<string, string>
  /** Eigen vertaling van één product. Sleutel = handle. */
  producten: Record<string, { title?: string; description?: string }>
  /** Categorienaam. Sleutel = handle. */
  categorieen: Record<string, string>
  /** Losse waarden uit Medusa, zoals het materiaal (kleine letters, Nederlands) → vertaling. */
  waarden: Record<string, string>
}

export const AANVULLING: Partial<Record<Lang, Aanvulling>> = { fr, en, de }

/** Nederlandse titel en omschrijving waarop een eigen vertaling is gemaakt. Sleutel = handle. */
export type Bron = { titel: string; omschrijving: string; getallen: string }
export const BRON: Record<string, Bron> = bron

/** Getallen in een tekst, zonder HTML; decimale punt telt als komma. Zelfde getallen = zelfde maten. */
export const getallen = (s: string | null | undefined): string[] =>
  ((s ?? "").replace(/<[^>]+>/g, " ").match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(".", ",").replace(/,0+$/, "")).sort()

export const zelfdeGetallen = (a: string[], b: string[]): boolean => a.length === b.length && a.every((n, i) => n === b[i])

/** Korte vingerafdruk van een tekst (FNV-1a); genoeg om een wijziging te zien. */
export function vingerafdruk(s: string | null | undefined): string {
  let h = 0x811c9dc5
  for (const c of (s ?? "").replace(/\s+/g, " ").trim()) h = Math.imul(h ^ c.codePointAt(0)!, 0x01000193) >>> 0
  return h.toString(16).padStart(8, "0")
}
