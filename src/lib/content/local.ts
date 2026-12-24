// Inhoud in de taal van het verzoek. Alleen op de server gebruiken: hier hangen alle talen aan.
// Ontbreekt een Franse tekst, dan verschijnt de Nederlandse.
import { frSpacesDeep } from "../i18n/spaces"
import type { Lang } from "../i18n/markets"
import { categoryContent, type CategoryContent } from "./categories"
import { frCategories } from "./fr/categories"
import { frGuides } from "./fr/guides"
import { frPages } from "./fr/pages"
import { frProducts } from "./fr/products"
import { GUIDES } from "./guides"
import { CONTENT_PAGES, type ContentPage } from "./pages"
import { productText, type ProductText } from "./product-texts"

export function localProductText(handle: string | undefined | null, lang: Lang): ProductText | null {
  const fr = lang === "fr" && handle ? frProducts[handle] : undefined
  return fr ? frSpacesDeep(fr) : productText(handle)
}

export function localCategoryContent(handle: string | undefined | null, lang: Lang): CategoryContent | null {
  const fr = lang === "fr" && handle ? frCategories[handle] : undefined
  if (fr) return frSpacesDeep(fr)
  return categoryContent(handle)
}

const FR_PAGES: Record<string, ContentPage> = { ...frGuides, ...frPages }

/**
 * Franse klantenservice- en juridische pagina's zijn een concept: vertaald, niet nagelezen.
 * Zolang dit true is, staat er een label boven de tekst en mag Frans niet live (zie local.test.ts).
 */
export const FR_LEGAL_CONCEPT: boolean = true

export const isLegalConcept = (slug: string, lang: Lang): boolean =>
  FR_LEGAL_CONCEPT && lang === "fr" && slug in frPages

/** Gids of service-/juridische pagina. */
export function localPage(slug: string, lang: Lang): ContentPage | undefined {
  const fr = lang === "fr" ? FR_PAGES[slug] : undefined
  return fr ? frSpacesDeep(fr) : CONTENT_PAGES[slug] ?? GUIDES[slug]
}

/** Lijstje links (gidsen) met de titel in de taal. */
export const localTitles = <T extends { slug: string; title: string }>(links: T[], lang: Lang): T[] =>
  links.map((l) => ({ ...l, title: localPage(l.slug, lang)?.title ?? l.title }))
