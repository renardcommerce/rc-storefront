"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { ShoppingBag } from "lucide-react"
import { useT } from "@lib/i18n/use-t"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import FreeShippingNotice from "@modules/common/components/free-shipping-notice"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"
import { buttonClass } from "@modules/common/components/ui/styles"
import { navIconClass } from "@modules/layout/components/nav-styles"
import { usePathname } from "next/navigation"
import { Fragment, useEffect, useRef, useState } from "react"

const CartDropdown = ({
  cart: cartState,
}: {
  cart?: HttpTypes.StoreCart | null
}) => {
  const [activeTimer, setActiveTimer] = useState<
    ReturnType<typeof setTimeout> | undefined
  >(undefined)
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false)
  const t = useT()

  const open = () => setCartDropdownOpen(true)
  const close = () => setCartDropdownOpen(false)

  const totalItems =
    cartState?.items?.reduce((acc, item) => {
      return acc + item.quantity
    }, 0) || 0

  const subtotal = cartState?.item_total ?? 0
  const itemRef = useRef<number>(totalItems || 0)

  const timedOpen = () => {
    open()

    const timer = setTimeout(close, 5000)

    setActiveTimer(timer)
  }

  const openAndCancel = () => {
    if (activeTimer) {
      clearTimeout(activeTimer)
    }

    open()
  }

  // Clean up the timer when the component unmounts
  useEffect(() => {
    return () => {
      if (activeTimer) {
        clearTimeout(activeTimer)
      }
    }
  }, [activeTimer])

  const pathname = usePathname()

  // open cart dropdown when modifying the cart items, but only if we're not on the cart page
  useEffect(() => {
    if (itemRef.current !== totalItems && !pathname.includes("/cart")) {
      timedOpen()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalItems, itemRef.current])

  return (
    <div className="z-50" onMouseEnter={openAndCancel} onMouseLeave={close}>
      <Popover className="relative">
        {/* Gewone link (geen link-in-knop); het mini-mandje opent op hover (desktop). */}
        <LocalizedClientLink
          className={navIconClass}
          href="/cart"
          data-testid="nav-cart-link"
          aria-label={
            totalItems
              ? t(totalItems === 1 ? "cart.one" : "cart.many", { aantal: totalItems })
              : t("cart.empty")
          }
        >
          <ShoppingBag size={22} strokeWidth={1.75} aria-hidden="true" />
          <span className="hidden small:inline" aria-hidden="true">
            {t("nav.cart")}
          </span>
          {totalItems > 0 && (
            <span
              className="absolute right-0.5 top-0.5 inline-flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full bg-ink px-1 text-[0.6875rem] font-semibold leading-none text-paper small:static small:h-5 small:min-w-5"
              aria-hidden="true"
              data-testid="nav-cart-count"
            >
              {totalItems > 99 ? "99+" : totalItems}
            </span>
          )}
        </LocalizedClientLink>
        <Transition
          show={cartDropdownOpen}
          as={Fragment}
          enter="transition ease-out duration-200"
          enterFrom="opacity-0 translate-y-1"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-150"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-1"
        >
          <PopoverPanel
            static
            className="hidden small:block absolute top-[calc(100%+1px)] right-0 w-[420px] rounded-card bg-surface text-ink shadow-card-hover ring-1 ring-line"
            data-testid="nav-cart-dropdown"
          >
            <div className="px-5 pt-5 pb-3">
              <h3 className="text-lg font-semibold">{t("cart.title")}</h3>
            </div>
            {cartState && cartState.items?.length ? (
              <>
                <div className="overflow-y-auto max-h-[420px] px-5 pb-2 grid grid-cols-1 gap-y-6 no-scrollbar">
                  {cartState.items
                    .sort((a, b) => {
                      return (a.created_at ?? "") > (b.created_at ?? "")
                        ? -1
                        : 1
                    })
                    .map((item) => (
                      <div
                        className="grid grid-cols-[88px_1fr] gap-x-4"
                        key={item.id}
                        data-testid="cart-item"
                      >
                        <LocalizedClientLink
                          href={`/products/${item.product_handle}`}
                          className="w-[88px]"
                        >
                          <Thumbnail
                            thumbnail={item.thumbnail}
                            images={item.variant?.product?.images}
                            size="square"
                            className="!p-0"
                          />
                        </LocalizedClientLink>
                        <div className="flex flex-col justify-between flex-1">
                          <div className="flex flex-col flex-1">
                            <div className="flex items-start justify-between">
                              <div className="flex min-w-0 flex-col mr-4 flex-1 text-sm">
                                <h3 className="font-medium line-clamp-2">
                                  <LocalizedClientLink
                                    href={`/products/${item.product_handle}`}
                                    data-testid="product-link"
                                  >
                                    {item.title}
                                  </LocalizedClientLink>
                                </h3>
                                <LineItemOptions
                                  variant={item.variant}
                                  data-testid="cart-item-variant"
                                  data-value={item.variant}
                                />
                                <span
                                  data-testid="cart-item-quantity"
                                  data-value={item.quantity}
                                >
                                  {t("cart.quantityColon")} {item.quantity}
                                </span>
                              </div>
                              <div className="flex justify-end">
                                <LineItemPrice
                                  item={item}
                                  style="tight"
                                  currencyCode={cartState.currency_code}
                                />
                              </div>
                            </div>
                          </div>
                          <DeleteButton
                            id={item.id}
                            className="mt-1"
                            data-testid="cart-item-remove-button"
                          >
                            {t("common.delete")}
                          </DeleteButton>
                        </div>
                      </div>
                    ))}
                </div>
                <div className="p-5 flex flex-col gap-y-4 text-sm">
                  <FreeShippingNotice
                    itemTotal={cartState.item_total}
                    currencyCode={cartState.currency_code}
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">
                      {t("cart.subtotal")} <span className="font-normal">{t("cart.inclTax")}</span>
                    </span>
                    <span
                      className="text-lg font-semibold"
                      data-testid="cart-subtotal"
                      data-value={subtotal}
                    >
                      {convertToLocale({
                        amount: subtotal,
                        currency_code: cartState.currency_code,
                      })}
                    </span>
                  </div>
                  <LocalizedClientLink
                    href="/cart"
                    className={buttonClass("primary", "lg", "w-full")}
                    data-testid="go-to-cart-button"
                  >
                    {t("cart.goTo")}
                  </LocalizedClientLink>
                </div>
              </>
            ) : (
              <div>
                <div className="flex py-16 flex-col gap-y-4 items-center justify-center">
                  <span className="font-semibold">{t("cart.emptyTitle")}</span>
                  <div>
                    <LocalizedClientLink
                      href="/store"
                      onClick={close}
                      className={buttonClass("primary")}
                    >
                      {t("shop.viewAll")}
                    </LocalizedClientLink>
                  </div>
                </div>
              </div>
            )}
          </PopoverPanel>
        </Transition>
      </Popover>
    </div>
  )
}

export default CartDropdown
