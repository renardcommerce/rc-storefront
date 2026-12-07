// Is een winkelwagen nog bruikbaar?
//
// Na een betaling is de cart in Medusa "completed": hij is een bestelling
// geworden en kan niet meer veranderen of naar een klant worden overgezet
// (Medusa: "Cart … is already completed"). Blijft de cookie naar zo'n cart
// staan, dan toont de shop een oude winkelwagen en mislukt inloggen met
// "winkelwagen kon niet worden overgenomen". Zo'n cart behandelen we als
// "geen winkelwagen".

// StoreCart typt completed_at niet, de API geeft het wel terug (+completed_at).
export function isUsableCart(cart: object | null | undefined): boolean {
  if (!cart) return false
  return !(cart as { completed_at?: string | Date | null }).completed_at
}

/** Korte, veilige logregel voor een mislukte backend-aanroep (geen tokens). */
export function backendErrorLogLine(action: string, error: unknown): string {
  const e = (error ?? {}) as { status?: unknown; message?: unknown }
  const status = typeof e.status === "number" ? e.status : "onbekend"
  const raw = typeof e.message === "string" ? e.message : String(error)
  const message = raw
    .replace(/Bearer\s+[A-Za-z0-9._-]+/g, "Bearer [weg]")
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, "[e-mail]")
    .slice(0, 200)
  return `[${action}] mislukt: status=${status} melding=${message}`
}
