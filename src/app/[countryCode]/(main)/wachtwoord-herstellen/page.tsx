import { setMarket } from "@lib/i18n/server"
import { translatorFor } from "@lib/i18n"
import ResetPasswordForm from "@modules/account/components/password-reset/reset-form"
import { Metadata } from "next"

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const t = translatorFor((await props.params).countryCode)
  return {
    title: t("account.newPasswordTitle"),
    robots: { index: false, follow: false },
  }
}

type Props = {
  params: Promise<{ countryCode: string }>
  searchParams: Promise<{ token?: string; email?: string }>
}

export default async function WachtwoordHerstellenPage({ params, searchParams }: Props) {
  setMarket((await params).countryCode)
  const { token, email } = await searchParams
  return (
    <div className="content-container flex justify-center py-12 small:py-20">
      <ResetPasswordForm token={typeof token === "string" ? token : ""} email={typeof email === "string" ? email : ""} />
    </div>
  )
}
