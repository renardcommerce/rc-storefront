"use client"

import T from "@modules/i18n/t"
import { CONSENT_OPEN_EVENT } from "@lib/analytics/consent"

/** "Cookie-instellingen" in de footer: opent de banner opnieuw. */
export default function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      data-testid="footer-cookie-settings"
    >
      <T k="footer.cookies" />
    </button>
  )
}
