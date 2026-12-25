// Vertaalde namen uit de catalogus. De bron blijft Medusa (Nederlands): daar wijzigen we niets.
// Sleutel = handle. Ontbreekt een vertaling, dan blijft de Nederlandse naam staan.
import type { HttpTypes } from "@medusajs/types"

import { enProducts } from "@lib/content/en/products"
import { frProducts, type LocalProductText } from "@lib/content/fr/products"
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
    "usb-3": "USB 3.0",
    "usb-c": "USB-C",
  },
}

const PRODUCTS: Partial<Record<Lang, Record<string, LocalProductText>>> = { fr: frProducts, en: enProducts }

export function categoryName(handle: string | null | undefined, name: string, lang: Lang): string {
  return CATEGORY_NAMES[lang]?.[handle ?? ""] ?? name
}

type Category = {
  handle?: string | null
  name?: string | null
  description?: string | null
  parent_category?: Category | null
  category_children?: Category[] | null
}

/** Categorie met vertaalde naam, ook voor ouders en kinderen. Een Nederlandse omschrijving valt dan weg. */
export function localCategory<T extends Category | null | undefined>(c: T, lang: Lang): T {
  if (!c || lang === "nl") return c
  return {
    ...c,
    name: categoryName(c.handle, c.name ?? "", lang),
    ...(c.description ? { description: "" } : {}),
    ...(c.parent_category ? { parent_category: localCategory(c.parent_category, lang) } : {}),
    ...(c.category_children ? { category_children: c.category_children.map((k) => localCategory(k, lang)) } : {}),
  }
}

type WithItems = { items?: { title?: string | null; product_title?: string | null; product_handle?: string | null }[] | null }

/** Winkelwagen of bestelling: Medusa bewaart de Nederlandse titel bij het toevoegen; toon de vertaalde. */
export function localItems<T extends WithItems | null>(order: T, lang: Lang): T {
  if (lang === "nl" || !order?.items) return order
  const items = order.items.map((i) => {
    const title = PRODUCTS[lang]?.[i.product_handle ?? ""]?.title ?? translateTitle(i.product_title ?? "", lang)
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
  const own = PRODUCTS[lang]?.[p.handle ?? ""]
  return {
    ...p,
    ...(own ? localSpaces({ title: own.title, ...(p.description ? { description: own.description } : {}) }, lang) : fromTitle(p, lang)),
    ...(p.categories ? { categories: p.categories.map((c) => localCategory(c, lang)) } : {}),
  }
}
