import { setMarket } from "@lib/i18n/server"
import { translatorFor } from "@lib/i18n"
import { Metadata } from "next"

import Overview from "@modules/account/components/overview"
import { notFound } from "next/navigation"
import { retrieveCustomer } from "@lib/data/customer"
import { listOrders } from "@lib/data/orders"

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const t = translatorFor((await props.params).countryCode)
  return {
    title: t("account.title"),
    description: t("account.activity"),
  }
}

export default async function OverviewTemplate(props: {
  params: Promise<{ countryCode: string }>
}) {
  setMarket((await props.params).countryCode)
  const customer = await retrieveCustomer().catch(() => null)
  const orders = (await listOrders().catch(() => null)) || null

  if (!customer) {
    notFound()
  }

  return <Overview customer={customer} orders={orders} />
}
