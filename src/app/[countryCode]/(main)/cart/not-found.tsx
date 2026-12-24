import T from "@modules/i18n/t"
import { Metadata } from "next"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import StatusPage, {
  primaryButtonClass,
} from "@modules/common/components/status-page"

export const metadata: Metadata = {
  title: "Winkelwagen niet gevonden | RC Choice",
  description: "Deze winkelwagen bestaat niet (meer).",
}

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      eyebrow={<T k="cart.title" />}
            title={<T k="cart.notFound" />}
      text={<T k="cart.notFoundText" />}
      testId="cart-not-found-page"
    >
      <LocalizedClientLink href="/" className={primaryButtonClass}>
        <T k="common.toHomepage" />
      </LocalizedClientLink>
    </StatusPage>
  )
}
