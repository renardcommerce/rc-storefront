// Verzendland op de winkelwagen.
//
// Medusa berekent btw pas als de cart een verzendland heeft (NL21/BE21). We
// zetten daarom bij het aanmaken meteen het land uit de URL op het
// verzendadres. Zo'n adres bevat dan alleen een land: de checkout moet dus
// kijken of het adres echt is ingevuld, niet alleen of er een adres-object is.

type CartLike = {
  shipping_address?: {
    country_code?: string | null
    address_1?: string | null
  } | null
}

/** Heeft de klant het verzendadres echt ingevuld (niet alleen het land)? */
export function hasFullShippingAddress(cart: CartLike | null | undefined) {
  return Boolean(cart?.shipping_address?.address_1?.trim())
}

/**
 * Het verzendland dat we op de cart moeten zetten, of null als dat niet hoeft:
 * - de klant heeft al een adres ingevuld: daar blijven we af;
 * - het land klopt al.
 */
export function taxCountryUpdate(
  cart: CartLike | null | undefined,
  countryCode: string
): string | null {
  const cc = countryCode.trim().toLowerCase()
  if (!/^[a-z]{2}$/.test(cc)) return null
  if (hasFullShippingAddress(cart)) return null
  const current = cart?.shipping_address?.country_code?.toLowerCase()
  return current === cc ? null : cc
}
