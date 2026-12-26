"use client"

import { useState } from "react"

import type { ReviewRequest } from "@lib/reviews"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { buttonClass } from "@modules/common/components/ui/styles"
import { useT } from "@lib/i18n/use-t"

type Gapi = {
  load: (name: string, done: () => void) => void
  surveyoptin: { render: (r: ReviewRequest & { opt_in_style: string }) => void }
}
type GoogleWindow = Window & { gapi?: Gapi; ___gcfg?: { lang: string }; rcReviewOptIn?: () => void }

/**
 * Vraag om een beoordeling via Google. Het venster van Google krijgt bij het openen meteen het
 * bestelnummer en kan cookies lezen; de overige gegevens geven we aan het script van Google. Daarom
 * laden we pas iets van Google nadat de klant zelf op de knop klikt.
 */
export default function ReviewOptIn({ request, lang }: { request: ReviewRequest; lang: string }) {
  const t = useT()
  const [state, setState] = useState<"idle" | "loading" | "open" | "error">("idle")

  const open = () => {
    setState("loading")
    const w = window as GoogleWindow
    w.___gcfg = { lang }
    w.rcReviewOptIn = () =>
      w.gapi?.load("surveyoptin", () => {
        w.gapi?.surveyoptin.render({ ...request, opt_in_style: "CENTER_DIALOG" })
        setState("open")
      })
    const s = document.createElement("script")
    s.async = true
    s.src = "https://apis.google.com/js/platform.js?onload=rcReviewOptIn"
    s.onerror = () => {
      s.remove()
      setState("error")
    }
    document.head.appendChild(s)
  }

  return (
    <section
      aria-labelledby="review-title"
      className="rounded-card bg-surface p-5 ring-1 ring-inset ring-line small:p-6"
      data-testid="review-opt-in"
    >
      <h2 id="review-title" className="text-h3 text-ink">{t("review.title")}</h2>
      <p className="mt-2 text-body text-ink">{t("review.text")}</p>
      <p className="mt-2 text-small text-muted">
        {t("review.data")}{" "}
        <LocalizedClientLink
          href="/content/privacybeleid"
          className="rounded-field underline underline-offset-4 hover:text-ink focus-visible:outline-none focus-visible:shadow-focus"
        >
          {t("link.privacy")}
        </LocalizedClientLink>
      </p>
      {state !== "open" && (
        <button
          type="button"
          onClick={open}
          disabled={state === "loading"}
          className={buttonClass("secondary", "md", "mt-4 w-full min-[640px]:w-fit")}
          data-testid="review-button"
        >
          {t("review.button")}
        </button>
      )}
      <p role="status" className="mt-2 text-small text-muted empty:hidden">
        {state === "error" ? t("review.error") : ""}
      </p>
    </section>
  )
}
