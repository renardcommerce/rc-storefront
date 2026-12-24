import { useT } from "@lib/i18n/use-t"
import { convertToLocale } from "@lib/util/money"
import { getDisplayTotals } from "@lib/util/shipping"
import { HttpTypes } from "@medusajs/types"
import { orderDisplayTotal } from "@lib/util/order-display"

type OrderSummaryProps = {
  order: HttpTypes.StoreOrder
}

const OrderSummary = ({ order }: OrderSummaryProps) => {
  const t = useT()
  const getAmount = (amount?: number | null) => {
    if (!amount) {
      return
    }

    return convertToLocale({
      amount,
      currency_code: order.currency_code,
    })
  }

  // Incl. btw en onderling sluitend, zelfde berekening als cart-totals.
  // Geannuleerd: Medusa zet total op 0 (creditregel); toon het betaalde bedrag.
  const display = getDisplayTotals({ ...order, total: orderDisplayTotal(order) })

  return (
    <div>
      <h2 className="text-base-semi">{t("order.overview")}</h2>
      <div className="text-small-regular text-ink my-2">
        <div className="flex items-center justify-between text-base-regular text-ink mb-2">
          <span>{t("order.subtotalTax")}</span>
          <span>{getAmount(display.subtotal)}</span>
        </div>
        <div className="flex flex-col gap-y-1">
          {display.discount > 0 && (
            <div className="flex items-center justify-between">
              <span>{t("cart.discount")}</span>
              <span>- {getAmount(display.discount)}</span>
            </div>
          )}
          {order.gift_card_total > 0 && (
            <div className="flex items-center justify-between">
              <span>{t("cart.discount")}</span>
              <span>- {getAmount(order.gift_card_total)}</span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span>{t("order.shippingTax")}</span>
            <span>
              {convertToLocale({
                amount: display.shipping,
                currency_code: order.currency_code,
              })}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>{t("order.ofWhichTax")}</span>
            <span>{getAmount(order.tax_total)}</span>
          </div>
        </div>
        <div className="h-px w-full border-b border-line border-dashed my-4" />
        <div className="flex items-center justify-between text-base-regular text-ink mb-2">
          <span>{t("cart.total")}</span>
          <span>{getAmount(display.total)}</span>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary
