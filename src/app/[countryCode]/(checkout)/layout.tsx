import Image from "next/image"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"
import { FREE_SHIPPING_TEXT } from "@lib/util/shipping"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full bg-paper relative small:min-h-screen">
      <div className="h-16 border-b border-line bg-paper">
        <nav className="flex h-full items-center content-container justify-between">
          <LocalizedClientLink
            href="/cart"
            className="-ml-2 flex min-h-tap flex-1 basis-0 items-center gap-x-1 rounded-full px-2 text-small font-medium text-muted hover:text-ink focus-visible:outline-none focus-visible:shadow-focus"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="hidden small:inline">Terug naar winkelwagen</span>
            <span className="small:hidden">Terug</span>
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/"
            className="rounded-field px-1 focus-visible:outline-none focus-visible:shadow-focus"
            data-testid="store-link"
          >
            {/* Origineel logo, onbewerkt (zelfde bestand als de header) */}
            <Image
              src="/rc-choice-logo.png"
              alt="RC Choice"
              width={1877}
              height={1967}
              priority
              sizes="42px"
              className="h-11 w-auto"
            />
          </LocalizedClientLink>
          <div className="flex-1 basis-0" />
        </nav>
      </div>
      <div className="relative" data-testid="checkout-container">
        {children}
      </div>
      <p className="content-container pb-8 text-center text-small text-muted">
        {FREE_SHIPPING_TEXT} · Alle prijzen incl. btw
      </p>
    </div>
  )
}
