import { Known, OrderDate } from "@modules/i18n/t"
import { useT } from "@lib/i18n/use-t"
import { buttonClass } from "@modules/common/components/ui/styles"
import { useMemo } from "react"

import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import {  orderDisplayTotal,
  orderListStatus,
} from "@lib/util/order-display"

type OrderCardProps = {
  order: HttpTypes.StoreOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const t = useT()
  const numberOfLines = useMemo(() => {
    return (
      order.items?.reduce((acc, item) => {
        return acc + item.quantity
      }, 0) ?? 0
    )
  }, [order])

  const numberOfProducts = useMemo(() => {
    return order.items?.length ?? 0
  }, [order])

  return (
    <div className="flex flex-col" data-testid="order-card">
      <div className="uppercase text-h3 text-ink mb-1">
        #<span data-testid="order-display-id">{order.display_id}</span>
      </div>
      <div className="flex flex-wrap items-center gap-y-1 divide-x divide-line text-small-regular text-ink">
        <span className="pr-2 whitespace-nowrap" data-testid="order-created-at">
          <OrderDate value={order.created_at} />
        </span>
        <span className="px-2 whitespace-nowrap" data-testid="order-amount">
          {convertToLocale({
            amount: orderDisplayTotal(order),
            currency_code: order.currency_code,
          })}
        </span>
        <span className="px-2 whitespace-nowrap">{t(numberOfLines > 1 ? "cart.itemMany" : "cart.itemOne", { aantal: numberOfLines })}</span>
        <span className="pl-2" data-testid="order-card-status">
          <Known text={orderListStatus(order)} />
        </span>
      </div>
      <div className="grid grid-cols-2 small:grid-cols-4 gap-4 my-4">
        {order.items?.slice(0, 3).map((i) => {
          return (
            <div
              key={i.id}
              className="flex flex-col gap-y-2"
              data-testid="order-item"
            >
              <Thumbnail thumbnail={i.thumbnail} images={[]} size="square" />
              <div className="flex items-center text-small-regular text-ink">
                <span
                  className="text-ink font-semibold"
                  data-testid="item-title"
                >
                  {i.title}
                </span>
                <span className="ml-2">x</span>
                <span data-testid="item-quantity">{i.quantity}</span>
              </div>
            </div>
          )
        })}
        {numberOfProducts > 3 && (
          <div className="w-full h-full flex flex-col items-center justify-center">
            <span className="text-small-regular text-ink">
              + {numberOfProducts - 3}
            </span>
            <span className="text-small-regular text-ink">
              {numberOfProducts - 3 === 1 ? t("account.otherProduct") : t("account.otherProducts")}
            </span>
          </div>
        )}
      </div>
      <div className="flex justify-end">
        <LocalizedClientLink
          href={`/account/orders/details/${order.id}`}
          className={buttonClass("secondary")}
          data-testid="order-details-link"
        >
          {t("account.viewDetails")}
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default OrderCard
