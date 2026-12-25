"use client"

import { ACTION_FAILED } from "@lib/util/stock"
import { useT } from "@lib/i18n/use-t"
import { isManual, isMollie, isStripeLike } from "@lib/constants"
import { initiatePaymentSession, placeOrder } from "@lib/data/cart"
import {
  getMollieCheckoutUrl,
  mollieSessionData,
} from "@lib/util/payment-providers"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@medusajs/ui"
import { useElements, useStripe } from "@stripe/react-stripe-js"
import { useSearchParams } from "next/navigation"
import React, { useState } from "react"
import ErrorMessage from "../error-message"
import { hasFullShippingAddress } from "@lib/util/cart-address"

type PaymentButtonProps = {
  cart: HttpTypes.StoreCart
  "data-testid": string
}

const PaymentButton: React.FC<PaymentButtonProps> = ({
  cart,
  "data-testid": dataTestId,
}) => {
  const t = useT()
  const notReady =
    !cart ||
    !hasFullShippingAddress(cart) ||
    !cart.billing_address ||
    !cart.email ||
    (cart.shipping_methods?.length ?? 0) < 1

  const paymentSession = cart.payment_collection?.payment_sessions?.[0]

  switch (true) {
    case isStripeLike(paymentSession?.provider_id):
      return (
        <StripePaymentButton
          notReady={notReady}
          cart={cart}
          data-testid={dataTestId}
        />
      )
    case isMollie(paymentSession?.provider_id):
      return (
        <MolliePaymentButton
          notReady={notReady}
          cart={cart}
          providerId={paymentSession!.provider_id}
          data-testid={dataTestId}
        />
      )
    case isManual(paymentSession?.provider_id):
      return (
        <ManualTestPaymentButton notReady={notReady} data-testid={dataTestId} />
      )
    default:
      return <Button disabled>{t("checkout.selectPayment")}</Button>
  }
}

const StripePaymentButton = ({
  cart,
  notReady,
  "data-testid": dataTestId,
}: {
  cart: HttpTypes.StoreCart
  notReady: boolean
  "data-testid"?: string
}) => {
  const t = useT()
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const onPaymentCompleted = async () => {
    await placeOrder()
      .catch(() => {
        setErrorMessage(ACTION_FAILED)
      })
      .finally(() => {
        setSubmitting(false)
      })
  }

  const stripe = useStripe()
  const elements = useElements()
  const card = elements?.getElement("card")

  const session = cart.payment_collection?.payment_sessions?.find(
    (s) => s.status === "pending"
  )

  const disabled = !stripe || !elements ? true : false

  const handlePayment = async () => {
    setSubmitting(true)

    if (!stripe || !elements || !card || !cart) {
      setSubmitting(false)
      return
    }

    await stripe
      .confirmCardPayment(session?.data.client_secret as string, {
        payment_method: {
          card: card,
          billing_details: {
            name:
              cart.billing_address?.first_name +
              " " +
              cart.billing_address?.last_name,
            address: {
              city: cart.billing_address?.city ?? undefined,
              country: cart.billing_address?.country_code ?? undefined,
              line1: cart.billing_address?.address_1 ?? undefined,
              line2: cart.billing_address?.address_2 ?? undefined,
              postal_code: cart.billing_address?.postal_code ?? undefined,
              state: cart.billing_address?.province ?? undefined,
            },
            email: cart.email,
            phone: cart.billing_address?.phone ?? undefined,
          },
        },
      })
      .then(({ error, paymentIntent }) => {
        if (error) {
          const pi = error.payment_intent

          if (
            (pi && pi.status === "requires_capture") ||
            (pi && pi.status === "succeeded")
          ) {
            onPaymentCompleted()
          }

          setErrorMessage(ACTION_FAILED)
          return
        }

        if (
          (paymentIntent && paymentIntent.status === "requires_capture") ||
          paymentIntent.status === "succeeded"
        ) {
          return onPaymentCompleted()
        }

        return
      })
  }

  return (
    <>
      <Button
        disabled={disabled || notReady}
        onClick={handlePayment}
        size="large"
        className="min-h-tap w-full !rounded-full small:w-auto"
        isLoading={submitting}
        data-testid={dataTestId}
      >
        {t("checkout.payAndOrder")}
      </Button>
      <ErrorMessage
        error={errorMessage}
        data-testid="stripe-payment-error-message"
      />
    </>
  )
}

// Mollie: verse betaalsessie aanmaken (actueel bedrag, niet verlopen) en
// doorsturen naar de Mollie-betaalpagina. Na betalen komt de klant terug op
// /[landcode]/checkout/mollie, waar de bestelling wordt afgerond.
const MolliePaymentButton = ({
  cart,
  notReady,
  providerId,
  "data-testid": dataTestId,
}: {
  cart: HttpTypes.StoreCart
  notReady: boolean
  providerId: string
  "data-testid"?: string
}) => {
  const t = useT()
  const searchParams = useSearchParams()
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(
    searchParams.get("betaling") === "mislukt"
      ? t("checkout.paymentFailed")
      : null
  )

  const handlePayment = async () => {
    setSubmitting(true)
    setErrorMessage(null)
    try {
      const resp = await initiatePaymentSession(cart, {
        provider_id: providerId,
        data: mollieSessionData(cart),
      })
      const url = getMollieCheckoutUrl(
        resp?.payment_collection as any,
        providerId
      )
      if (!url) {
        throw new Error(
          t("checkout.paymentImpossible")
        )
      }
      window.location.assign(url)
    } catch (err: any) {
      setErrorMessage(err?.message ?? t("checkout.paymentStartFailed"))
      setSubmitting(false)
    }
  }

  return (
    <>
      <Button
        disabled={notReady}
        isLoading={submitting}
        onClick={handlePayment}
        size="large"
        className="min-h-tap w-full !rounded-full small:w-auto"
        data-testid={dataTestId ?? "submit-order-button"}
      >
        {t("checkout.payAndOrder")}
      </Button>
      <ErrorMessage
        error={errorMessage}
        data-testid="mollie-payment-error-message"
      />
    </>
  )
}

const ManualTestPaymentButton = ({ notReady }: { notReady: boolean }) => {
  const t = useT()
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const onPaymentCompleted = async () => {
    await placeOrder()
      .catch(() => {
        setErrorMessage(ACTION_FAILED)
      })
      .finally(() => {
        setSubmitting(false)
      })
  }

  const handlePayment = () => {
    setSubmitting(true)

    onPaymentCompleted()
  }

  return (
    <>
      <Button
        disabled={notReady}
        isLoading={submitting}
        onClick={handlePayment}
        size="large"
        className="min-h-tap w-full !rounded-full small:w-auto"
        data-testid="submit-order-button"
      >
        {t("checkout.payAndOrder")}
      </Button>
      <ErrorMessage
        error={errorMessage}
        data-testid="manual-payment-error-message"
      />
    </>
  )
}

export default PaymentButton
