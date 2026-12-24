"use client"

import { useParams, usePathname } from "next/navigation"

import { resolveCountryCode } from "@lib/util/country-code"
import { translatorFor } from "./index"

/** Padsegment van de huidige pagina ("nl", "be", "fr" …), ook op de algemene 404. */
export function useMarketCode(): string {
  const params = useParams()
  const pathname = usePathname()
  return resolveCountryCode(params?.countryCode, pathname)
}

export function useT() {
  return translatorFor(useMarketCode())
}
