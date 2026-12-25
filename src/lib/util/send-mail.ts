import "server-only"

import type { MailText } from "./withdrawal"

/**
 * Mail uit de shop zelf (herroeping, retouraanvraag) via Resend. Geeft false als de mail niet weg is,
 * ook als RESEND_API_KEY of MAIL_FROM ontbreekt; de aanroeper vertelt de klant dan wat hij zelf kan doen.
 */
export async function sendMail(
  label: string,
  to: string,
  mail: MailText,
  replyTo: string
): Promise<boolean> {
  const key = process.env.RESEND_API_KEY
  const from = process.env.MAIL_FROM
  if (!key || !from) return false

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: replyTo,
        subject: mail.subject,
        text: mail.text,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) {
      console.error(`[${label}] mail niet verstuurd (status ${res.status})`)
    }
    return res.ok
  } catch {
    console.error(`[${label}] mail niet verstuurd (netwerkfout)`)
    return false
  }
}
