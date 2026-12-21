"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"

import { CONSENT_CHANGED_EVENT } from "@lib/analytics/consent"
import { applyConsent, readConsent, trackPageView } from "../lib/gtag"

// Staat in de root-layout. Past een eerder opgeslagen keuze toe en meet
// paginaweergaven (ook bij navigeren zonder herladen), alleen met
// toestemming voor analyse.
export default function GoogleTag({ id }: { id: string }) {
  const pathname = usePathname()
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    applyConsent(id, readConsent())
    const onChange = () => {
      // Eerste toestemming op deze pagina: deze pagina alsnog meten.
      if (readConsent()?.analytics && lastPath.current === null) {
        lastPath.current = window.location.pathname
        trackPageView()
      }
    }
    window.addEventListener(CONSENT_CHANGED_EVENT, onChange)
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, onChange)
  }, [id])

  useEffect(() => {
    if (!readConsent()?.analytics) return
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    // Titel van de nieuwe pagina staat er pas na de render.
    const t = window.setTimeout(trackPageView, 0)
    return () => window.clearTimeout(t)
  }, [pathname])

  return null
}
