"use client"

import { useT } from "@lib/i18n/use-t"
import { useEffect } from "react"

import StatusPage, {
  primaryButtonClass,
  secondaryButtonClass,
} from "@modules/common/components/status-page"

// Foutpagina voor error.tsx / global-error.tsx. Toont nooit de foutmelding zelf
// (kan interne details bevatten), alleen de digest-code voor in de serverlog.
const ErrorView = ({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) => {
  const t = useT()

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <StatusPage
      eyebrow={t("error.eyebrow")}
      title={t("error.title")}
      text={t("error.text")}
      testId="error-page"
    >
      <button
        type="button"
        onClick={() => reset()}
        className={primaryButtonClass}
        data-testid="error-retry"
      >
        {t("common.retry")}
      </button>
      {/* gewone link (volledige herlaadbeurt): de middleware kiest de regio */}
      <a href="/" className={secondaryButtonClass}>
        {t("common.toHome")}
      </a>
      {error.digest && (
        <p className="mt-2 w-full text-xs text-grey-60">
          {t("error.code")} {error.digest}
        </p>
      )}
    </StatusPage>
  )
}

export default ErrorView
