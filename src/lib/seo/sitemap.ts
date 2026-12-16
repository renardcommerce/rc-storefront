import { isProductOrderable } from "@lib/util/stock"

import { SHOP_LOCALES, withSitemapAlternates } from "./index"

/** Eén sitemap-regel, los van Next (zodat het puur en testbaar is). */
export type SitemapEntry = {
  url: string
  lastModified?: Date
  changeFrequency?: "daily" | "weekly" | "monthly"
  priority?: number
  alternates?: { languages: Record<string, string> }
}

type Prod = {
  handle?: string | null
  updated_at?: string | Date | null
  variants?: Parameters<typeof isProductOrderable>[0]["variants"]
}
type Cat = { id: string; handle?: string | null }

/**
 * Sitemap voor de livegang:
 * - home, /store en de servicepagina's;
 * - alleen categorieën met minstens één bestelbaar product (zelfde regel als het menu);
 * - alleen bestelbare producten;
 * - elk pad voor NL én BE, elk met hreflang nl-NL / nl-BE / x-default.
 * `orderableCategoryIds` null = onbekend (ophalen mislukt): dan geen categorieën,
 * liever te weinig dan lege categorieën in de sitemap.
 */
export function buildSitemap(input: {
  base: string
  contentSlugs: string[]
  categories: Cat[]
  orderableCategoryIds: Set<string> | null
  products: Prod[]
}): SitemapEntry[] {
  const { base, contentSlugs, categories, orderableCategoryIds, products } = input
  type Item = { path: string } & Omit<SitemapEntry, "url" | "alternates">
  const paths: Item[] = []
  const add = (path: string, rest: Omit<Item, "path">) => paths.push({ path, ...rest })

  add("", { changeFrequency: "daily", priority: 1 })
  add("/store", { changeFrequency: "daily", priority: 0.8 })
  for (const slug of contentSlugs) {
    add(`/content/${slug}`, { changeFrequency: "monthly", priority: 0.3 })
  }
  if (orderableCategoryIds) {
    for (const c of categories) {
      if (c.handle && orderableCategoryIds.has(c.id)) {
        add(`/categories/${c.handle}`, { changeFrequency: "weekly", priority: 0.7 })
      }
    }
  }
  const seen = new Set<string>()
  for (const p of products) {
    if (!p.handle || seen.has(p.handle) || !isProductOrderable(p)) continue
    seen.add(p.handle)
    const lastModified = p.updated_at ? new Date(p.updated_at) : undefined
    add(`/products/${p.handle}`, {
      changeFrequency: "weekly",
      priority: 0.6,
      ...(lastModified && !isNaN(lastModified.getTime()) ? { lastModified } : {}),
    })
  }

  const out: SitemapEntry[] = []
  for (const cc of Object.keys(SHOP_LOCALES)) {
    for (const { path, ...rest } of paths) {
      out.push(withSitemapAlternates({ url: `${base}/${cc}${path}`, ...rest }, base))
    }
  }
  return out
}
