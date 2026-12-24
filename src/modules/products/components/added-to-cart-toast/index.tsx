"use client"

import { Known } from "@modules/i18n/t"
import { useT } from "@lib/i18n/use-t"
import { Check, X } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

export type AddToCartStatus =
  | { type: "success"; quantity: number }
  | { type: "error"; message: string }
  | null

// Korte melding na "In winkelwagen" (ook zichtbaar op mobiel, waar de
// mini-cart in de header niet beschikbaar is). aria-live: wordt voorgelezen.
const AddedToCartToast = ({
  status,
  productTitle,
  onClose,
}: {
  status: AddToCartStatus
  productTitle: string
  onClose: () => void
}) => {
  const t = useT()

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] z-[60] small:inset-x-auto small:bottom-6 small:right-6 small:top-auto small:w-96"
    >
      {status && (
        <div
          className="pointer-events-auto flex items-start gap-x-3 rounded-card bg-ink p-4 text-paper shadow-card-hover motion-safe:animate-fade-in-top"
          data-testid="add-to-cart-toast"
        >
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-circle bg-paper text-ink">
            {status.type === "success" ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <X size={14} aria-hidden="true" />
            )}
          </span>
          <div className="min-w-0 flex-1 text-sm">
            {status.type === "success" ? (
              <>
                <p className="font-semibold">{t("cart.added")}</p>
                <p className="mt-0.5 truncate text-bone/80">
                  {status.quantity}× {productTitle}
                </p>
                <LocalizedClientLink
                  href="/cart"
                  className="mt-1 inline-flex min-h-tap items-center font-semibold underline underline-offset-4"
                  data-testid="toast-cart-link"
                >
                  {t("cart.view")}
                </LocalizedClientLink>
              </>
            ) : (
              <>
                <p className="font-semibold">{t("cart.addFailed")}</p>
                <p className="mt-0.5 text-bone/80"><Known text={status.message} /></p>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.closeMessage")}
            className="-m-2 flex h-tap w-tap shrink-0 items-center justify-center rounded-full text-bone/80 hover:text-paper focus-visible:outline-none focus-visible:shadow-focus"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}

export default AddedToCartToast
