import ResetPasswordForm from "@modules/account/components/password-reset/reset-form"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nieuw wachtwoord instellen",
  robots: { index: false, follow: false },
}

type Props = { searchParams: Promise<{ token?: string; email?: string }> }

export default async function WachtwoordHerstellenPage({ searchParams }: Props) {
  const { token, email } = await searchParams
  return (
    <div className="content-container flex justify-center py-12 small:py-20">
      <ResetPasswordForm token={typeof token === "string" ? token : ""} email={typeof email === "string" ? email : ""} />
    </div>
  )
}
