import { getT, setMarket } from "@lib/i18n/server"
import { translatorFor } from "@lib/i18n"
import { Metadata } from "next"
import { notFound } from "next/navigation"

import AddressBook from "@modules/account/components/address-book"

import { getRegion } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const t = translatorFor((await props.params).countryCode)
  return {
    title: t("account.addresses"),
    description: t("account.addressesMeta"),
  }
}

export default async function Addresses(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  setMarket(params.countryCode)
  const t = getT()
  const { countryCode } = params
  const customer = await retrieveCustomer()
  const region = await getRegion(countryCode)

  if (!customer || !region) {
    notFound()
  }

  return (
    <div className="w-full" data-testid="addresses-page-wrapper">
      <div className="mb-8 flex flex-col gap-y-4">
        <h1 className="text-2xl-semi">{t("account.shippingAddresses")}</h1>
        <p className="text-base-regular">
          {t("account.addressesText")}
        </p>
      </div>
      <AddressBook customer={customer} region={region} />
    </div>
  )
}
