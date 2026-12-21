// Toestemming voor analyse- en marketingcookies (Google Analytics 4, en via
// GA4 de conversies in Google Ads). Pure functies: server én client bruikbaar,
// en testbaar zonder browser.
//
// Werkwijze ("basic" Consent Mode v2): zonder toestemming laadt de shop géén
// Google-script en gaat er niets naar Google. Pas na "Alles accepteren" of een
// gekozen instelling wordt gtag.js geladen, met de gekozen consent-signalen.
//
// Aan/uit: alleen actief als NEXT_PUBLIC_GA_ID (build-time) een geldig GA4-ID
// is. Leeg = geen banner, geen script, niets anders aan de site.

export const CONSENT_STORAGE_KEY = "rc-consent"
/** Ophogen als de keuzes in de banner wezenlijk veranderen: iedereen krijgt de vraag opnieuw. */
export const CONSENT_VERSION = 1
/** Na een jaar vragen we opnieuw. */
export const CONSENT_MAX_AGE_DAYS = 365
/** Window-event om de banner opnieuw te openen (link "Cookie-instellingen"). */
export const CONSENT_OPEN_EVENT = "rc:open-consent"
/** Window-event nadat de bezoeker een keuze heeft opgeslagen. */
export const CONSENT_CHANGED_EVENT = "rc:consent-changed"

export type ConsentChoice = { analytics: boolean; marketing: boolean }
type StoredConsent = ConsentChoice & { v: number; at: number }

export const CONSENT_NONE: ConsentChoice = { analytics: false, marketing: false }
export const CONSENT_ALL: ConsentChoice = { analytics: true, marketing: true }

const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Opgeslagen keuze lezen. Ongeldig, oude versie of ouder dan een jaar: null
 * (dan tonen we de banner opnieuw).
 */
export function parseConsent(raw: unknown, now = Date.now()): ConsentChoice | null {
  if (typeof raw !== "string" || raw === "") return null
  let v: Partial<StoredConsent>
  try {
    v = JSON.parse(raw)
  } catch {
    return null
  }
  if (!v || typeof v !== "object") return null
  if (v.v !== CONSENT_VERSION) return null
  if (typeof v.analytics !== "boolean" || typeof v.marketing !== "boolean") return null
  if (typeof v.at !== "number" || !Number.isFinite(v.at)) return null
  if (v.at > now + DAY_MS) return null
  if (now - v.at > CONSENT_MAX_AGE_DAYS * DAY_MS) return null
  return { analytics: v.analytics, marketing: v.marketing }
}

export function serializeConsent(c: ConsentChoice, now = Date.now()): string {
  const stored: StoredConsent = {
    v: CONSENT_VERSION,
    analytics: !!c.analytics,
    marketing: !!c.marketing,
    at: now,
  }
  return JSON.stringify(stored)
}

export function hasAnyConsent(c: ConsentChoice | null): boolean {
  return !!c && (c.analytics || c.marketing)
}

type Signal = "granted" | "denied"
export type ConsentModeState = {
  analytics_storage: Signal
  ad_storage: Signal
  ad_user_data: Signal
  ad_personalization: Signal
}

/** Consent Mode v2-signalen voor gtag('consent', ...). Geen keuze = alles geweigerd. */
export function consentModeState(c: ConsentChoice | null): ConsentModeState {
  const a: Signal = c?.analytics ? "granted" : "denied"
  const m: Signal = c?.marketing ? "granted" : "denied"
  return {
    analytics_storage: a,
    ad_storage: m,
    ad_user_data: m,
    ad_personalization: m,
  }
}

const GA_ID_RE = /^G-[A-Z0-9]{4,20}$/

/** Het GA4-meet-ID uit de build-env, of null als het ontbreekt of ongeldig is. */
export function gaMeasurementId(
  value: string | undefined = process.env.NEXT_PUBLIC_GA_ID
): string | null {
  const id = (value ?? "").trim().toUpperCase()
  return GA_ID_RE.test(id) ? id : null
}

/**
 * Inline-script voor <head>: zet dataLayer/gtag klaar met alles geweigerd,
 * vóór er iets anders draait. Laadt zelf géén Google-script.
 */
export function consentDefaultScript(id: string): string {
  if (!GA_ID_RE.test(id)) throw new Error("ongeldig GA4-ID")
  const denied = JSON.stringify(consentModeState(null))
  return (
    "window.dataLayer=window.dataLayer||[];" +
    "function gtag(){dataLayer.push(arguments);}" +
    `gtag('consent','default',${denied});` +
    "gtag('set','ads_data_redaction',true);" +
    "gtag('js',new Date());" +
    `gtag('config',${JSON.stringify(id)},{send_page_view:false});`
  )
}
