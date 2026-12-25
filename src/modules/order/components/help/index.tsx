import T from "@modules/i18n/t"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import React from "react"

const linkClass =
  "inline-flex min-h-tap items-center rounded-field font-medium text-ink underline underline-offset-4 hover:text-gold-ink focus-visible:outline-none focus-visible:shadow-focus small:[@media(pointer:fine)]:min-h-0 small:py-1"

/** Hulp-links onder een bestelling (accountdetail en bevestigingspagina). */
const Help = ({ orderNumber }: { orderNumber?: string | number }) => {
  const withdrawHref = orderNumber
    ? `/herroepen?order=${encodeURIComponent(String(orderNumber))}`
    : "/herroepen"

  return (
    <div className="mt-6 border-t border-line pt-6">
      <h2 className="text-h3 text-ink"><T k="order.help" /></h2>
      <ul className="mt-2 flex flex-col text-body">
        <li>
          <LocalizedClientLink href="/content/contact" className={linkClass}>
            <T k="checkout.contact" />
          </LocalizedClientLink>
        </li>
        <li>
          <LocalizedClientLink href="/content/retourneren" className={linkClass}>
            <T k="link.returns2" />
          </LocalizedClientLink>
        </li>
        <li>
          <LocalizedClientLink
            href={withdrawHref}
            className={linkClass}
            data-testid="help-withdrawal-link"
          >
            <T k="order.withdraw14" />
          </LocalizedClientLink>
        </li>
      </ul>
    </div>
  )
}

export default Help
