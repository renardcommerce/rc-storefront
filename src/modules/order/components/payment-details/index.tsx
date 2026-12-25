import { Known } from "@modules/i18n/t"
import { DATE_LOCALES } from "@lib/i18n/markets"
import { getLang, getT } from "@lib/i18n/server"
import { Container, Text } from "@medusajs/ui"

import { isStripeLike, paymentInfoMap } from "@lib/constants"
import Divider from "@modules/common/components/divider"
import { convertToLocale } from "@lib/util/money"
import { SHOP_TIME_ZONE } from "@lib/util/order-display"
import { HttpTypes } from "@medusajs/types"

type PaymentDetailsProps = {
  order: HttpTypes.StoreOrder
}

const PaymentDetails = ({ order }: PaymentDetailsProps) => {
  const t = getT()
  const payment = order.payment_collections?.[0].payments?.[0]

  return (
    <div>
      <h2 className="my-6 text-h2">
        {t("checkout.payment")}
      </h2>
      <div>
        {payment && (
          <div className="flex w-full flex-wrap items-start gap-x-8 gap-y-3">
            <div className="flex flex-col">
              <Text className="txt-medium-plus text-ink mb-1">
                {t("checkout.paymentMethod")}
              </Text>
              <Text
                className="txt-medium text-muted"
                data-testid="payment-method"
              >
                <Known text={paymentInfoMap[payment.provider_id].title} />
              </Text>
            </div>
            <div className="flex flex-col">
              <Text className="txt-medium-plus text-ink mb-1">
                {t("checkout.paymentDetails")}
              </Text>
              <div className="flex gap-2 txt-medium text-muted items-center">
                <Container className="flex items-center h-7 w-fit p-2 bg-ui-button-neutral-hover">
                  {paymentInfoMap[payment.provider_id].icon}
                </Container>
                <Text data-testid="payment-amount">
                  {isStripeLike(payment.provider_id) && payment.data?.card_last4
                    ? `**** **** **** ${payment.data.card_last4}`
                    : t("order.paidOn", {
                        bedrag: convertToLocale({
                          amount: payment.amount,
                          currency_code: order.currency_code,
                        }),
                        datum: new Date(payment.created_at ?? "").toLocaleString(DATE_LOCALES[getLang()], { timeZone: SHOP_TIME_ZONE, dateStyle: "short", timeStyle: "short" }),
                      })}
                </Text>
              </div>
            </div>
          </div>
        )}
      </div>

      <Divider className="mt-8" />
    </div>
  )
}

export default PaymentDetails
