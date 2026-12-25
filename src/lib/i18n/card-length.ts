import type { HttpTypes } from "@medusajs/types"

import { localProductText } from "@lib/content/local"
import { getProductSpecs } from "@lib/util/product-specs"
import type { Lang } from "./markets"
import { specLabel, specValue } from "./specs"

/** Lengte voor op de productkaart ("2 m"), of null als die niet zeker is. Alleen op de server gebruiken. */
export function cardLength(product: Pick<HttpTypes.StoreProduct, "handle" | "title"> & Partial<HttpTypes.StoreProduct>, lang: Lang): string | null {
  const label = specLabel("Lengte", lang)
  const own = localProductText(product.handle, lang)?.specs?.find((s) => s.label === label)?.value
  const value = own ?? getProductSpecs(product).find((s) => s.label === "Lengte")?.value
  // Alleen een kale maat past op de kaart; een lange toelichting niet.
  return value && value.length <= 8 ? specValue(value, lang) : null
}
