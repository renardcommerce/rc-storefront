// Weergave van bestellingen voor de klant: datum, totaalbedrag en status.
import type { Lang } from "../i18n/markets"
import { orderStatusLabel } from "./order-status"

/** De winkel zit in Nederland; de server draait in UTC. */
export const SHOP_TIME_ZONE = "Europe/Amsterdam"

/** Besteldatum als "7-12-2026" (Frans: "7/12/2026"), altijd in Nederlandse tijd. Ongeldig of leeg: "". */
export function formatOrderDate(value: unknown, lang: Lang = "nl"): string {
  if (value == null || value === "") return ""
  const d = value instanceof Date ? value : new Date(value as string | number)
  if (Number.isNaN(d.getTime())) return ""
  return d.toLocaleDateString(lang === "fr" ? "fr-BE" : "nl-NL", { timeZone: SHOP_TIME_ZONE })
}

function toNumber(v: unknown): number | undefined {
  if (typeof v === "number" && Number.isFinite(v)) return v
  if (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v))) return Number(v)
  return undefined
}

type OrderLike = {
  status?: unknown
  payment_status?: unknown
  fulfillment_status?: unknown
  total?: unknown
  summary?: { original_order_total?: unknown } | null
}

/**
 * Het bedrag van de bestelling zoals de klant het betaald heeft.
 * Bij annuleren boekt Medusa een creditregel, waardoor `total` op 0 komt;
 * dan tonen we het oorspronkelijke ordertotaal (incl. korting en verzending).
 */
export function orderDisplayTotal(order: OrderLike): number {
  const total = toNumber(order?.total) ?? 0
  if (order?.status !== "canceled") return total
  return toNumber(order?.summary?.original_order_total) ?? total
}

/** Korte status voor lijsten: annulering en terugbetaling samen in één label. */
export function orderListStatus(order: OrderLike): string {
  const canceled = order?.status === "canceled"
  const pay = order?.payment_status
  if (canceled && pay === "refunded") return "Geannuleerd, terugbetaald"
  if (canceled && pay === "partially_refunded") return "Geannuleerd, deels terugbetaald"
  if (canceled) return "Geannuleerd"
  if (pay === "refunded") return "Terugbetaald"
  if (pay === "partially_refunded") return "Deels terugbetaald"
  return orderStatusLabel(order)
}
