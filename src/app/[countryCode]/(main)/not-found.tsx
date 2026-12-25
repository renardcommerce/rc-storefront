import LocalTitle from "@modules/i18n/local-title"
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
      eyebrow={<T k="notFound.eyebrow" />}
      title={<T k="notFound.title" />}
      text={<T k="notFound.text" />}
      testId="not-found-page"
    >
      <LocalTitle k="notFound.eyebrow" />
      <LocalizedClientLink href="/store" className={primaryButtonClass}><T k="nav.allProducts" />
      </LocalizedClientLink>
      <LocalizedClientLink href="/" className={secondaryButtonClass}>
        <T k="common.toHome" />
      </LocalizedClientLink>
    </StatusPage>
  )
}
