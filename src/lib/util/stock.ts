// Voorraad in de storefront: hoeveel mag een klant kiezen, en een Nederlandse melding
// als de backend een bestelling weigert omdat er te weinig voorraad is.

type StockVariant =
  | {
      manage_inventory?: boolean | null
      allow_backorder?: boolean | null
      inventory_quantity?: number | null
    }
  | null
  | undefined

/** Hoogste aantal dat gekozen kan worden: begrensd op de voorraad als Medusa die beheert. */
export function maxOrderable(variant: StockVariant, cap: number): number {
  if (!variant) return cap
  if (!variant.manage_inventory || variant.allow_backorder) return cap
  if (typeof variant.inventory_quantity !== "number") return cap
  return Math.max(0, Math.min(cap, Math.floor(variant.inventory_quantity)))
}

export const STOCK_ERROR_MESSAGE =
  "Er is niet genoeg voorraad voor dit aantal. Kies een lager aantal."

const STOCK_PATTERNS = [
  /does not have the required inventory/i,
  /not enough stock/i,
  /insufficient (inventory|stock)/i,
]

export function isStockError(message: unknown): boolean {
  return (
    typeof message === "string" && STOCK_PATTERNS.some((p) => p.test(message))
  )
}

/** Algemene melding als een actie mislukt; de tekst van de backend (Engels) gaat nooit naar de klant. */
export const ACTION_FAILED = "Dat is niet gelukt. Probeer het opnieuw."
export const CART_UPDATE_FAILED = ACTION_FAILED

/**
 * Server actions mogen in productie geen foutmelding naar de browser sturen (Next
 * vervangt die door een algemene Engelse tekst). Daarom geven de winkelwagen-acties
 * een Nederlandse melding terug in plaats van te gooien.
 */
export function cartErrorMessage(error: unknown): string {
  const message =
    (error as any)?.response?.data?.message ?? (error as any)?.message ?? error
  return isStockError(message) ? STOCK_ERROR_MESSAGE : CART_UPDATE_FAILED
}

/**
 * Bestelbaar volgens de productdata. Onbekend (voorraadveld niet opgehaald) telt als
 * bestelbaar: liever geen label dan ten onrechte "Niet op voorraad".
 */
export function isVariantOrderable(variant: StockVariant): boolean {
  if (!variant) return false
  if (variant.manage_inventory !== true || variant.allow_backorder) return true
  if (typeof variant.inventory_quantity !== "number") return true
  return variant.inventory_quantity > 0
}

export function isProductOrderable(product: {
  variants?: StockVariant[] | null
}): boolean {
  return (product.variants ?? []).some(isVariantOrderable)
}

/** Bestelbare producten eerst; binnen elke groep blijft de volgorde gelijk. */
export function orderableFirst<T extends { variants?: StockVariant[] | null }>(
  products: T[]
): T[] {
  const yes: T[] = []
  const no: T[] = []
  for (const p of products) (isProductOrderable(p) ? yes : no).push(p)
  return [...yes, ...no]
}
