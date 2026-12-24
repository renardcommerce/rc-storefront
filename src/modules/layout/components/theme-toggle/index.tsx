"use client"

import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

import { THEME_STORAGE_KEY, Theme, nextTheme, resolveTheme } from "@lib/util/theme"
import { useT } from "@lib/i18n/use-t"
import { navIconClass } from "@modules/layout/components/nav-styles"

function storedTheme(): string | null {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY)
  } catch {
    return null
  }
}

function currentTheme(): Theme {
  return document.documentElement.getAttribute("data-mode") === "dark" ? "dark" : "light"
}

// Knop in de header: wisselt licht/donker en onthoudt de keuze.
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)
  const t = useT()

  useEffect(() => {
    // Ook toepassen bij het laden: op foutpagina's die Next in de browser
    // opbouwt (404 via notFound()) draait het inline-script in <head> niet.
    const t = resolveTheme(storedTheme())
    document.documentElement.setAttribute("data-mode", t)
    setTheme(t)
  }, [])

  const toggle = () => {
    const next = nextTheme(currentTheme())
    document.documentElement.setAttribute("data-mode", next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // privémodus: alleen voor deze pagina
    }
    setTheme(next)
  }

  const dark = theme === "dark"
  return (
    <button
      type="button"
      onClick={toggle}
      className={navIconClass}
      aria-pressed={theme === null ? undefined : dark}
      aria-label={t("theme.dark")}
      title={t(dark ? "theme.light" : "theme.dark")}
      data-testid="theme-toggle"
    >
      {dark ? (
        <Sun size={22} strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Moon size={22} strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  )
}
