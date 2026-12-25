// Vertaalde namen uit de catalogus. De bron blijft Medusa (Nederlands): daar wijzigen we niets.
// Volgorde: eigen vertaling (sleutel = handle), dan de vaste titelpatronen, dan het Nederlands. Er staat dus
// nooit lege tekst. Wijzigt een maat of snelheid in Medusa, dan vervalt de eigen vertaling vanzelf: liever
// Nederlands dan een verkeerde maat. scripts/vertaal-check.mjs meldt wat er mist (docs/vertalingen.md).
import type { HttpTypes } from "@medusajs/types"

import { deProducts } from "@lib/content/de/products"
import { enProducts } from "@lib/content/en/products"
import { frProducts, type LocalProductText } from "@lib/content/fr/products"
import { localCategoryContent } from "@lib/content/local"
import { AANVULLING, BRON, getallen, zelfdeGetallen } from "@lib/content/vertalingen"
import { localSpaces } from "./spaces"
import type { Lang } from "./markets"
import { titleParts, translateTitle } from "./titles"
import { getProductSpecs } from "@lib/util/product-specs"

const CATEGORY_NAMES: Partial<Record<Lang, Record<string, string>>> = {
  // CONCEPT: nog niet nagelezen door een Franstalige.
  fr: {
    netwerkkabels: "Câbles réseau",
    "platte-netwerkkabels": "Câbles réseau plats",
    "rj45-koppelstukken": "Coupleurs et répartiteurs",
    cat6: "CAT6",
    cat7: "CAT7",
    cat8: "CAT8",
    "audio-video": "Audio et vidéo",
    displayport: "DisplayPort",
    "displayport-naar-hdmi": "DisplayPort vers HDMI",
    "mini-displayport": "Mini DisplayPort",
    hdmi: "HDMI",
    "mini-hdmi": "Mini HDMI",
    "micro-hdmi": "Micro HDMI",
    "usb-c-video": "USB-C vidéo",
    "usb-kabels": "Câbles USB",
    "usb-2": "USB 2.0",
    "usb-3": "USB 3.0",
    "usb-c": "USB-C",
  },
  // CONCEPT: nog niet nagelezen door een moedertaalspreker.
  en: {
    netwerkkabels: "Network cables",
    "platte-netwerkkabels": "Flat network cables",
    "rj45-koppelstukken": "Couplers & splitters",
    cat6: "CAT6",
    cat7: "CAT7",
    cat8: "CAT8",
    "audio-video": "Audio & Video",
    displayport: "DisplayPort",
    "displayport-naar-hdmi": "DisplayPort to HDMI",
    "mini-displayport": "Mini DisplayPort",
    hdmi: "HDMI",
    "mini-hdmi": "Mini HDMI",
    "micro-hdmi": "Micro HDMI",
    "usb-c-video": "USB-C video",
    "usb-kabels": "USB cables",
    "usb-2": "USB 2.0",
    "usb-3": "USB 3.0",
    "usb-c": "USB-C",
  },
  // CONCEPT: nog niet nagelezen door een moedertaalspreker.
  de: {
    netwerkkabels: "Netzwerkkabel",
    "platte-netwerkkabels": "Flache Netzwerkkabel",
    "rj45-koppelstukken": "Kupplungen & Verteiler",
    cat6: "CAT6",
    cat7: "CAT7",
    cat8: "CAT8",
    "audio-video": "Audio & Video",
    displayport: "DisplayPort",
    "displayport-naar-hdmi": "DisplayPort auf HDMI",
    "mini-displayport": "Mini DisplayPort",
    hdmi: "HDMI",
    "mini-hdmi": "Mini HDMI",
    "micro-hdmi": "Micro HDMI",
    "usb-c-video": "USB-C Video",
    "usb-kabels": "USB-Kabel",
    "usb-2": "USB 2.0",
    "usb-3": "USB 3.0",
    "usb-c": "USB-C",
  },
}

const PRODUCTS: Partial<Record<Lang, Record<string, LocalProductText>>> = { fr: frProducts, en: enProducts, de: deProducts }

/** Vertaalde categorienaam, of undefined als die er niet is. */
export const ownCategoryName = (handle: string | null | undefined, lang: Lang): string | undefined =>
  AANVULLING[lang]?.categorieen[handle ?? ""] || CATEGORY_NAMES[lang]?.[handle ?? ""]

export function categoryName(handle: string | null | undefined, name: string, lang: Lang): string {
  return ownCategoryName(handle, lang) ?? name
}

/** Losse waarde uit Medusa (materiaal). Onbekend: de Nederlandse. */
export const localValue = (value: string, lang: Lang): string => AANVULLING[lang]?.waarden[value.toLowerCase()] || value

type Eigen = { title?: string; description?: string }

/** Eigen vertaling van een product, ongeacht of die nog bij de Nederlandse tekst past. */
export function ownProduct(handle: string | null | undefined, lang: Lang): Eigen | undefined {
  const vast = PRODUCTS[lang]?.[handle ?? ""]
  const extra = AANVULLING[lang]?.producten[handle ?? ""]
  if (!vast && !extra) return undefined
  return { title: extra?.title || vast?.title, description: extra?.description || vast?.description }
}

/** Past de eigen titel nog? Zelfde maten en snelheden als de Nederlandse titel van nu. */
export const titelPast = (nl: string | null | undefined, eigen: string): boolean =>
  !nl || zelfdeGetallen(getallen(nl), getallen(eigen))

/** Past de eigen omschrijving nog? Zelfde getallen als in de Nederlandse tekst waarop hij gemaakt is. */
export const omschrijvingPast = (handle: string | null | undefined, nl: string | null | undefined): boolean => {
  const bron = BRON[handle ?? ""]
  return !bron || !nl || getallen(nl).join(" ") === bron.getallen
}

type Category = {
  handle?: string | null
  name?: string | null
  description?: string | null
  parent_category?: Category | null
  category_children?: Category[] | null
}

/**
 * Categorie met vertaalde naam, ook voor ouders en kinderen. De Nederlandse omschrijving uit Medusa valt alleen
 * weg als er een vertaalde categorietekst voor in de plaats komt.
 */
export function localCategory<T extends Category | null | undefined>(c: T, lang: Lang): T {
  if (!c || lang === "nl") return c
  return {
    ...c,
    name: categoryName(c.handle, c.name ?? "", lang),
    ...(c.description && localCategoryContent(c.handle, lang) ? { description: "" } : {}),
    ...(c.parent_category ? { parent_category: localCategory(c.parent_category, lang) } : {}),
    ...(c.category_children ? { category_children: c.category_children.map((k) => localCategory(k, lang)) } : {}),
  }
}

type WithItems = { items?: { title?: string | null; product_title?: string | null; product_handle?: string | null }[] | null }

/** Vertaalde titel, of null: dan blijft de Nederlandse staan. */
export function localTitle(handle: string | null | undefined, nl: string | null | undefined, lang: Lang): string | null {
  const eigen = ownProduct(handle, lang)?.title
  return eigen && titelPast(nl, eigen) ? eigen : translateTitle(nl ?? "", lang)
}

/** Winkelwagen of bestelling: Medusa bewaart de Nederlandse titel bij het toevoegen; toon de vertaalde. */
export function localItems<T extends WithItems | null>(order: T, lang: Lang): T {
  if (lang === "nl" || !order?.items) return order
  const items = order.items.map((i) => {
    const title = localTitle(i.product_handle, i.product_title, lang)
    if (!title) return i
    // title is de productnaam, tenzij de regel een eigen variantnaam heeft
    return { ...i, product_title: title, title: i.title === i.product_title ? title : i.title }
  })
  return { ...order, items }
}

/**
 * Product zonder eigen vertaling: naam per deel vertaald. De Nederlandse omschrijving valt weg; in de
 * plaats komen dezelfde kenmerken als lijstje. De specificaties komen uit de Nederlandse titel.
 */
function fromTitle(p: HttpTypes.StoreProduct, lang: Lang) {
  const parts = titleParts(p.title ?? "", lang)
  if (!parts) return {}
  const spec = Object.fromEntries(getProductSpecs(p).map((s) => [s.label.toLowerCase(), s.value]))
  return {
    title: parts.join(" - "),
    ...(p.description ? { description: `<ul>${parts.map((d) => `<li>${d}</li>`).join("")}</ul>` } : {}),
    metadata: { ...p.metadata, ...spec },
  }
}

/** Product met vertaalde titel, omschrijving en categorienamen. */
export function localProduct<T extends HttpTypes.StoreProduct>(p: T, lang: Lang): T {
  if (lang === "nl") return p
  const own = ownProduct(p.handle, lang)
  const eigenTitel = own?.title && titelPast(p.title, own.title) ? own.title : undefined
  const eigenTekst = own?.description && eigenTitel && omschrijvingPast(p.handle, p.description) ? own.description : undefined
  return {
    ...p,
    ...(eigenTitel && eigenTekst ? {} : fromTitle(p, lang)),
    ...localSpaces({ ...(eigenTitel ? { title: eigenTitel } : {}), ...(p.description && eigenTekst ? { description: eigenTekst } : {}) }, lang),
    ...(p.material ? { material: localValue(p.material, lang) } : {}),
    ...(p.categories ? { categories: p.categories.map((c) => localCategory(c, lang)) } : {}),
  }
}
