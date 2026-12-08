"use client"

import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

import { THEME_STORAGE_KEY, Theme, nextTheme, resolveTheme } from "@lib/util/theme"
import { navIconClass } from "@modules/layout/components/nav-styles"

function currentTheme(): Theme {
  return document.documentElement.getAttribute("data-mode") === "dark" ? "dark" : "light"
}

// Knop in de header: wisselt licht/donker en onthoudt de keuze.
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    setTheme(currentTheme())
    // Zonder eigen keuze: meeschakelen als het apparaat wisselt.
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)")
    if (!mq) return
    const onChange = () => {
      let stored: string | null = null
      try {
        stored = localStorage.getItem(THEME_STORAGE_KEY)
      } catch {}
      const t = resolveTheme(stored, mq.matches)
      document.documentElement.setAttribute("data-mode", t)
      setTheme(t)
    }
    mq.addEventListener?.("change", onChange)
    return () => mq.removeEventListener?.("change", onChange)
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
      aria-label="Donkere modus"
      title={dark ? "Lichte modus" : "Donkere modus"}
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
