"use client"

import { useT } from "@lib/i18n/use-t"
import { clx } from "@medusajs/ui"
import { useEffect } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { buttonClass } from "@modules/common/components/ui/styles"

/**
 * Mobiel: vaste balk onderin met totaal + "Naar afrekenen" zodra de knop in
 * het overzicht uit beeld is (lange winkelwagen). Desktop: niet nodig, het
 * overzicht staat daar sticky naast de artikelen.
 */
const CheckoutBar = ({
  show,
  href,
  label,
  total,
}: {
  show: boolean
  href: string
  label: string
  total: string
}) => {
  const t = useT()
  // Ruimte onderaan de pagina zodat de balk niets afdekt (zie globals.css).
  useEffect(() => {
    document.body.classList.add("has-buy-bar")
    return () => document.body.classList.remove("has-buy-bar")
  }, [])

  return (
    <div
      className={clx(
        "fixed inset-x-0 bottom-0 z-50 transition duration-200 ease-out motion-reduce:transition-none small:hidden",
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      )}
      inert={!show}
      aria-hidden={!show}
      data-testid="checkout-bar"
    >
      <div className="flex w-full items-center gap-3 border-t border-line bg-surface/95 px-gutter pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgb(17_19_23/0.06)] backdrop-blur">
        <div className="min-w-0 flex-1">
          <p className="truncate text-small text-muted">{label}</p>
          <p className="text-h3 text-ink">{total}</p>
        </div>
        <LocalizedClientLink
          href={href}
          className={buttonClass("primary", "lg", "shrink-0")}
          tabIndex={show ? undefined : -1}
        >
          {t("cart.checkout")}
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default CheckoutBar
