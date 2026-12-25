// Retourvenster en retournummer. Pure functies (getest in returns.test.ts).
import { CUSTOMER_MAIL_TEXTS, customerLanguage } from "../content/mail-texts"
import { fromDutch } from "../i18n"
import type { Lang } from "../i18n/markets"
import { translateTitle } from "../i18n/titles"

/** Aantal dagen na levering waarin een retour kan worden aangemeld. Hier aanpassen. */
export const RETURN_WINDOW_DAYS = 14

const DAY_MS = 24 * 60 * 60 * 1000

const startOfUtcDay = (d: Date) =>
  Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())

/**
 * Laatste dag waarop een retour kan worden aangemeld: leverdag + RETURN_WINDOW_DAYS
 * (kalenderdagen, UTC). De leverdag zelf is dag 0.
 */
export function returnDeadline(
  deliveredAt: Date,
  windowDays: number = RETURN_WINDOW_DAYS
): Date {
  return new Date(startOfUtcDay(deliveredAt) + windowDays * DAY_MS)
}

/** true als `now` op of na de leverdag valt en uiterlijk op de laatste dag van het venster. */
export function isWithinReturnWindow(
  deliveredAt: Date | string | null | undefined,
  now: Date = new Date(),
  windowDays: number = RETURN_WINDOW_DAYS
): boolean {
  if (!deliveredAt) return false
  const delivered = new Date(deliveredAt)
  if (Number.isNaN(delivered.getTime())) return false
  const days = Math.round((startOfUtcDay(now) - startOfUtcDay(delivered)) / DAY_MS)
  return days >= 0 && days <= windowDays
}

/** Marge voor de bezorging als alleen de verzenddatum bekend is. */
export const DELIVERY_MARGIN_DAYS = 7

const lastDate = (values: unknown[]): string | null => {
  const times = values
    .filter((v): v is string => typeof v === "string")
    .map((v) => new Date(v).getTime())
    .filter((n) => !Number.isNaN(n))
  return times.length ? new Date(Math.max(...times)).toISOString() : null
}

type FulfillmentDates = { delivered_at?: unknown; shipped_at?: unknown; canceled_at?: unknown } | null

/**
 * Kan er voor deze bestelling een retour worden aangemeld?
 * De bezorgdatum telt, maar die zet niemand automatisch in Medusa: E-Freight meldt alleen de
 * verzending. Zonder bezorgdatum geldt daarom de verzenddatum plus een marge, anders zou een
 * klant nooit een retour kunnen aanmelden. De klantenservice controleert de termijn bij ontvangst.
 */
export function returnStatus(
  fulfillments: FulfillmentDates[] | null | undefined,
  now: Date = new Date()
): { deliveredAt: string | null; shippedAt: string | null; eligible: boolean } {
  const active = (fulfillments ?? []).filter((f) => f && !f.canceled_at)
  const deliveredAt = lastDate(active.map((f) => f!.delivered_at))
  const shippedAt = lastDate(active.map((f) => f!.shipped_at))
  return {
    deliveredAt,
    shippedAt,
    eligible: deliveredAt
      ? isWithinReturnWindow(deliveredAt, now)
      : isWithinReturnWindow(shippedAt, now, RETURN_WINDOW_DAYS + DELIVERY_MARGIN_DAYS),
  }
}

/** Retournummer: RC-RET-<bestelnummer>-<n>, met n >= 1 (n-de retour op die bestelling). */
export function returnNumber(displayId: number | string, n: number = 1): string {
  const id = String(displayId).trim()
  if (!/^[0-9A-Za-z]+$/.test(id)) {
    throw new Error("Ongeldig bestelnummer")
  }
  if (!Number.isInteger(n) || n < 1) {
    throw new Error("Ongeldig volgnummer")
  }
  return `RC-RET-${id}-${n}`
}

export type ReturnMailInput = {
  number: string
  orderNumber: string | number
  name: string
  email: string
  items: { title: string; quantity: number; reason: string }[]
  note?: string
}

/** Mail naar de klantenservice en ontvangstbevestiging voor de klant bij een retouraanvraag. */
export function buildReturnMails(
  input: ReturnMailInput,
  shop: { brand: string; email: string; returnAddress: string },
  lang: Lang = "nl"
): Record<"toShop" | "toCustomer", { subject: string; text: string }> {
  const details = (l: Lang) => {
    const t = CUSTOMER_MAIL_TEXTS[l]
    return [
      `${t.number}${t.colon} ${input.number}`,
      `${t.order}${t.colon} ${input.orderNumber}`,
      `${t.name}${t.colon} ${input.name}`,
      `${t.email}${t.colon} ${input.email}`,
      `${t.items}${t.colon}`,
      ...input.items.map((i) => `- ${i.quantity} × ${translateTitle(i.title, l) ?? i.title} (${t.reason}${t.colon} ${fromDutch(i.reason, l)})`),
      ...(input.note ? [`${t.note}${t.colon} ${input.note}`] : []),
    ].join("\n")
  }
  const t = CUSTOMER_MAIL_TEXTS[lang]

  return {
    toShop: {
      subject: `Retour aangemeld – bestelling ${input.orderNumber} (${input.number})`,
      text: `Een klant heeft via het account een retour aangemeld.\n\n${details("nl")}${customerLanguage(lang)}\n\nDe retour staat nog niet in Medusa: maak hem daar aan bij de bestelling.`,
    },
    toCustomer: {
      subject: t.returnSubject(input.orderNumber),
      text: [
        t.dear(input.name),
        "",
        t.returnReceived,
        "",
        details(lang),
        "",
        t.next,
        `- ${t.returnPrint}`,
        `- ${t.returnSend(shop.returnAddress)}`,
        "",
        t.questions(shop.email),
        "",
        t.regards,
        shop.brand,
      ].join("\n"),
    },
  }
}
