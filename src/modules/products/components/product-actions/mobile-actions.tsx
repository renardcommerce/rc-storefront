import { useT } from "@lib/i18n/use-t"
import { Dialog, Transition } from "@headlessui/react"
import { Button, clx } from "@medusajs/ui"
import React, { Fragment, useEffect, useMemo } from "react"

import useToggleState from "@lib/hooks/use-toggle-state"
import ChevronDown from "@modules/common/icons/chevron-down"
import X from "@modules/common/icons/x"

import { getProductPrice } from "@lib/util/get-product-price"
import OptionSelect from "./option-select"
import { HttpTypes } from "@medusajs/types"
import { isSimpleProduct } from "@lib/util/product"

type MobileActionsProps = {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
  options: Record<string, string | undefined>
  updateOptions: (title: string, value: string) => void
  inStock?: boolean
  handleAddToCart: () => void
  isAdding?: boolean
  show: boolean
  optionsDisabled: boolean
}

const MobileActions: React.FC<MobileActionsProps> = ({
  product,
  variant,
  options,
  updateOptions,
  inStock,
  handleAddToCart,
  isAdding,
  show,
  optionsDisabled,
}) => {
  const { state, open, close } = useToggleState()
  const t = useT()


  const price = getProductPrice({
    product: product,
    variantId: variant?.id,
  })

  const selectedPrice = useMemo(() => {
    if (!price) {
      return null
    }
    const { variantPrice, cheapestPrice } = price

    return variantPrice || cheapestPrice || null
  }, [price])

  const isSimple = isSimpleProduct(product)

  // Ruimte onder de pagina (mobiel) zodat de balk de footer niet afdekt.
  useEffect(() => {
    document.body.classList.add("has-buy-bar")
    return () => document.body.classList.remove("has-buy-bar")
  }, [])

  return (
    <>
      {/* Sticky koopbalk (mobiel): schuift in zodra het koopblok uit beeld is.
          Gewone CSS-transitie i.p.v. Headless UI: direct, zonder JS-frames. */}
      <div
        className={clx(
          "small:hidden inset-x-0 bottom-0 fixed z-50 transition duration-200 ease-out motion-reduce:transition-none",
          show
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        )}
        inert={!show}
        aria-hidden={!show}
      >
        <div
          className="flex w-full items-center gap-3 border-t border-line bg-surface/95 px-gutter pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgb(17_19_23/0.06)] backdrop-blur"
          data-testid="mobile-actions"
        >
          <div className="min-w-0 flex-1">
            <p
              className="truncate text-small text-muted"
              data-testid="mobile-title"
            >
              {product.title}
            </p>
            {selectedPrice && (
              <p className="text-h3 text-ink">
                {selectedPrice.price_type === "sale" && (
                  <span className="mr-1.5 text-small font-normal text-muted line-through">
                    {selectedPrice.original_price}
                  </span>
                )}
                {selectedPrice.calculated_price}
              </p>
            )}
          </div>
          {!isSimple && (
            <Button
              onClick={open}
              variant="secondary"
              className="h-12 !rounded-full px-4"
              data-testid="mobile-actions-button"
            >
              <span className="flex items-center gap-1">
                {variant ? Object.values(options).join(" / ") : t("product.options")}
                <ChevronDown />
              </span>
            </Button>
          )}
          <Button
            onClick={handleAddToCart}
            disabled={!inStock || !variant}
            className="h-12 shrink-0 !rounded-full px-6 font-semibold"
            isLoading={isAdding}
            data-testid="mobile-cart-button"
          >
            {!variant
              ? t("product.selectVariant")
              : !inStock
              ? t("product.outOfStock")
              : t("product.addToCart")}
          </Button>
        </div>
      </div>
      <Transition appear show={state} as={Fragment}>
        <Dialog as="div" className="relative z-[75]" onClose={close}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-ink/60 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed bottom-0 inset-x-0">
            <div className="flex min-h-full h-full items-center justify-center text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Dialog.Panel
                  className="w-full h-full transform overflow-hidden text-left flex flex-col gap-y-3"
                  data-testid="mobile-actions-modal"
                >
                  <div className="w-full flex justify-end pr-6">
                    <button
                      onClick={close}
                      className="bg-surface w-12 h-12 rounded-full text-ink flex justify-center items-center"
                      aria-label={t("common.close")}
                      data-testid="close-modal-button"
                    >
                      <X />
                    </button>
                  </div>
                  <div className="rounded-t-[var(--rc-radius-lg)] bg-surface px-gutter pt-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
                    {(product.variants?.length ?? 0) > 1 && (
                      <div className="flex flex-col gap-y-6">
                        {(product.options || []).map((option) => {
                          return (
                            <div key={option.id}>
                              <OptionSelect
                                option={option}
                                current={options[option.id]}
                                updateOption={updateOptions}
                                title={option.title ?? ""}
                                disabled={optionsDisabled}
                              />
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileActions
