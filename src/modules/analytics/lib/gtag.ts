"use client"

// Browserkant van de Google-tag. Alleen aanroepen vanuit client-componenten.
import {
  CONSENT_CHANGED_EVENT,
  CONSENT_STORAGE_KEY,
  ConsentChoice,
  consentModeState,
  hasAnyConsent,
  parseConsent,
  serializeConsent,
} from "@lib/analytics/consent"

type Gtag = (...args: unknown[]) => void

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

function gtag(...args: unknown[]) {
  // Het default-script in <head> zet window.gtag; val terug op dataLayer.
  if (typeof window.gtag === "function") window.gtag(...args)
  else (window.dataLayer = window.dataLayer || []).push(args)
}

export function readConsent(): ConsentChoice | null {
  try {
    return parseConsent(localStorage.getItem(CONSENT_STORAGE_KEY))
  } catch {
    return null
  }
}

let loaded = false

/** gtag.js laden (één keer). Alleen na toestemming. */
export function loadGtag(id: string) {
  if (loaded || document.getElementById("rc-gtag")) {
    loaded = true
    return
  }
  loaded = true
  const s = document.createElement("script")
  s.id = "rc-gtag"
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(s)
}

/** Consent-signalen doorgeven en zo nodig het script laden. */
export function applyConsent(id: string, c: ConsentChoice | null) {
  gtag("consent", "update", consentModeState(c))
  if (hasAnyConsent(c)) loadGtag(id)
}

/** Keuze opslaan, toepassen en andere componenten laten weten. */
export function saveConsent(id: string, c: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, serializeConsent(c))
  } catch {}
  applyConsent(id, c)
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: c }))
}

export function trackPageView() {
  gtag("event", "page_view", {
    page_location: window.location.href,
    page_title: document.title,
  })
}

export function trackEvent(name: string, params: Record<string, unknown>) {
  gtag("event", name, params)
}
