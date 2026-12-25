import { setMarket } from "@lib/i18n/server"
import { translatorFor } from "@lib/i18n"
import { retrieveOrder, retrieveOrderTracking } from "@lib/data/orders"
import { retrieveReturnOrder } from "@lib/data/returns"
import OrderDetailsTemplate from "@modules/order/templates/order-details-template"
import { Metadata } from "next"
import { notFound } from "next/navigation"

type Props = {
  params: Promise<{ id: string; countryCode: string }>
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const t = translatorFor(params.countryCode)
  const order = await retrieveOrder(params.id).catch(() => null)

  if (!order) {
    notFound()
  }

  return {
    title: `${t("order.hash")}${order.display_id}`,
    description: t("order.viewMeta"),
  }
}

export default async function OrderDetailPage(props: Props) {
  setMarket((await props.params).countryCode)
  const params = await props.params
  const order = await retrieveOrder(params.id).catch(() => null)

  if (!order) {
    notFound()
  }

  const [returnEligible, tracking] = await Promise.all([
    retrieveReturnOrder(params.id)
      .then((r) => !!r?.eligible)
      .catch(() => false),
    retrieveOrderTracking(params.id),
  ])

  return <OrderDetailsTemplate order={order} returnEligible={returnEligible} tracking={tracking} />
}
