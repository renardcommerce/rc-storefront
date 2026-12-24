import T from "@modules/i18n/t"
import { Metadata } from "next"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import StatusPage, {
  primaryButtonClass,
  secondaryButtonClass,
} from "@modules/common/components/status-page"

export const metadata: Metadata = {
  title: "Pagina niet gevonden | RC Choice",
  description: "Deze pagina bestaat niet (meer).",
}

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      eyebrow={<T k="checkout.pageNotFound" />}
      title={<T k="checkout.pageGone" />}
      text={<T k="checkout.pageGoneText" />}
      testId="not-found-page"
    >
      <LocalizedClientLink href="/cart" className={primaryButtonClass}>
        <T k="checkout.toCart" />
      </LocalizedClientLink>
      <LocalizedClientLink href="/" className={secondaryButtonClass}>
        <T k="common.toHomepage" />
      </LocalizedClientLink>
    </StatusPage>
  )
}
