import { setMarket } from "@lib/i18n/server"
import { translatorFor } from "@lib/i18n"
import RequestResetForm from "@modules/account/components/password-reset/request-form"
import { Metadata } from "next"

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const t = translatorFor((await props.params).countryCode)
  return {
    title: t("account.forgotTitle"),
    robots: { index: false, follow: false },
  }
}

export default async function WachtwoordVergetenPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  setMarket((await props.params).countryCode)
  return (
    <div className="content-container flex justify-center py-12 small:py-20">
      <RequestResetForm />
    </div>
  )
}
