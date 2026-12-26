import RcLogo from "@modules/common/components/rc-logo"
import { Suspense } from "react"
import { ShoppingBag, UserRound } from "lucide-react"

import { listRegions } from "@lib/data/regions"
import { listCategories, listOrderableCategoryIds } from "@lib/data/categories"
import { visibleTopCategories } from "@lib/util/menu-categories"
import { FREE_SHIPPING_THRESHOLD } from "@lib/util/shipping"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import DeliveryNotice from "@modules/layout/components/delivery-notice"
import LanguageSwitcher from "@modules/layout/components/language-switcher"
import SearchBar from "@modules/layout/components/search-bar"
import SideMenu from "@modules/layout/components/side-menu"
import ThemeToggle from "@modules/layout/components/theme-toggle"
import { navIconClass } from "@modules/layout/components/nav-styles"
import T from "@modules/i18n/t"

export default async function Nav() {
  const [regions, allCategories, orderable] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listCategories().catch(() => null),
    listOrderableCategoryIds(),
  ])

  // Alleen categorieën met minstens één bestelbaar product (komt vanzelf terug)
  const categories = visibleTopCategories(allCategories ?? [], orderable)
    .map((c) => ({ id: c.id, name: c.name, handle: c.handle }))

  return (
    <>
      <DeliveryNotice />
      <div className="sticky top-0 inset-x-0 z-50">
        <header className="border-b border-line bg-paper/95 backdrop-blur">
          <div className="content-container grid grid-cols-[1fr_auto] items-center gap-x-4 min-[640px]:grid-cols-[auto_minmax(0,1fr)_auto] small:gap-x-10">
            <div className="flex h-[3.75rem] items-center small:h-20">
              <LocalizedClientLink
                href="/"
                className="-mx-1 block rounded-field px-1 focus-visible:outline-none focus-visible:shadow-focus"
                data-testid="nav-store-link"
              >
                <RcLogo />
              </LocalizedClientLink>
            </div>

            <div className="col-span-2 row-start-2 pb-3 min-[640px]:col-span-1 min-[640px]:col-start-2 min-[640px]:row-start-1 min-[640px]:w-full min-[640px]:max-w-xl min-[640px]:pb-0">
              <SearchBar />
            </div>

            <div className="-mr-2.5 flex items-center gap-x-0.5 justify-self-end min-[640px]:col-start-3 min-[640px]:row-start-1 small:gap-x-1">
              <ThemeToggle />
              <LanguageSwitcher />
              <LocalizedClientLink
                className={navIconClass}
                href="/account"
                data-testid="nav-account-link"
              >
                <UserRound size={22} strokeWidth={1.75} aria-hidden="true" />
                <span className="sr-only small:not-sr-only"><T k="nav.account" /></span>
              </LocalizedClientLink>
              <Suspense
                fallback={
                  <LocalizedClientLink
                    className={navIconClass}
                    href="/cart"
                    data-testid="nav-cart-link"
                  >
                    <ShoppingBag
                      size={22}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="sr-only small:not-sr-only"><T k="nav.cart" /></span>
                  </LocalizedClientLink>
                }
              >
                <CartButton />
              </Suspense>
              <div className="small:hidden">
                <SideMenu regions={regions} categories={categories} />
              </div>
            </div>
          </div>

          {/* Desktop: categorieën + belofte. Mobiel staan deze in het menu. */}
          <nav
            aria-labelledby="nav-categories-label"
            className="hidden border-t border-line small:block"
            data-testid="nav-categories"
          >
            <span id="nav-categories-label" className="hidden">
              <T k="nav.categories" />
            </span>
            <div className="content-container flex h-11 items-center justify-between gap-x-8">
              <ul className="flex items-center gap-x-1 text-small font-medium text-ink">
                <li>
                  <LocalizedClientLink
                    href="/store"
                    className="inline-flex h-11 items-center rounded-field px-3 hover:bg-bone focus-visible:outline-none focus-visible:shadow-focus"
                    data-testid="nav-store-all-link"
                  >
                    <T k="nav.allProducts" />
                  </LocalizedClientLink>
                </li>
                {categories.map((c) => (
                  <li key={c.id}>
                    <LocalizedClientLink
                      href={`/categories/${c.handle}`}
                      className="inline-flex h-11 items-center rounded-field px-3 hover:bg-bone focus-visible:outline-none focus-visible:shadow-focus"
                      data-testid="nav-category-link"
                    >
                      {c.name}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
              <p className="text-small text-muted"><T k="nav.freeShipping" vars={{ bedrag: FREE_SHIPPING_THRESHOLD }} /></p>
            </div>
          </nav>
        </header>
      </div>
    </>
  )
}
