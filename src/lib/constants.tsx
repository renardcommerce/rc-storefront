import React from "react"
import { CreditCard } from "@medusajs/icons"

import Ideal from "@modules/common/icons/ideal"
import Bancontact from "@modules/common/icons/bancontact"
import PayPal from "@modules/common/icons/paypal"
import PaymentLogo from "@modules/common/icons/payment-logo"

/* Map of payment provider_id to their title and icon. Add in any payment providers you want to use. */
export const paymentInfoMap: Record<
  string,
  { title: string; icon: React.JSX.Element }
> = {
  pp_stripe_stripe: {
    title: "Creditcard",
    icon: <CreditCard />,
  },
  "pp_medusa-payments_default": {
    title: "Creditcard",
    icon: <CreditCard />,
  },
  "pp_stripe-ideal_stripe": {
    title: "iDEAL",
    icon: <Ideal />,
  },
  "pp_stripe-bancontact_stripe": {
    title: "Bancontact",
    icon: <Bancontact />,
  },
  pp_paypal_paypal: {
    title: "PayPal",
    icon: <PayPal />,
  },
  // Mollie (eigen provider in rc-medusa): pp_mollie_<id uit medusa-config>.
  // Precies deze 6; Klarna bewust niet.
  pp_mollie_ideal: {
    title: "iDEAL",
    icon: <PaymentLogo name="ideal" />,
  },
  pp_mollie_bancontact: {
    title: "Bancontact",
    icon: <PaymentLogo name="bancontact" />,
  },
  pp_mollie_creditcard: {
    title: "Creditcard",
    icon: <PaymentLogo name="creditcard" />,
  },
  pp_mollie_applepay: {
    title: "Apple Pay",
    icon: <PaymentLogo name="applepay" />,
  },
  pp_mollie_googlepay: {
    title: "Google Pay",
    icon: <PaymentLogo name="googlepay" />,
  },
  pp_mollie_paypal: {
    title: "PayPal",
    icon: <PaymentLogo name="paypal" />,
  },
  pp_system_default: {
    title: "Handmatige betaling (test)",
    icon: <CreditCard />,
  },
  // Add more payment providers here
}

// This only checks if it is native stripe or medusa payments for card payments, it ignores the other stripe-based providers
export const isStripeLike = (providerId?: string) => {
  return (
    providerId?.startsWith("pp_stripe_") || providerId?.startsWith("pp_medusa-")
  )
}

export const isPaypal = (providerId?: string) => {
  return providerId?.startsWith("pp_paypal")
}
export const isMollie = (providerId?: string) => {
  return providerId?.startsWith("pp_mollie_")
}

export const isManual = (providerId?: string) => {
  return providerId?.startsWith("pp_system_default")
}

// Add currencies that don't need to be divided by 100
export const noDivisionCurrencies = [
  "krw",
  "jpy",
  "vnd",
  "clp",
  "pyg",
  "xaf",
  "xof",
  "bif",
  "djf",
  "gnf",
  "kmf",
  "mga",
  "rwf",
  "xpf",
  "htg",
  "vuv",
  "xag",
  "xdr",
  "xau",
]
