"use client"

import { useEffect } from "react"

import { CONSENT_CHANGED_EVENT } from "@lib/analytics/consent"
import { Ga4Purchase, PURCHASE_SENT_KEY, markPurchaseSent } from "@lib/analytics/events"
import { readConsent, trackEvent } from "../lib/gtag"

// Op de bedankpagina: meet de aankoop één keer, alleen met toestemming voor
// analyse. Geeft iemand pas op deze pagina toestemming, dan meten we alsnog.
export default function PurchaseEvent({ purchase }: { purchase: Ga4Purchase }) {
  useEffect(() => {
    const send = () => {
      if (!readConsent()?.analytics) return
      let raw: string | null = null
      try {
        raw = localStorage.getItem(PURCHASE_SENT_KEY)
      } catch {}
      const { already, next } = markPurchaseSent(raw, purchase.transaction_id)
      if (already) return
      try {
        localStorage.setItem(PURCHASE_SENT_KEY, next)
      } catch {}
      trackEvent("purchase", purchase)
    }
    send()
    window.addEventListener(CONSENT_CHANGED_EVENT, send)
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, send)
  }, [purchase])
  return null
}
