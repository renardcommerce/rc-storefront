import { setMarket } from "@lib/i18n/server"
import { translatorFor } from "@lib/i18n"
import { Metadata } from "next"

import { titleWithBrand } from "@lib/util/brand"
import LoginTemplate from "@modules/account/templates/login-template"

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const t = translatorFor((await props.params).countryCode)
  return {
    title: titleWithBrand(t("account.logIn")),
    description: t("account.logInMeta"),
  }
}

export default async function Login(props: {
  params: Promise<{ countryCode: string }>
}) {
  setMarket((await props.params).countryCode)
  return <LoginTemplate />
}
