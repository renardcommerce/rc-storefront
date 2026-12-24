import { getT } from "@lib/i18n/server"
import React from "react"
import { clx } from "@medusajs/ui"

import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

import AccountNav from "../components/account-nav"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const linkClass =
  "inline-flex min-h-tap items-center font-semibold text-ink underline underline-offset-4 hover:text-gold-ink"

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  const t = getT()
  return (
    <div className="flex-1" data-testid="account-page">
      <div className="content-container mx-auto flex h-full max-w-5xl flex-1 flex-col">
        <div
          className={clx(
            "grid grid-cols-1 gap-y-6 py-6 small:gap-x-10 small:py-12",
            customer && "small:grid-cols-[220px_1fr]"
          )}
        >
          {customer && (
            <div>
              <AccountNav customer={customer} />
            </div>
          )}
          <div className="min-w-0 flex-1">{children}</div>
        </div>
        <div className="mb-10 flex flex-col gap-1 rounded-card bg-bone px-5 py-4 small:flex-row small:items-center small:justify-between small:px-8">
          <p className="text-small text-ink">
            <span className="font-semibold">{t("account.questions")}</span>{" "}
            <span className="text-muted">
              {t("account.questionsText")}
            </span>
          </p>
          <div className="flex gap-x-5 text-small">
            <LocalizedClientLink href="/content/faq" className={linkClass}>
              {t("link.faq2")}
            </LocalizedClientLink>
            <LocalizedClientLink href="/content/contact" className={linkClass}>
              {t("checkout.contact")}
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountLayout
