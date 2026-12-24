"use client"

import { useParams, usePathname } from "next/navigation"

import { resolveCountryCode } from "@lib/util/country-code"
import { fromDutch, translatorFor } from "./index"
import { langOf } from "./markets"

/** Padsegment van de huidige pagina ("nl", "be", "fr" …), ook op de algemene 404. */
export function useMarketCode(): string {
  const params = useParams()
  const pathname = usePathname()
  return resolveCountryCode(params?.countryCode, pathname)
}

export function useT() {
  return translatorFor(useMarketCode())
}

/** Voor meldingen en labels die al als Nederlandse tekst binnenkomen (zie fromDutch). */
export function useKnown() {
  const lang = langOf(useMarketCode())
  return (text: string) => fromDutch(text, lang)
}
