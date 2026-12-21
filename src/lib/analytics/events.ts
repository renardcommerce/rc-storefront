// GA4-e-commerce-events uit Medusa-gegevens. Medusa v2 rekent in hele
// valuta-eenheden (18.9 = € 18,90), dus geen centen-conversie.
// In Google Ads is de conversie "rcchoice.nl (web) purchase" geïmporteerd uit
// GA4: het purchase-event hieronder voedt die conversie.

type Num = number | string | null | undefined

type OrderItemLike = {
  variant_sku?: string | null
  variant_id?: string | null
  product_title?: string | null
  title?: string | null
  variant_title?: string | null
  unit_price?: Num
  quantity?: Num
}

type OrderLike = {
  id?: string
  display_id?: number | string | null
  currency_code?: string | null
  total?: Num
  tax_total?: Num
  shipping_total?: Num
  items?: OrderItemLike[] | null
}

export type Ga4Item = {
  item_id: string
  item_name: string
  item_variant?: string
  price: number
  quantity: number
}

export type Ga4Purchase = {
  transaction_id: string
  value: number
  currency: string
  tax: number
  shipping: number
  items: Ga4Item[]
}

function num(v: Num): number {
  const n = typeof v === "string" ? Number(v) : v
  return typeof n === "number" && Number.isFinite(n) ? n : 0
}

const round2 = (n: number) => Math.round(n * 100) / 100

/** purchase-event voor GA4. Zonder ordernummer of bedrag: null (niets meten). */
export function purchaseParams(order: OrderLike): Ga4Purchase | null {
  const tx = order?.display_id ?? order?.id
  const value = round2(num(order?.total))
  if (tx == null || tx === "" || value <= 0) return null
  const items = (order.items ?? []).map((i) => {
    const item: Ga4Item = {
      item_id: String(i.variant_sku || i.variant_id || ""),
      item_name: String(i.product_title || i.title || ""),
      price: round2(num(i.unit_price)),
      quantity: Math.max(1, Math.round(num(i.quantity))),
    }
    if (i.variant_title && i.variant_title !== "Default variant") {
      item.item_variant = String(i.variant_title)
    }
    return item
  })
  return {
    transaction_id: String(tx),
    value,
    currency: String(order.currency_code || "eur").toUpperCase(),
    tax: round2(num(order.tax_total)),
    shipping: round2(num(order.shipping_total)),
    items,
  }
}

/** Sleutel om een aankoop maar één keer te meten (herladen van de bedankpagina). */
export const PURCHASE_SENT_KEY = "rc-ga-purchases"

/** Lijst met al gemeten orders bijwerken; houdt de laatste 20. */
export function markPurchaseSent(raw: unknown, tx: string): { already: boolean; next: string } {
  let list: string[] = []
  if (typeof raw === "string") {
    try {
      const v = JSON.parse(raw)
      if (Array.isArray(v)) list = v.filter((x) => typeof x === "string")
    } catch {}
  }
  if (list.includes(tx)) return { already: true, next: JSON.stringify(list) }
  return { already: false, next: JSON.stringify([...list, tx].slice(-20)) }
}
