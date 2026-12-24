import { getT, setMarket } from "@lib/i18n/server"
import { translatorFor } from "@lib/i18n"
import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const t = translatorFor((await props.params).countryCode)
  return {
    title: t("checkout.title"),
  }
}

export default async function Checkout(props: {
  params: Promise<{ countryCode: string }>
}) {
  setMarket((await props.params).countryCode)
  const t = getT()
  const cart = await retrieveCart()

  if (!cart) {
    return notFound()
  }

  const customer = await retrieveCustomer()

  return (
    <div className="grid grid-cols-1 small:grid-cols-[minmax(0,1fr)_400px] content-container gap-y-6 small:gap-x-10 py-8 small:py-12">
      <h1 className="sr-only">{t("checkout.title")}</h1>
      <PaymentWrapper cart={cart}>
        <CheckoutForm cart={cart} customer={customer} />
      </PaymentWrapper>
      <CheckoutSummary cart={cart} />
    </div>
  )
}
