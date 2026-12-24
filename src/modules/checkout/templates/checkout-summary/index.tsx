"use client"

import { useT } from "@lib/i18n/use-t"
import { clx } from "@medusajs/ui"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

import { convertToLocale } from "@lib/util/money"
import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"

/**
 * Desktop: vast overzicht rechts. Mobiel: bovenaan ingeklapt met aantal en
 * totaal, zodat je niet eerst het hele formulier door hoeft om te zien wat
 * je afrekent.
 */
const CheckoutSummary = ({ cart }: { cart: any }) => {
  const t = useT()
  const [open, setOpen] = useState(false)
  const count: number =
    cart.items?.reduce(
      (n: number, i: { quantity: number }) => n + i.quantity,
      0
    ) ?? 0

  return (
    <div className="order-first self-start small:order-none small:sticky small:top-8">
      <div className="rounded-card bg-surface ring-1 ring-inset ring-line">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="checkout-summary-body"
          className="flex min-h-tap w-full items-center justify-between gap-3 rounded-card px-5 py-3 text-left focus-visible:outline-none focus-visible:shadow-focus small:hidden"
          data-testid="checkout-summary-toggle"
        >
          <span className="text-small font-medium text-ink">
            {open ? t("checkout.hide") : t("checkout.show")} {t("checkout.orderCount")}{count})
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={clx(
                "ml-1 inline align-[-3px] transition-transform",
                open && "rotate-180"
              )}
            />
          </span>
          <span className="text-body font-semibold text-ink">
            {convertToLocale({
              amount: cart.total ?? 0,
              currency_code: cart.currency_code,
            })}
          </span>
        </button>
        <div
          id="checkout-summary-body"
          className={clx(
            "flex-col gap-y-5 border-t border-line p-5 small:flex small:border-t-0 small:p-8",
            open ? "flex" : "hidden"
          )}
        >
          <h2 className="hidden text-h3 text-ink small:block">
            {t("checkout.inCart")}
          </h2>
          <ItemsPreviewTemplate cart={cart} />
          <DiscountCode cart={cart} />
          <div className="h-px w-full bg-line" />
          <CartTotals totals={cart} pendingShippingText={t("checkout.toChoose")} />
        </div>
      </div>
    </div>
  )
}

export default CheckoutSummary
