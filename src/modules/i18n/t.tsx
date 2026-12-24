"use client"

import type { MessageKey } from "@lib/i18n"
import { useT } from "@lib/i18n/use-t"

/** Vaste tekst in de taal van het adres. Ook te gebruiken in server-componenten zonder params (header en footer). */
export default function T({ k, vars }: { k: MessageKey; vars?: Record<string, string | number> }) {
  return <>{useT()(k, vars)}</>
}
