"use client"

import { useEffect } from "react"

import { THEME_STORAGE_KEY, resolveTheme } from "@lib/util/theme"

// Zet het thema na het laden, op elke pagina (staat in de root-layout).
// Nodig voor 404's via notFound(): Next bouwt die in de browser op en het
// inline-script in <head> draait dan niet. Normale pagina's: geen verschil.
export default function ThemeSync() {
  useEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY)
    } catch {}
    const dark = !!window.matchMedia?.("(prefers-color-scheme: dark)").matches
    const t = resolveTheme(stored, dark)
    if (document.documentElement.getAttribute("data-mode") !== t) {
      document.documentElement.setAttribute("data-mode", t)
    }
  }, [])
  return null
}
