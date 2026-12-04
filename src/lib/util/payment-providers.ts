// Welke betaalproviders de checkout mag tonen.
// De testprovider (pp_system_default) laat iedereen bestellen zonder te
// betalen. Die tonen we alleen als NEXT_PUBLIC_SHOW_TEST_PAYMENT=true
// (lokaal/staging). Dit is een extra slot naast de regio-instelling in Medusa.

export const TEST_PAYMENT_PROVIDER = "pp_system_default"

export function showTestPayment(env: Record<string, string | undefined> = process.env) {
  return env.NEXT_PUBLIC_SHOW_TEST_PAYMENT === "true"
}

export function filterPaymentProviders<T extends { id: string }>(
  providers: T[] | null | undefined,
  allowTest: boolean = showTestPayment()
): T[] {
  return (providers ?? []).filter(
    (p) => allowTest || p.id !== TEST_PAYMENT_PROVIDER
  )
}

/** Data die de Mollie-provider nodig heeft om terug te sturen naar de juiste pagina. */
export function mollieSessionData(cart: {
  id: string
  shipping_address?: { country_code?: string | null } | null
}) {
  return {
    cart_id: cart.id,
    country_code: (cart.shipping_address?.country_code ?? "nl").toLowerCase(),
  }
}

/** Haalt de Mollie-checkout-URL uit de payment collection (alleen https://www.mollie.com). */
export function getMollieCheckoutUrl(
  paymentCollection:
    | { payment_sessions?: { provider_id: string; status?: string; data?: Record<string, unknown> }[] }
    | null
    | undefined,
  providerId: string
): string | null {
  const session = paymentCollection?.payment_sessions?.find(
    (s) => s.provider_id === providerId && s.status === "pending"
  )
  const url = session?.data?.checkout_url
  if (typeof url !== "string") return null
  try {
    const u = new URL(url)
    return u.protocol === "https:" && (u.hostname === "www.mollie.com" || u.hostname.endsWith(".mollie.com"))
      ? url
      : null
  } catch {
    return null
  }
}
