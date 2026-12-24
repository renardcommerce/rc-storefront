"use client"

import { useT } from "@lib/i18n/use-t"
import { useRef } from "react"

import { HttpTypes } from "@medusajs/types"
import { useIntersection } from "@lib/hooks/use-in-view"
import { convertToLocale } from "@lib/util/money"
import { getShippingLine } from "@lib/util/shipping"
import CartTotals from "@modules/common/components/cart-totals"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import FreeShippingNotice from "@modules/common/components/free-shipping-notice"
import { buttonClass } from "@modules/common/components/ui/styles"
import CheckoutBar from "@modules/cart/components/checkout-bar"

type SummaryProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const t = useT()
  const href = "/checkout?step=" + getCheckoutStep(cart)
  const buttonRef = useRef<HTMLDivElement>(null)
  const inView = useIntersection(buttonRef, "0px")
  const shippingPending =
    getShippingLine(!!cart.shipping_methods?.length, cart.item_total, 0)
      .kind === "pending"

  return (
    <div className="flex flex-col gap-y-5">
      <h2 className="text-h3 text-ink">{t("cart.summary")}</h2>
      <FreeShippingNotice
        itemTotal={cart.item_total}
        currencyCode={cart.currency_code}
      />
      <DiscountCode cart={cart} />
      <CartTotals totals={cart} />
      <div ref={buttonRef}>
        <LocalizedClientLink
          href={href}
          className={buttonClass("primary", "lg", "w-full")}
          data-testid="checkout-button"
        >
          {t("cart.checkout")}
        </LocalizedClientLink>
      </div>
      <CheckoutBar
        show={inView === false}
        href={href}
        label={shippingPending ? t("cart.totalExShipping") : t("cart.total")}
        total={convertToLocale({
          amount: cart.total ?? 0,
          currency_code: cart.currency_code,
        })}
      />
    </div>
  )
}

export default Summary
