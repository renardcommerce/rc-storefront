// Validatie voor "wachtwoord vergeten" en "nieuw wachtwoord instellen".
export const PASSWORD_MIN_LENGTH = 8

export const RESET_MESSAGES = {
  requested:
    "Als er een account bij dit e-mailadres hoort, sturen we binnen een paar minuten een e-mail met een link om een nieuw wachtwoord in te stellen.",
  invalid_email: "Vul een geldig e-mailadres in.",
  too_short: `Je wachtwoord moet minimaal ${PASSWORD_MIN_LENGTH} tekens hebben.`,
  mismatch: "De wachtwoorden komen niet overeen.",
  missing_token: "Deze link is ongeldig. Vraag een nieuwe link aan.",
  failed: "Deze link is verlopen of al gebruikt. Vraag een nieuwe link aan.",
  done: "Je wachtwoord is gewijzigd. Je kunt nu inloggen.",
} as const

export function isEmail(value: unknown): value is string {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function validateNewPassword(password: unknown, confirm: unknown): string | null {
  if (typeof password !== "string" || password.length < PASSWORD_MIN_LENGTH) {
    return RESET_MESSAGES.too_short
  }
  if (password !== confirm) {
    return RESET_MESSAGES.mismatch
  }
  return null
}
