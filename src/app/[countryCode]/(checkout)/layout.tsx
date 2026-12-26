import { getT, setMarket } from "@lib/i18n/server"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"
import RcLogo from "@modules/common/components/rc-logo"
import DeliveryNotice from "@modules/layout/components/delivery-notice"
import { FREE_SHIPPING_THRESHOLD } from "@lib/util/shipping"

export default async function CheckoutLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ countryCode: string }>
}) {
  setMarket((await params).countryCode)
  const t = getT()
  return (
    <div className="w-full bg-paper relative small:min-h-screen">
      <div className="h-[3.75rem] border-b border-line bg-paper small:h-20">
        <nav className="flex h-full items-center content-container justify-between">
          <LocalizedClientLink
            href="/cart"
            className="-ml-2 flex min-h-tap flex-1 basis-0 items-center gap-x-1 rounded-full px-2 text-small font-medium text-muted hover:text-ink focus-visible:outline-none focus-visible:shadow-focus"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="hidden small:inline">{t("checkout.backToCart")}</span>
            <span className="small:hidden">{t("checkout.back")}</span>
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/"
            className="block rounded-field px-1 focus-visible:outline-none focus-visible:shadow-focus"
            data-testid="store-link"
          >
            <RcLogo />
          </LocalizedClientLink>
          <div className="flex-1 basis-0" />
        </nav>
      </div>
      <DeliveryNotice />
      <div className="relative" data-testid="checkout-container">
        {children}
      </div>
      <p className="content-container pb-8 text-center text-small text-muted">
        {t("nav.freeShipping", { bedrag: FREE_SHIPPING_THRESHOLD })} {t("checkout.pricesInclTax")}
      </p>
    </div>
  )
}
