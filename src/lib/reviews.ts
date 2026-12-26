import { LEVERING, levertijdDagen } from "./util/levering"
import type { Lang } from "./i18n/markets"

/**
 * Google Klantreviews (beschikbaar in NL en BE, 26-12-2026): vraag op de bevestigingspagina of Google later een beoordeling mag vragen.
 *
 * Live sinds 26-12-2026, na akkoord van Renard op de privacytekst (NL, FR, EN). Zie docs/klantreviews.md.
 * Uitzetten: REVIEWS_LIVE op false, samen met de privacytekst terugzetten.
 */
const REVIEWS_LIVE = true

export const reviewsOn = () => REVIEWS_LIVE

/** Accountnummer in Merchant Center. Niet geheim: het staat straks op de pagina. */
export const REVIEWS_MERCHANT_ID = 767180961

/** Alleen de bevestigingspagina mag het script en het venster van Google laden. Niet /de: zie REVIEW_LANG. */
export const isReviewPage = (pathname: string) => /^\/(?:nl|be|fr|en)\/order\/[^/]+\/confirmed\/?$/.test(pathname)

/** De tabel van Google noemt "ml" voor Nederlands; getest op 26-12-2026: "nl" geeft Nederlands, "ml" Engels.
 * Duits staat er niet in: de Duitse privacytekst is nog niet goedgekeurd. Zonder taal geen vraag. */
export const REVIEW_LANG: Partial<Record<Lang, string>> = { nl: "nl", fr: "fr", en: "en" }

/** Uiterste verwachte leverdag (JJJJ-MM-DD), in werkdagen vanaf de besteldag in Nederland. */
export function expectedDelivery(createdAt: string | Date, days = levertijdDagen(LEVERING).max): string {
  const nl = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam" }).format(new Date(createdAt))
  const d = new Date(`${nl}T12:00:00Z`)
  for (let left = days; left > 0; ) {
    d.setUTCDate(d.getUTCDate() + 1)
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6) left--
  }
  return d.toISOString().slice(0, 10)
}

export type ReviewRequest = {
  merchant_id: number
  order_id: string
  email: string
  delivery_country: string
  estimated_delivery_date: string
}

type OrderLike = {
  id: string
  display_id?: number | string | null
  email?: string | null
  created_at: string | Date
  shipping_address?: { country_code?: string | null } | null
}

/** Precies de velden die Google verplicht stelt, niet meer. Null als er iets ontbreekt. */
export function reviewRequest(order: OrderLike): ReviewRequest | null {
  const country = order.shipping_address?.country_code?.toUpperCase()
  if (!order.email || !country || !/^[A-Z]{2}$/.test(country)) return null
  return {
    merchant_id: REVIEWS_MERCHANT_ID,
    order_id: String(order.display_id ?? order.id),
    email: order.email,
    delivery_country: country,
    estimated_delivery_date: expectedDelivery(order.created_at),
  }
}
