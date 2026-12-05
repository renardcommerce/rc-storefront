"use client"

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react"
import { ChevronRight, Menu, X } from "lucide-react"
import { useParams, usePathname } from "next/navigation"
import { useEffect, useState, useTransition } from "react"
import ReactCountryFlag from "react-country-flag"

import { updateRegion } from "@lib/data/cart"
import { CHECKOUT_COUNTRIES, FREE_SHIPPING_TEXT } from "@lib/util/shipping"
import { HttpTypes } from "@medusajs/types"
import { clx } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { navIconClass } from "@modules/layout/components/nav-styles"

type MenuCategory = { id: string; name: string; handle: string }

type SideMenuProps = {
  categories?: MenuCategory[]
  regions: HttpTypes.StoreRegion[] | null
}

const shopLinks = [{ name: "Alle producten", href: "/store" }]

const serviceLinks = [
  { name: "Mijn account", href: "/account" },
  { name: "Winkelwagen", href: "/cart" },
  { name: "Veelgestelde vragen", href: "/content/faq" },
  { name: "Verzending & levering", href: "/content/verzending" },
  { name: "Retourneren", href: "/content/retourneren" },
  { name: "Bestelling ontbinden", href: "/herroepen" },
  { name: "Contact", href: "/content/contact" },
]

const rowClass =
  "flex min-h-[3.25rem] items-center justify-between gap-3 rounded-field px-3 -mx-3 " +
  "text-body font-medium text-ink hover:bg-bone focus-visible:outline-none focus-visible:shadow-focus"

// Mobiel menu: schuift van rechts in, focus blijft binnen het paneel en
// Escape of een tik naast het paneel sluit het.
const SideMenu = ({ regions, categories = [] }: SideMenuProps) => {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Na navigeren het menu sluiten (ook bij terug-knop).
  useEffect(() => setOpen(false), [pathname])

  const close = () => setOpen(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={navIconClass}
        aria-expanded={open}
        aria-haspopup="dialog"
        data-testid="nav-menu-button"
      >
        <Menu size={24} strokeWidth={1.75} aria-hidden="true" />
        <span className="sr-only">Menu</span>
      </button>

      <Dialog open={open} onClose={close} className="relative z-[80]">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-ink/40 transition-opacity duration-200 ease-out data-[closed]:opacity-0 motion-reduce:transition-none"
        />
        <div className="fixed inset-0 flex justify-end">
          <DialogPanel
            transition
            className="flex h-full w-[min(22rem,88vw)] flex-col bg-surface shadow-card-hover transition-transform duration-200 ease-out data-[closed]:translate-x-full motion-reduce:transition-none"
            data-testid="nav-menu-popup"
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-line pl-gutter pr-2.5">
              <DialogTitle className="text-small font-semibold uppercase tracking-[0.18em] text-muted">
                Menu
              </DialogTitle>
              <button
                type="button"
                onClick={close}
                className={navIconClass}
                data-testid="close-menu-button"
              >
                <X size={24} strokeWidth={1.75} aria-hidden="true" />
                <span className="sr-only">Menu sluiten</span>
              </button>
            </div>

            <nav
              aria-label="Hoofdmenu"
              className="flex-1 overflow-y-auto px-gutter pb-6 pt-4"
            >
              <p className="eyebrow mb-1">Winkel</p>
              <ul>
                {[
                  ...shopLinks,
                  ...categories.map((c) => ({
                    name: c.name,
                    href: `/categories/${c.handle}`,
                  })),
                ].map((l) => (
                  <li key={l.href}>
                    <LocalizedClientLink
                      href={l.href}
                      className={rowClass}
                      onClick={close}
                      data-testid="menu-category-link"
                    >
                      {l.name}
                      <ChevronRight
                        size={18}
                        className="shrink-0 text-muted"
                        aria-hidden="true"
                      />
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>

              <p className="eyebrow mb-1 mt-7">Service</p>
              <ul>
                {serviceLinks.map((l) => (
                  <li key={l.href}>
                    <LocalizedClientLink
                      href={l.href}
                      className={clx(rowClass, "font-normal")}
                      onClick={close}
                    >
                      {l.name}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="shrink-0 border-t border-line bg-paper px-gutter pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {regions && <CountryChoice regions={regions} />}
              <p className="mt-3 text-small text-muted">{FREE_SHIPPING_TEXT}</p>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  )
}

// Land kiezen (bepaalt verzendland en prijzen); twee knoppen i.p.v. een
// hover-dropdown, zodat het op touch gewoon werkt.
const CountryChoice = ({ regions }: { regions: HttpTypes.StoreRegion[] }) => {
  const { countryCode } = useParams<{ countryCode?: string }>()
  const pathname = usePathname()
  const [pending, startTransition] = useTransition()

  const countries = regions
    .flatMap((r) => r.countries ?? [])
    .map((c) => c.iso_2)
    .filter((c): c is string => !!c)
    .sort((a, b) =>
      (CHECKOUT_COUNTRIES[a] ?? a).localeCompare(CHECKOUT_COUNTRIES[b] ?? b)
    )

  if (countries.length < 2) return null

  const currentPath = countryCode
    ? pathname.split(`/${countryCode}`)[1] ?? ""
    : ""

  return (
    <fieldset>
      <legend className="mb-2 text-small text-muted">Verzenden naar</legend>
      <div className="flex gap-2" data-testid="menu-country-choice">
        {countries.map((c) => {
          const active = c === countryCode
          return (
            <button
              key={c}
              type="button"
              disabled={pending}
              aria-pressed={active}
              onClick={() =>
                !active && startTransition(() => updateRegion(c, currentPath))
              }
              className={clx(
                "inline-flex min-h-tap flex-1 items-center justify-center gap-2 rounded-full px-3 text-small font-medium ring-1 ring-inset transition-colors focus-visible:outline-none focus-visible:shadow-focus disabled:opacity-60",
                active
                  ? "bg-ink text-paper ring-ink"
                  : "bg-surface text-ink ring-line hover:ring-ink"
              )}
            >
              {/* @ts-ignore */}
              <ReactCountryFlag
                svg
                countryCode={c.toUpperCase()}
                style={{ width: "16px", height: "16px" }}
                aria-hidden="true"
              />
              {CHECKOUT_COUNTRIES[c] ?? c.toUpperCase()}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export default SideMenu
