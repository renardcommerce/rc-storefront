import { consentDefaultScript, gaMeasurementId } from "@lib/analytics/consent"
import { THEME_INIT_SCRIPT } from "@lib/util/theme"

/** De vaste inline-scripts in <head> (src/app/layout.tsx). Elk script hier krijgt een hash in de CSP. */
export function headScripts(): string[] {
  const gaId = gaMeasurementId()
  return gaId ? [THEME_INIT_SCRIPT, consentDefaultScript(gaId)] : [THEME_INIT_SCRIPT]
}

const base64 = (bytes: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...Array.from(new Uint8Array(bytes as ArrayBuffer))))

export const newNonce = () => base64(crypto.getRandomValues(new Uint8Array(16)))

let hashes: Promise<string[]> | undefined

/** sha256 per script voor de CSP; één keer per proces, de scripts veranderen niet. */
export function headScriptHashes(): Promise<string[]> {
  hashes ??= Promise.all(
    headScripts().map(async (s) =>
      base64(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))
    )
  )
  return hashes
}
