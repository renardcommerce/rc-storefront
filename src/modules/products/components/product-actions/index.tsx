"use client"

import { useT } from "@lib/i18n/use-t"
import { addToCart } from "@lib/data/cart"
import { useIntersection } from "@lib/hooks/use-in-view"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@medusajs/ui"
import Divider from "@modules/common/components/divider"
import OptionSelect from "@modules/products/components/product-actions/option-select"
import { isEqual } from "lodash"
import { useParams, usePathname, useSearchParams } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import ProductPrice from "../product-price"
import TierDiscount from "../tier-discount"
import { FREE_SHIPPING_THRESHOLD } from "@lib/util/shipping"
import { maxOrderable } from "@lib/util/stock"
import { Check } from "lucide-react"
import AddedToCartToast, {
  AddToCartStatus,
} from "../added-to-cart-toast"
import MobileActions from "./mobile-actions"
import { useRouter } from "next/navigation"

const MAX_QUANTITY = 99

type ProductActionsProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  disabled?: boolean
}

const optionsAsKeymap = (
  variantOptions: HttpTypes.StoreProductVariant["options"]
) => {
  return variantOptions?.reduce((acc: Record<string, string>, varopt: any) => {
    acc[varopt.option_id] = varopt.value
    return acc
  }, {})
}

export default function ProductActions({
  product,
  disabled,
}: ProductActionsProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [options, setOptions] = useState<Record<string, string | undefined>>({})
  const [isAdding, setIsAdding] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [status, setStatus] = useState<AddToCartStatus>(null)
  const statusTimer = useRef<any>(null)
  const countryCode = useParams().countryCode as string
  const t = useT()


  // If there is only 1 variant, preselect the options
  useEffect(() => {
    if (product.variants?.length === 1) {
      const variantOptions = optionsAsKeymap(product.variants[0].options)
      setOptions(variantOptions ?? {})
    }
  }, [product.variants])

  const selectedVariant = useMemo(() => {
    if (!product.variants || product.variants.length === 0) {
      return
    }

    return product.variants.find((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  // update the options when a variant is selected
  const setOptionValue = (optionId: string, value: string) => {
    setOptions((prev) => ({
      ...prev,
      [optionId]: value,
    }))
  }

  //check if the selected options produce a valid variant
  const isValidVariant = useMemo(() => {
    return product.variants?.some((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  useEffect(() => {
    // Eén variant: niets te kiezen, dus geen ?v_id= en niet vlak na het openen alles opnieuw laden.
    if ((product.variants?.length ?? 0) < 2) return

    const params = new URLSearchParams(searchParams.toString())
    const value = isValidVariant ? selectedVariant?.id : null

    if (params.get("v_id") === value) {
      return
    }

    if (value) {
      params.set("v_id", value)
    } else {
      params.delete("v_id")
    }

    router.replace(pathname + "?" + params.toString())
  }, [selectedVariant, isValidVariant])

  // check if the selected variant is in stock
  const inStock = useMemo(() => {
    // If we don't manage inventory, we can always add to cart
    if (selectedVariant && !selectedVariant.manage_inventory) {
      return true
    }

    // If we allow back orders on the variant, we can add to cart
    if (selectedVariant?.allow_backorder) {
      return true
    }

    // If there is inventory available, we can add to cart
    if (
      selectedVariant?.manage_inventory &&
      (selectedVariant?.inventory_quantity || 0) > 0
    ) {
      return true
    }

    // Otherwise, we can't add to cart
    return false
  }, [selectedVariant])

  // hoogste aantal dat te kiezen is (voorraad, als Medusa die beheert)
  const maxQuantity = useMemo(
    () => Math.max(1, maxOrderable(selectedVariant, MAX_QUANTITY)),
    [selectedVariant]
  )
  const limitedByStock = inStock && maxQuantity < MAX_QUANTITY

  useEffect(() => {
    setQuantity((q) => Math.min(q, maxQuantity))
  }, [maxQuantity])

  const actionsRef = useRef<HTMLDivElement>(null)

  const inView = useIntersection(actionsRef, "0px")

  // add the selected variant to the cart
  const handleAddToCart = async () => {
    if (!selectedVariant?.id) return null

    setIsAdding(true)
    setStatus(null)
    clearTimeout(statusTimer.current)

    try {
      const result = await addToCart({
        variantId: selectedVariant.id,
        quantity,
        countryCode,
      })
      setStatus(
        result?.error
          ? { type: "error", message: result.error }
          : { type: "success", quantity }
      )
    } catch {
      setStatus({ type: "error", message: t("common.tryAgain") })
    } finally {
      setIsAdding(false)
      statusTimer.current = setTimeout(() => setStatus(null), 6000)
    }
  }

  useEffect(() => () => clearTimeout(statusTimer.current), [])

  return (
    <>
      <div
        className="flex flex-col gap-y-4 rounded-card bg-surface p-4 ring-1 ring-inset ring-line small:p-6"
        ref={actionsRef}
      >
        {(product.variants?.length ?? 0) > 1 && (
          <div className="flex flex-col gap-y-4">
            {(product.options || []).map((option) => {
              return (
                <div key={option.id}>
                  <OptionSelect
                    option={option}
                    current={options[option.id]}
                    updateOption={setOptionValue}
                    title={option.title ?? ""}
                    data-testid="product-options"
                    disabled={!!disabled || isAdding}
                  />
                </div>
              )
            })}
            <Divider />
          </div>
        )}

        <div className="flex items-end justify-between gap-3">
          <ProductPrice product={product} variant={selectedVariant} />
          <span className="pb-1 text-small text-muted">{t("product.inclVat")}</span>
        </div>

        <TierDiscount />

        <div className="flex flex-wrap items-stretch gap-3">
          <div
            className="flex items-center rounded-full bg-paper ring-1 ring-inset ring-line"
            role="group"
            aria-label={t("product.quantity")}
          >
            <button
              type="button"
              className="flex h-[3.25rem] w-11 items-center justify-center rounded-l-full text-lg text-ink hover:bg-bone disabled:opacity-40"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={!!disabled || isAdding || quantity <= 1}
              aria-label={t("product.less")}
              data-testid="quantity-decrease"
            >
              −
            </button>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={maxQuantity}
              value={quantity}
              onChange={(e) => {
                const n = parseInt(e.target.value, 10)
                setQuantity(
                  Number.isNaN(n) ? 1 : Math.min(maxQuantity, Math.max(1, n))
                )
              }}
              disabled={!!disabled || isAdding}
              aria-label={t("product.quantity")}
              className="h-[3.25rem] w-11 bg-transparent text-center text-body font-semibold text-ink [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              data-testid="quantity-input"
            />
            <button
              type="button"
              className="flex h-[3.25rem] w-11 items-center justify-center rounded-r-full text-lg text-ink hover:bg-bone disabled:opacity-40"
              onClick={() => setQuantity((q) => Math.min(maxQuantity, q + 1))}
              disabled={!!disabled || isAdding || quantity >= maxQuantity}
              aria-label={t("product.more")}
              data-testid="quantity-increase"
            >
              +
            </button>
          </div>
          <Button
            onClick={handleAddToCart}
            disabled={
              !inStock ||
              !selectedVariant ||
              !!disabled ||
              isAdding ||
              !isValidVariant
            }
            variant="primary"
            className="h-[3.25rem] flex-auto whitespace-nowrap !rounded-full text-body font-semibold"
            isLoading={isAdding}
            data-testid="add-product-button"
          >
            {!selectedVariant && !options
              ? t("product.selectVariant")
              : !inStock || !isValidVariant
              ? t("product.outOfStock")
              : t("product.addToCart")}
          </Button>
        </div>

        {limitedByStock && quantity >= maxQuantity && (
          <p className="text-small text-muted" aria-live="polite" data-testid="stock-limit">
            {maxQuantity === 1
              ? t("product.lastOne")
              : t("product.lastFew", { aantal: maxQuantity })}
          </p>
        )}

        <p className="flex items-center gap-2 text-small text-muted" data-testid="product-usps">
          <Check size={16} className="shrink-0 text-success" aria-hidden="true" />
          {t("nav.freeShipping", { bedrag: FREE_SHIPPING_THRESHOLD })}
        </p>
        <AddedToCartToast
          status={status}
          productTitle={product.title}
          onClose={() => setStatus(null)}
        />
        <MobileActions
          product={product}
          variant={selectedVariant}
          options={options}
          updateOptions={setOptionValue}
          inStock={inStock}
          handleAddToCart={handleAddToCart}
          isAdding={isAdding}
          show={inView === false}
          optionsDisabled={!!disabled || isAdding}
        />
      </div>
    </>
  )
}
