"use client"

import { useT } from "@lib/i18n/use-t"
import { Heading, Text, clx } from "@medusajs/ui"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PaymentButton from "../payment-button"
import { useSearchParams } from "next/navigation"
import { hasFullShippingAddress } from "@lib/util/cart-address"

const Review = ({ cart }: { cart: any }) => {
  const t = useT()
  const searchParams = useSearchParams()

  const isOpen = searchParams.get("step") === "review"

  const paidByGiftcard =
    cart?.gift_cards && cart?.gift_cards?.length > 0 && cart?.total === 0

  const previousStepsCompleted =
    hasFullShippingAddress(cart) &&
    cart.shipping_methods.length > 0 &&
    (cart.payment_collection || paidByGiftcard)

  return (
    <div className="rounded-card bg-surface p-5 ring-1 ring-inset ring-line small:p-8">
      <div className="flex flex-row items-center justify-between mb-6">
        <Heading
          level="h2"
          className={clx(
            "flex flex-row items-baseline gap-x-2 text-h3",
            !isOpen ? "pointer-events-none select-none text-muted" : "text-ink"
          )}
        >
          <span className="mr-1 text-muted">4.</span>{t("checkout.review")}
        </Heading>
      </div>
      {isOpen && previousStepsCompleted && (
        <>
          <div className="flex items-start gap-x-1 w-full mb-6">
            <div className="w-full">
              <Text className="txt-medium-plus text-ui-fg-base mb-1">
                {/* De zin noemt de knop letterlijk: zelfde tekst als in PaymentButton. */}
                {t("checkout.agree1", { knop: t("checkout.payAndOrder") })}{" "}
                <LocalizedClientLink
                  href="/content/algemene-voorwaarden"
                  className="underline"
                  target="_blank"
                >
                  {t("checkout.terms")}
                </LocalizedClientLink>{" "}
                {t("checkout.agree2")}{" "}
                <LocalizedClientLink
                  href="/content/retourneren"
                  className="underline"
                  target="_blank"
                >
                  {t("checkout.returnPolicy")}
                </LocalizedClientLink>{" "}
                {t("checkout.agree3")}{" "}
                <LocalizedClientLink
                  href="/content/privacybeleid"
                  className="underline"
                  target="_blank"
                >
                  {t("checkout.privacy")}
                </LocalizedClientLink>{" "}
                {t("checkout.agree4")}
              </Text>
            </div>
          </div>
          <PaymentButton cart={cart} data-testid="submit-order-button" />
        </>
      )}
    </div>
  )
}

export default Review
