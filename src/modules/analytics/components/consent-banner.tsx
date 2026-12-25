"use client"

import { useT } from "@lib/i18n/use-t"
import { useEffect, useId, useRef, useState } from "react"

import {
  CONSENT_ALL,
  CONSENT_NONE,
  CONSENT_OPEN_EVENT,
  ConsentChoice,
} from "@lib/analytics/consent"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { buttonClass } from "@modules/common/components/ui/styles"
import { readConsent, saveConsent } from "../lib/gtag"

// Cookiebanner. Weigeren is net zo makkelijk als accepteren (zelfde knop,
// zelfde plek), niets staat vooraf aangevinkt en zonder keuze laadt er geen
// Google-script. Blokkeert de pagina niet.
export default function ConsentBanner({ id }: { id: string }) {
  const [open, setOpen] = useState(false)
  const t = useT()

  const [details, setDetails] = useState(false)
  const [choice, setChoice] = useState<ConsentChoice>(CONSENT_NONE)
  const titleId = useId()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!readConsent()) setOpen(true)
    const onOpen = () => {
      setChoice(readConsent() ?? CONSENT_NONE)
      setDetails(true)
      setOpen(true)
      window.setTimeout(() => ref.current?.focus(), 0)
    }
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen)
  }, [])

  if (!open) return null

  const decide = (c: ConsentChoice) => {
    saveConsent(id, c)
    setOpen(false)
    setDetails(false)
  }

  const btn = buttonClass("primary", "md", "w-full xsmall:w-auto")
  const ghost = buttonClass("ghost", "md", "w-full xsmall:w-auto underline underline-offset-4")

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      data-testid="consent-banner"
      className="fixed inset-x-0 bottom-0 z-50 p-3 small:bottom-4 small:left-4 small:right-auto small:max-w-md small:p-0 focus:outline-none"
    >
      <div className="rounded-2xl border border-line bg-paper p-5 text-ink shadow-lg">
        <h2 id={titleId} className="text-body font-semibold">
          {t("cookie.title")}
        </h2>
        <p className="mt-2 text-small text-muted">
          {t("cookie.text")}{" "}
          <LocalizedClientLink
            href="/content/privacybeleid"
            className="underline underline-offset-4 hover:text-ink"
          >{t("cookie.privacyLink")}
          </LocalizedClientLink>
          .
        </p>

        {details && (
          <fieldset className="mt-4 flex flex-col gap-3" data-testid="consent-details">
            <legend className="sr-only">{t("cookie.legend")}</legend>
            <label className="flex min-h-tap items-start gap-3 py-1 text-small">
              <input type="checkbox" checked disabled className="mt-1 h-4 w-4" />
              <span>
                <span className="font-semibold">{t("cookie.functional")}</span>{" "}
                {t("cookie.functionalText")}
              </span>
            </label>
            <label className="flex min-h-tap items-start gap-3 py-1 text-small">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4"
                checked={choice.analytics}
                onChange={(e) => setChoice({ ...choice, analytics: e.target.checked })}
                data-testid="consent-analytics"
              />
              <span>
                <span className="font-semibold">{t("cookie.analytics")}</span>{t("cookie.analyticsText")}
              </span>
            </label>
            <label className="flex min-h-tap items-start gap-3 py-1 text-small">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4"
                checked={choice.marketing}
                onChange={(e) => setChoice({ ...choice, marketing: e.target.checked })}
                data-testid="consent-marketing"
              />
              <span>
                <span className="font-semibold">{t("cookie.marketing")}</span>{t("cookie.marketingText")}
              </span>
            </label>
          </fieldset>
        )}

        <div className="mt-4 flex flex-col gap-2 xsmall:flex-row xsmall:flex-wrap">
          <button type="button" className={btn} onClick={() => decide(CONSENT_ALL)} data-testid="consent-accept">
            {t("cookie.accept")}
          </button>
          <button type="button" className={btn} onClick={() => decide(CONSENT_NONE)} data-testid="consent-reject">
            {t("cookie.reject")}
          </button>
          {details ? (
            <button type="button" className={ghost} onClick={() => decide(choice)} data-testid="consent-save">
              {t("cookie.save")}
            </button>
          ) : (
            <button type="button" className={ghost} onClick={() => setDetails(true)} data-testid="consent-settings">{t("cookie.settings")}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
