import { getMarketCookie } from "@lib/data/cookies"
import { marketForCountry } from "@lib/i18n/markets"
import { placeOrder } from "@lib/data/cart"
import { getBaseURL } from "@lib/util/env"
import { unstable_rethrow } from "next/navigation"
import { NextRequest, NextResponse } from "next/server"

// Terugkeer van de Mollie-betaalpagina.
// Rondt de bestelling af (idempotent: heeft de Mollie-webhook de order al
// aangemaakt, dan geeft Medusa die order terug). placeOrder stuurt bij succes
// door naar /[landcode]/order/[id]/confirmed. Is de betaling (nog) niet
// gelukt, dan gaat de klant terug naar de controlestap met een melding.

const CART_RE = /^cart_[A-Za-z0-9]+$/

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ countryCode: string }> }
) {
  const { countryCode } = await params
  const cc = /^[a-z]{2}$/.test(countryCode) ? countryCode : "nl"
  const cartIdParam = request.nextUrl.searchParams.get("cart_id")
  const cartId = cartIdParam && CART_RE.test(cartIdParam) ? cartIdParam : undefined

  try {
    // Gooit een NEXT_REDIRECT bij een geplaatste order.
    await placeOrder(cartId)
  } catch (err) {
    unstable_rethrow(err)
  }

  return NextResponse.redirect(
    new URL(`/${marketForCountry(await getMarketCookie(), cc)}/checkout?step=review&betaling=mislukt`, getBaseURL())
  )
}
