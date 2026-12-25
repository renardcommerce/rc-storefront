"use client"

import { useT } from "@lib/i18n/use-t"
import { clx } from "@medusajs/ui"
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  LogOut,
  MapPin,
  Package,
  User,
} from "lucide-react"
import { useParams, usePathname } from "next/navigation"

import { signout } from "@lib/data/customer"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const LINKS = [
  {
    href: "/account",
    label: "account.overview",
    icon: LayoutGrid,
    testId: "overview-link",
  },
  {
    href: "/account/orders",
    label: "account.orders",
    icon: Package,
    testId: "orders-link",
  },
  {
    href: "/account/profile",
    label: "account.profile",
    icon: User,
    testId: "profile-link",
  },
  {
    href: "/account/addresses",
    label: "account.addresses",
    icon: MapPin,
    testId: "addresses-link",
  },
] as const

const rowClass =
  "flex min-h-[3.25rem] w-full items-center justify-between gap-3 px-4 text-body text-ink transition-colors hover:bg-bone focus-visible:outline-none focus-visible:shadow-focus"

const AccountNav = ({
  customer,
}: {
  customer: HttpTypes.StoreCustomer | null
}) => {
  const t = useT()
  const route = usePathname()
  const { countryCode } = useParams() as { countryCode: string }
  const current = route.split(`/${countryCode}`)[1] || "/"

  const handleLogout = async () => {
    await signout(countryCode)
  }

  return (
    <div>
      {/* Mobiel: op de overzichtspagina een lijst, elders een terug-link */}
      <div className="small:hidden" data-testid="mobile-account-nav">
        {current !== "/account" ? (
          <LocalizedClientLink
            href="/account"
            className="-ml-2 inline-flex min-h-tap items-center gap-x-1 rounded-full px-2 text-small font-medium text-muted hover:text-ink"
            data-testid="account-main-link"
          >
            <ChevronLeft size={16} aria-hidden="true" />
            {t("account.mine")}
          </LocalizedClientLink>
        ) : (
          <>
            <p className="eyebrow mb-2">{t("account.mine")}</p>
            <h1 className="mb-4 text-h1 text-ink">
              {t("account.hello")} {customer?.first_name}
            </h1>
            <ul className="divide-y divide-line overflow-hidden rounded-card bg-surface ring-1 ring-inset ring-line">
              {LINKS.slice(1).map(({ href, label, icon: Icon, testId }) => (
                <li key={href}>
                  <LocalizedClientLink
                    href={href}
                    className={rowClass}
                    data-testid={testId}
                  >
                    <span className="flex items-center gap-x-3">
                      <Icon
                        size={20}
                        aria-hidden="true"
                        className="text-muted"
                      />
                      {t(label)}
                    </span>
                    <ChevronRight
                      size={18}
                      aria-hidden="true"
                      className="text-muted"
                    />
                  </LocalizedClientLink>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className={rowClass}
                  onClick={handleLogout}
                  data-testid="logout-button"
                >
                  <span className="flex items-center gap-x-3">
                    <LogOut
                      size={20}
                      aria-hidden="true"
                      className="text-muted"
                    />
                    {t("account.logOut")}
                  </span>
                </button>
              </li>
            </ul>
          </>
        )}
      </div>

      {/* Desktop: vaste zijnavigatie */}
      <nav
        className="hidden small:block"
        aria-label={t("account.mine")}
        data-testid="account-nav"
      >
        <p className="eyebrow mb-3">{t("account.mine")}</p>
        <ul className="flex flex-col gap-y-1">
          {LINKS.map(({ href, label, icon: Icon, testId }) => {
            const active = current === href
            return (
              <li key={href}>
                <LocalizedClientLink
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={clx(
                    "flex min-h-tap items-center gap-x-3 rounded-field px-3 text-small font-medium transition-colors focus-visible:outline-none focus-visible:shadow-focus",
                    active
                      ? "bg-bone text-ink"
                      : "text-muted hover:bg-bone hover:text-ink"
                  )}
                  data-testid={testId}
                >
                  <Icon size={18} aria-hidden="true" />
                  {t(label)}
                </LocalizedClientLink>
              </li>
            )
          })}
          <li className="mt-2 border-t border-line pt-2">
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-tap w-full items-center gap-x-3 rounded-field px-3 text-small font-medium text-muted transition-colors hover:bg-bone hover:text-ink focus-visible:outline-none focus-visible:shadow-focus"
              data-testid="logout-button"
            >
              <LogOut size={18} aria-hidden="true" />
              {t("account.logOut")}
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default AccountNav
