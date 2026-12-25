"use client"

import { useT } from "@lib/i18n/use-t"
import { XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import type { Tracking } from "@lib/util/tracking"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OrderDetails from "@modules/order/components/order-details"
import OrderSummary from "@modules/order/components/order-summary"
import ShippingDetails from "@modules/order/components/shipping-details"
import { buttonClass } from "@modules/common/components/ui/styles"
import React from "react"

type OrderDetailsTemplateProps = {
  order: HttpTypes.StoreOrder
  /** true als de bestelling verzonden of bezorgd is en het retourvenster nog open staat */
  returnEligible?: boolean
  tracking?: Tracking[]
}

const OrderDetailsTemplate: React.FC<OrderDetailsTemplateProps> = ({
  order,
  returnEligible = false,
  tracking = [],
}) => {
  const t = useT()
  return (
    <div className="flex flex-col justify-center gap-y-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-2xl-semi">{t("order.details")}</h1>
        <LocalizedClientLink
          href="/account/orders"
          className="inline-flex min-h-tap items-center gap-2 text-muted hover:text-ink"
          data-testid="back-to-overview-button"
        >
          <XMark /> {t("order.backToOverview")}
        </LocalizedClientLink>
      </div>
      <div
        className="flex flex-col gap-4 h-full w-full"
        data-testid="order-details-container"
      >
        <OrderDetails order={order} showStatus tracking={tracking} />
        {order.status !== "canceled" && (
          <div className="flex flex-col gap-3 small:flex-row small:flex-wrap">
            {/* Ontbindingsknop (herroepingsrecht): altijd zichtbaar, de 14 dagen
                controleert de klantenservice bij ontvangst. */}
            <LocalizedClientLink
              href={`/herroepen?order=${encodeURIComponent(String(order.display_id))}`}
              className={buttonClass("primary", "md", "w-full small:w-fit")}
              data-testid="withdrawal-button"
            >
              {t("order.withdrawHere")}
            </LocalizedClientLink>
            {returnEligible && (
              <LocalizedClientLink
                href={`/account/orders/details/${order.id}/retour`}
                className={buttonClass("secondary", "md", "w-full small:w-fit")}
                data-testid="return-button"
              >
                {t("return.register")}
              </LocalizedClientLink>
            )}
          </div>
        )}
        <Items order={order} />
        <ShippingDetails order={order} />
        <OrderSummary order={order} />
        <Help orderNumber={order.display_id} />
      </div>
    </div>
  )
}

export default OrderDetailsTemplate
