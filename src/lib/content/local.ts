// Inhoud in de taal van het verzoek. Alleen op de server gebruiken: hier hangen alle talen aan.
// Ontbreekt een tekst in die taal, dan verschijnt de Nederlandse.
import { localSpaces } from "../i18n/spaces"
import type { Lang } from "../i18n/markets"
import { categoryContent, type CategoryContent } from "./categories"
import { deCategories } from "./de/categories"
import { deGuides } from "./de/guides"
import { dePages } from "./de/pages"
import { deProducts } from "./de/products"
import { enCategories } from "./en/categories"
import { enGuides } from "./en/guides"
import { enPages } from "./en/pages"
import { enProducts } from "./en/products"
import { frCategories } from "./fr/categories"
import { frGuides } from "./fr/guides"
import { frPages } from "./fr/pages"
import { frProducts } from "./fr/products"
import { GUIDES } from "./guides"
import { CONTENT_PAGES, type ContentPage } from "./pages"
import { productText, type ProductText } from "./product-texts"

const PRODUCTS = { fr: frProducts, en: enProducts, de: deProducts }
const CATEGORIES = { fr: frCategories, en: enCategories, de: deCategories }

/** Eigen tekst in de taal, of undefined: dan geldt het Nederlands. */
function own<T>(perLang: Partial<Record<Lang, Record<string, T>>>, key: string | undefined | null, lang: Lang): T | undefined {
  const v = key ? perLang[lang]?.[key] : undefined
  return v === undefined ? undefined : localSpaces(v, lang)
}

export function localProductText(handle: string | undefined | null, lang: Lang): ProductText | null {
  return own<ProductText>(PRODUCTS, handle, lang) ?? productText(handle)
}

export function localCategoryContent(handle: string | undefined | null, lang: Lang): CategoryContent | null {
  return own(CATEGORIES, handle, lang) ?? categoryContent(handle)
}

const PAGES: Partial<Record<Lang, Record<string, ContentPage>>> = {
  fr: { ...frGuides, ...frPages },
  en: { ...enGuides, ...enPages },
  de: { ...deGuides, ...dePages },
}

/**
 * Talen waarin de klantenservice- en juridische pagina's een concept zijn: vertaald, niet nagelezen.
 * Zolang een taal hier staat, staat er een label boven die pagina's en mag de taal niet live (zie local.test.ts).
 */
export const LEGAL_CONCEPT: Lang[] = ["de"]

export const isLegalConcept = (slug: string, lang: Lang): boolean => LEGAL_CONCEPT.includes(lang) && slug in CONTENT_PAGES

/** Gids of service-/juridische pagina. */
export function localPage(slug: string, lang: Lang): ContentPage | undefined {
  return own(PAGES, slug, lang) ?? CONTENT_PAGES[slug] ?? GUIDES[slug]
}

/** Lijstje links (gidsen) met de titel in de taal. */
export const localTitles = <T extends { slug: string; title: string }>(links: T[], lang: Lang): T[] =>
  links.map((l) => ({ ...l, title: localPage(l.slug, lang)?.title ?? l.title }))
