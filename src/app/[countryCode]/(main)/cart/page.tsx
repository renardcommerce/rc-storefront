import { setMarket } from "@lib/i18n/server"
import { translatorFor } from "@lib/i18n"
import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import CartTemplate from "@modules/cart/templates"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const t = translatorFor((await props.params).countryCode)
  return {
    title: t("cart.title"),
    description: t("cart.viewMeta"),
  }
}

export default async function Cart(props: {
  params: Promise<{ countryCode: string }>
}) {
  setMarket((await props.params).countryCode)
  const cart = await retrieveCart().catch((error) => {
    console.error(error)
    return notFound()
  })

  const customer = await retrieveCustomer()

  return <CartTemplate cart={cart} customer={customer} />
}
