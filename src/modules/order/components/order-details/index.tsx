import T, { Known, OrderDate } from "@modules/i18n/t"
import { HttpTypes } from "@medusajs/types"
import { formatStatus, orderStatusLabel } from "@lib/util/order-status"
import type { Tracking } from "@lib/util/tracking"
import { Text } from "@medusajs/ui"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
  tracking?: Tracking[]
}

const OrderDetails = ({ order, showStatus, tracking = [] }: OrderDetailsProps) => {
  return (
    <div>
      <Text>
        <T k="order.confirmationSent" />{" "}
        <span
          className="text-ui-fg-medium-plus font-semibold"
          data-testid="order-email"
        >
          {order.email}
        </span>
        .
      </Text>
      <Text className="mt-2">
        <T k="order.dateColon" />{" "}
        <span data-testid="order-date">
          <OrderDate value={order.created_at} />
        </span>
      </Text>
      <Text className="mt-2 text-ui-fg-interactive">
        <T k="order.numberColon" /> <span data-testid="order-id">{order.display_id}</span>
      </Text>

      <div className="flex items-center text-compact-small gap-x-4 mt-4">
        {showStatus && (
          <>
            <Text>
              <T k="order.statusColon" />{" "}
              <span className="text-muted " data-testid="order-status">
                <Known text={orderStatusLabel(order)} />
              </span>
            </Text>
            <Text>
              <T k="order.paymentStatus" />{" "}
              <span
                className="text-muted "
                data-testid="order-payment-status"
              >
                <Known text={formatStatus(order.payment_status)} />
              </span>
            </Text>
          </>
        )}
      </div>
      {tracking.length > 0 && (
        <Text className="mt-2" data-testid="order-tracking">
          <T k="order.tracking" />{" "}
          {tracking.map((tr, i) => (
            <span key={tr.number}>
              {i > 0 && ", "}
              {tr.url ? (
                <a
                  href={tr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 font-semibold text-ink underline underline-offset-4"
                >
                  {tr.number}
                </a>
              ) : (
                <span className="font-semibold">{tr.number}</span>
              )}
            </span>
          ))}
        </Text>
      )}
    </div>
  )
}

export default OrderDetails
