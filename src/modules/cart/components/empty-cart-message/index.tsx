import { getT } from "@lib/i18n/server"
import { ArrowRight, ShoppingBag } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { buttonClass } from "@modules/common/components/ui/styles"

const EmptyCartMessage = () => {
  const t = getT()
  return (
    <div
      className="mx-auto flex max-w-xl flex-col items-center rounded-card bg-surface px-6 py-14 text-center ring-1 ring-inset ring-line small:py-24"
      data-testid="empty-cart-message"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-bone">
        <ShoppingBag size={28} className="text-ink" aria-hidden="true" />
      </span>
      <p className="eyebrow mt-6">{t("cart.title")}</p>
      <h1 className="mt-2 text-h1 text-ink">{t("cart.emptyTitle")}</h1>
      <p className="mt-3 max-w-sm text-body text-muted">
        {t("cart.emptyText")}
      </p>
      <LocalizedClientLink
        href="/store"
        className={buttonClass("primary", "lg", "mt-8")}
        data-testid="empty-cart-link"
      >
        {t("shop.viewAll")}
        <ArrowRight size={18} aria-hidden="true" />
      </LocalizedClientLink>
    </div>
  )
}

export default EmptyCartMessage
