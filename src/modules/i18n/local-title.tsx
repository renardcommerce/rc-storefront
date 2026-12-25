"use client"

import { useEffect } from "react"

import type { MessageKey } from "@lib/i18n"
import { useT } from "@lib/i18n/use-t"

/** Browsertitel in de taal van het adres, voor pagina's die van Next geen taal meekrijgen (404). */
export default function LocalTitle({ k }: { k: MessageKey }) {
  const title = `${useT()(k)} | RC Choice`
  useEffect(() => {
    document.title = title
  }, [title])
  return null
}
