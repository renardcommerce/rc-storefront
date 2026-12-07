// Staffelkorting: alleen weergave. De echte korting wordt apart in Medusa
// ingesteld; deze tabel raakt prijs- of winkelwagenlogica niet.
// Standaard zichtbaar (korting staat sinds 7-12-2026 live in Medusa als
// STAFFEL-2/4/8). Verbergen: NEXT_PUBLIC_SHOW_TIER_DISCOUNT=false + redeploy.
export const SHOW_TIER_DISCOUNT =
  process.env.NEXT_PUBLIC_SHOW_TIER_DISCOUNT !== "false"

export const TIER_DISCOUNTS = [
  { quantity: 2, percentage: 4 },
  { quantity: 4, percentage: 8 },
  { quantity: 8, percentage: 12 },
] as const

/** Naam van een toegepaste korting in de winkelwagen: automatische staffels
  * heten "Staffelkorting", gewone codes houden hun code. */
export function promotionLabel(p: {
  code?: string | null
  is_automatic?: boolean | null
}): string {
  if (p.is_automatic && /^STAFFEL-\d+$/i.test(p.code ?? "")) {
    return "Staffelkorting"
  }
  return p.code ?? "Korting"
}
