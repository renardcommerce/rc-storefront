import type { HttpTypes } from "@medusajs/types"
import { getProductSpecs } from "./product-specs"

// Filters in de winkel: categorie, lengte, aansluiting. Lengte en aansluiting
// komen uit getProductSpecs (alleen eenduidige waarden), dus een product zonder
// zekere waarde valt bij dat filter weg i.p.v. verkeerd te matchen.

export const FILTER_KEYS = ["categorie", "lengte", "aansluiting"] as const
export type FilterKey = (typeof FILTER_KEYS)[number]
export type ProductFilters = Partial<Record<FilterKey, string>>
export type FacetOption = { value: string; label: string; count: number }
export type Facets = Record<FilterKey, FacetOption[]>

export const FILTER_LABELS: Record<FilterKey, string> = {
  categorie: "Categorie",
  lengte: "Lengte",
  aansluiting: "Aansluiting",
}

type FilterableProduct = Pick<HttpTypes.StoreProduct, "title"> &
  Partial<Pick<HttpTypes.StoreProduct, "description" | "subtitle" | "metadata" | "categories">>

export function parseFilters(sp: Record<string, string | string[] | undefined>): ProductFilters {
  const out: ProductFilters = {}
  for (const k of FILTER_KEYS) {
    const raw = sp[k]
    const v = (Array.isArray(raw) ? raw[0] : raw)?.trim().slice(0, 60)
    if (v) out[k] = v
  }
  return out
}

export const hasFilters = (f: ProductFilters) => FILTER_KEYS.some((k) => !!f[k])

/** Waarden van één product per filter (categorie kan meerdere zijn). */
export function productFacetValues(p: FilterableProduct): Record<FilterKey, { value: string; label: string }[]> {
  const specs = getProductSpecs(p)
  const spec = (label: string) => specs.find((s) => s.label === label)?.value
  const one = (v?: string) => (v ? [{ value: v, label: v }] : [])
  return {
    categorie: (p.categories ?? [])
      .filter((c) => c?.handle)
      .map((c) => ({ value: c!.handle as string, label: (c!.name as string) || (c!.handle as string) })),
    lengte: one(spec("Lengte")),
    aansluiting: one(spec("Aansluiting")),
  }
}

function matches(p: FilterableProduct, f: ProductFilters, skip?: FilterKey): boolean {
  const v = productFacetValues(p)
  return FILTER_KEYS.every((k) => k === skip || !f[k] || v[k].some((x) => x.value === f[k]))
}

export function applyFilters<T extends FilterableProduct>(products: T[], f: ProductFilters): T[] {
  return hasFilters(f) ? products.filter((p) => matches(p, f)) : products
}

/** "1,5 m" / "2 m" / "50 cm" → meters, voor numerieke sortering. */
export function lengthInMeters(label: string): number {
  const m = label.replace(",", ".").match(/([\d.]+)\s*(cm|m)\b/i)
  if (!m) return Number.POSITIVE_INFINITY
  return m[2].toLowerCase() === "cm" ? Number(m[1]) / 100 : Number(m[1])
}

/** Opties per filter, geteld over de producten die aan de ÁNDERE actieve filters voldoen. */
export function buildFacets(products: FilterableProduct[], f: ProductFilters): Facets {
  const facets = {} as Facets
  for (const k of FILTER_KEYS) {
    const counts = new Map<string, FacetOption>()
    for (const p of products) {
      if (!matches(p, f, k)) continue
      for (const v of productFacetValues(p)[k]) {
        const cur = counts.get(v.value) ?? { ...v, count: 0 }
        cur.count++
        counts.set(v.value, cur)
      }
    }
    // Actieve waarde altijd tonen, ook als hij (door andere filters) 0 oplevert.
    if (f[k] && !counts.has(f[k]!)) counts.set(f[k]!, { value: f[k]!, label: f[k]!, count: 0 })
    const list = [...counts.values()]
    list.sort(
      k === "lengte"
        ? (a, b) => lengthInMeters(a.label) - lengthInMeters(b.label) || a.label.localeCompare(b.label, "nl")
        : (a, b) => a.label.localeCompare(b.label, "nl")
    )
    facets[k] = list
  }
  return facets
}
