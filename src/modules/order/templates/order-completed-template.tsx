import { getLang, getT } from "@lib/i18n/server"
import { REVIEW_LANG, reviewRequest, reviewsOn } from "@lib/reviews"
import { cookies as nextCookies } from "next/headers"

import CartTotals from "@modules/common/components/cart-totals"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OnboardingCta from "@modules/order/components/onboarding-cta"
import ReviewOptIn from "@modules/order/components/review-opt-in"
import OrderDetails from "@modules/order/components/order-details"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"
import { gaMeasurementId } from "@lib/analytics/consent"
import { purchaseParams } from "@lib/analytics/events"
import PurchaseEvent from "@modules/analytics/components/purchase-event"

type OrderCompletedTemplateProps = {
  order: HttpTypes.StoreOrder
}

export default async function OrderCompletedTemplate({
  order,
}: OrderCompletedTemplateProps) {
  const t = getT()
  const cookies = await nextCookies()

  const isOnboarding = cookies.get("_medusa_onboarding")?.value === "true"
  const purchase = gaMeasurementId() ? purchaseParams(order) : null
  const reviewLang = REVIEW_LANG[getLang()]
  const review = reviewsOn() && reviewLang ? reviewRequest(order) : null

  return (
    <div className="py-6 min-h-[calc(100vh-64px)]">
      <div className="content-container flex flex-col justify-center items-center gap-y-10 max-w-4xl h-full w-full">
        {isOnboarding && <OnboardingCta orderId={order.id} />}
        {purchase && <PurchaseEvent purchase={purchase} />}
        <div
          className="flex flex-col gap-4 max-w-4xl h-full w-full py-10"
          data-testid="order-complete-container"
        >
          <h1 className="mb-4 flex flex-col gap-y-1 text-h1 text-ink" >
            <span>{t("order.thanks")}</span>
            <span>{t("order.placed")}</span>
          </h1>
          <OrderDetails order={order} />
          {review && reviewLang && <ReviewOptIn request={review} lang={reviewLang} />}
          <h2 className="text-h2">
            {t("cart.summary")}
          </h2>
          <Items order={order} />
          <CartTotals totals={order} />
          <ShippingDetails order={order} />
          <PaymentDetails order={order} />
          <Help orderNumber={order.display_id} />
        </div>
      </div>
    </div>
  )
}
