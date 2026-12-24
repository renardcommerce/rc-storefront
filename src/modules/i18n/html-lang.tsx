"use client"

import { useEffect } from "react"

/** Zet <html lang> voor een andere taal dan Nederlands; de server geeft de taal al mee op de inhoud (zie de layout). */
export default function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const vorige = document.documentElement.lang
    document.documentElement.lang = lang
    return () => {
      document.documentElement.lang = vorige
    }
  }, [lang])
  return null
}
