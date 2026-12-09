// Menu: alleen hoofdcategorieën met minstens één bestelbaar product (ook via een
// subcategorie). Komt vanzelf terug zodra er weer voorraad is. Puur, zodat het testbaar is.
import { isProductOrderable } from "./stock"

type Cat = {
  id: string
  parent_category_id?: string | null
  parent_category?: { id: string } | null
}
type Prod = {
  categories?: { id: string }[] | null
  variants?: Parameters<typeof isProductOrderable>[0]["variants"]
}

const parentOf = (c: Cat) =>
  c.parent_category?.id ?? c.parent_category_id ?? null

/** Id's van alle categorieën (en hun voorouders) met minstens één bestelbaar product. */
export function categoriesWithOrderable(
  all: Cat[],
  products: Prod[]
): Set<string> {
  const parent = new Map(all.map((c) => [c.id, parentOf(c)]))
  const out = new Set<string>()
  for (const p of products) {
    if (!isProductOrderable(p)) continue
    for (const c of p.categories ?? []) {
      let id: string | null | undefined = c.id
      const seen = new Set<string>()
      while (id && !seen.has(id)) {
        seen.add(id)
        out.add(id)
        id = parent.get(id)
      }
    }
  }
  return out
}

/**
 * Filtert hoofdcategorieën op bestelbaarheid. `orderable` null = onbekend
 * (ophalen mislukt): dan niets verbergen.
 */
export function visibleTopCategories<T extends Cat>(
  all: T[],
  orderable: Set<string> | null
): T[] {
  const top = all.filter((c) => !parentOf(c))
  return orderable ? top.filter((c) => orderable.has(c.id)) : top
}
