// Welke catalogusteksten hebben nog geen goede vertaling? Puur rekenwerk, gebruikt door scripts/vertaal-check.mjs
// en scripts/vertalen.mjs. Werkwijze: docs/vertalingen.md.
import { PRODUCT_TEXT_HANDLES } from "../content/product-texts"
import { AANVULLING, BRON, vingerafdruk } from "../content/vertalingen"
import { localProductText } from "../content/local"
import { localTitle, omschrijvingPast, ownCategoryName, ownProduct, titelPast } from "./catalog"
import { onbekendeDelen, translateTitle } from "./titles"
import type { Lang } from "./markets"

export type CatalogusProduct = {
  handle: string
  title: string
  description?: string | null
  material?: string | null
  bestelbaar?: boolean
}
export type CatalogusCategorie = { handle: string; name: string }

/**
 * - ontbreekt: de klant ziet nu Nederlands.
 * - verouderd: het Nederlands is gewijzigd nadat de vertaling is gemaakt.
 * - kort: de vertaalde omschrijving is alleen een lijstje uit de titel, terwijl het product te koop is.
 */
export type Stand = "ontbreekt" | "verouderd" | "kort"
export type Punt = { stand: Stand; soort: "titel" | "omschrijving" | "categorie" | "materiaal"; handle: string; nl: string; delen?: string[] }

/** Woorden die in elke taal gelijk zijn, zoals "HDMI", "USB-C" of "CAT6". */
const NEUTRAAL = /^(?:(?:mini|micro)?\s*(?:hdmi|displayport)|cat\d\w?|usb(?:[ -][abc]|\s?\d(?:\.\d)?)|vga|nylon|pvc|aluminium)$/i

export function ontbrekend(producten: CatalogusProduct[], categorieen: CatalogusCategorie[], lang: Lang): Punt[] {
  if (lang === "nl") return []
  const uit: Punt[] = []
  for (const p of producten) {
    const eigen = ownProduct(p.handle, lang)
    const vertaald = localTitle(p.handle, p.title, lang)
    if (!vertaald) uit.push({ stand: "ontbreekt", soort: "titel", handle: p.handle, nl: p.title, delen: onbekendeDelen(p.title, lang) })
    else if (eigen?.title && !titelPast(p.title, eigen.title)) uit.push({ stand: "verouderd", soort: "titel", handle: p.handle, nl: p.title })

    if (p.description) {
      const bron = BRON[p.handle]
      const eigenGeldt = eigen?.description && eigen.title && titelPast(p.title, eigen.title) && omschrijvingPast(p.handle, p.description)
      if (eigen?.description && bron && (bron.omschrijving !== vingerafdruk(p.description) || bron.titel !== p.title))
        uit.push({ stand: "verouderd", soort: "omschrijving", handle: p.handle, nl: p.title })
      else if (!eigenGeldt && !translateTitle(p.title, lang)) uit.push({ stand: "ontbreekt", soort: "omschrijving", handle: p.handle, nl: p.title })
      else if (!eigenGeldt && p.bestelbaar) uit.push({ stand: "kort", soort: "omschrijving", handle: p.handle, nl: p.title })
    }
    if (p.material && !NEUTRAAL.test(p.material) && !AANVULLING[lang]?.waarden[p.material.toLowerCase()])
      uit.push({ stand: "ontbreekt", soort: "materiaal", handle: p.handle, nl: p.material })
  }
  for (const c of categorieen)
    if (!ownCategoryName(c.handle, lang) && !NEUTRAAL.test(c.name)) uit.push({ stand: "ontbreekt", soort: "categorie", handle: c.handle, nl: c.name })
  return uit
}

/** Producten met een eigen Nederlandse tekst (specificaties, vragen) die in deze taal nog Nederlands is. */
export const zonderProducttekst = (lang: Lang): string[] =>
  lang === "nl" ? [] : PRODUCT_TEXT_HANDLES.filter((h) => localProductText(h, lang) === localProductText(h, "nl"))
