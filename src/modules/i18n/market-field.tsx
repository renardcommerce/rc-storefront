"use client"

import { useMarketCode } from "@lib/i18n/use-t"

/** Geeft het taaladres (/nl, /be, /fr, /en) mee aan een server-actie, zodat de mail in die taal gaat. */
export default function MarketField() {
  return <input type="hidden" name="market" value={useMarketCode()} />
}
