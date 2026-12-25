"use server"

import { sdk } from "@lib/config"
import { marketFor } from "@lib/i18n/markets"
import { RESET_MESSAGES, isEmail, validateNewPassword } from "@lib/util/password-reset"

type State = { ok: boolean; message: string } | null

// Vraagt een resetlink aan. Altijd dezelfde melding, ook als het
// e-mailadres onbekend is (geen informatie over bestaande accounts).
export async function requestPasswordReset(_s: State, formData: FormData): Promise<State> {
  const email = String(formData.get("email") ?? "").trim()
  if (!isEmail(email)) {
    return { ok: false, message: RESET_MESSAGES.invalid_email }
  }
  try {
    // rc-medusa kiest hiermee de taal van de mail en het adres van de link.
    const market = String(formData.get("market") ?? "")
    await sdk.auth.resetPassword("customer", "emailpass", {
      identifier: email,
      ...(marketFor(market) ? { metadata: { market } } : {}),
    })
  } catch (e: any) {
    console.error("[wachtwoord-vergeten] aanvraag mislukt:", e?.message ?? e)
  }
  return { ok: true, message: RESET_MESSAGES.requested }
}

// Stelt het nieuwe wachtwoord in met het token uit de mail.
export async function resetPassword(_s: State, formData: FormData): Promise<State> {
  const token = String(formData.get("token") ?? "")
  const email = String(formData.get("email") ?? "").trim()
  const password = formData.get("password")
  const confirm = formData.get("confirm_password")
  if (!token) {
    return { ok: false, message: RESET_MESSAGES.missing_token }
  }
  const invalid = validateNewPassword(password, confirm)
  if (invalid) {
    return { ok: false, message: invalid }
  }
  try {
    await sdk.auth.updateProvider(
      "customer",
      "emailpass",
      { email, password: password as string },
      token
    )
  } catch (e: any) {
    console.error("[wachtwoord-herstellen] mislukt:", e?.message ?? e)
    return { ok: false, message: RESET_MESSAGES.failed }
  }
  return { ok: true, message: RESET_MESSAGES.done }
}
