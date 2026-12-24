"use client"

import type { MessageKey } from "@lib/i18n"
import { langOf } from "@lib/i18n/markets"
import { useKnown, useMarketCode, useT } from "@lib/i18n/use-t"
import { formatOrderDate } from "@lib/util/order-display"

/** Vaste tekst in de taal van het adres. Ook te gebruiken in server-componenten zonder params (header en footer). */
export default function T({ k, vars }: { k: MessageKey; vars?: Record<string, string | number> }) {
  return <>{useT()(k, vars)}</>
}

/** Besteldatum in de notatie van de taal. */
export function OrderDate({ value }: { value: unknown }) {
  return <>{formatOrderDate(value, langOf(useMarketCode()))}</>
}

/** Status, melding of label dat al als Nederlandse tekst binnenkomt. */
export function Known({ text }: { text: string }) {
  return <>{useKnown()(text)}</>
}
