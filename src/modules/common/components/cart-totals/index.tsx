"use client"

import { convertToLocale } from "@lib/util/money"
import { getDisplayTotals, getShippingLine } from "@lib/util/shipping"
import React from "react"

type CartTotalsProps = {
  totals: {
    total?: number | null
    subtotal?: number | null
    tax_total?: number | null
    currency_code: string
    item_subtotal?: number | null
    original_item_total?: number | null
    item_total?: number | null
    shipping_total?: number | null
    discount_total?: number | null
    /** Alleen bij een winkelwagen: leeg = nog geen verzendmethode gekozen. */
    shipping_methods?: unknown[] | null
  }
  /** Tekst bij verzending zolang die nog niet gekozen is. */
  pendingShippingText?: string
}

const CartTotals: React.FC<CartTotalsProps> = ({
  totals,
  pendingShippingText = "Bij afrekenen",
}) => {
  const { currency_code, total, tax_total } = totals

  // Alles incl. btw en onderling sluitend (zie getDisplayTotals).
  const display = getDisplayTotals(totals)
  const hasMethod = totals.shipping_methods
    ? totals.shipping_methods.length > 0
    : true
  const shipping = getShippingLine(
    hasMethod,
    totals.item_total,
    display.shipping
  )
  const money = (amount: number) => convertToLocale({ amount, currency_code })

  return (
    <div>
      <dl className="flex flex-col gap-y-2 text-small text-muted">
        <div className="flex items-center justify-between">
          <dt>Subtotaal</dt>
          <dd data-testid="cart-subtotal" data-value={display.subtotal}>
            {money(display.subtotal)}
          </dd>
        </div>
        {!!display.discount && (
          <div className="flex items-center justify-between">
            <dt>Korting</dt>
            <dd
              className="text-success"
              data-testid="cart-discount"
              data-value={display.discount}
            >
              − {money(display.discount)}
            </dd>
          </div>
        )}
        <div className="flex items-center justify-between">
          <dt>Verzending</dt>
          <dd
            className={shipping.kind === "free" ? "text-success" : undefined}
            data-testid="cart-shipping"
            data-value={shipping.kind === "amount" ? shipping.amount : 0}
          >
            {shipping.kind === "amount"
              ? money(shipping.amount)
              : shipping.kind === "free"
              ? "Gratis"
              : pendingShippingText}
          </dd>
        </div>
      </dl>
      <div className="my-4 h-px w-full bg-line" />
      <div className="flex items-baseline justify-between text-ink">
        <span className="font-semibold">
          {shipping.kind === "pending" ? "Totaal excl. verzending" : "Totaal"}
        </span>
        <span
          className="text-h3 font-semibold"
          data-testid="cart-total"
          data-value={total || 0}
        >
          {money(total ?? 0)}
        </span>
      </div>
      <p
        className="mt-1 text-right text-small text-muted"
        data-testid="cart-taxes"
        data-value={tax_total || 0}
      >
        {tax_total ? `Inclusief ${money(tax_total)} btw` : "Inclusief btw"}
      </p>
    </div>
  )
}

export default CartTotals
