import RequestResetForm from "@modules/account/components/password-reset/request-form"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Wachtwoord vergeten",
  robots: { index: false, follow: false },
}

export default function WachtwoordVergetenPage() {
  return (
    <div className="content-container flex justify-center py-12 small:py-20">
      <RequestResetForm />
    </div>
  )
}
