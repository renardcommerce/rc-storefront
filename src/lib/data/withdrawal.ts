"use server"

// Ontbindingsfunctie (herroepingsknop): ontvangt het verzoek en mailt het naar
// de klantenservice plus een ontvangstbevestiging naar de klant (via Resend).
//
// Nodig op de server (Coolify, runtime): RESEND_API_KEY en MAIL_FROM
// (bv. "RC Choice <service@…>" op een domein dat in Resend geverifieerd is).
// Optioneel: WITHDRAWAL_TO (standaard COMPANY.email).
// Zonder die variabelen wordt er niets verstuurd en krijgt de klant eerlijk te
// zien dat het verzoek nog niet binnen is, met een knop om het zelf te mailen.

import { headers } from "next/headers"

import { COMPANY, RETURN_ADDRESS } from "@lib/content/pages"
import { clientIp, createLimiter } from "@lib/util/rate-limit"
import {
  buildWithdrawalMails,
  formatReceivedAt,
  MailText,
  parseWithdrawal,
  withdrawalMailto,
  WithdrawalErrors,
} from "@lib/util/withdrawal"

export type WithdrawalState = {
  status: "idle" | "invalid" | "sent" | "not_sent"
  errors?: WithdrawalErrors
  /** Waarden terug in het formulier na een fout. */
  values?: Record<string, string>
  reference?: string
  receivedAt?: string
  /** Kopie van het verzoek, zodat de klant het kan bewaren of printen. */
  summary?: string
  /** Of de ontvangstbevestiging naar de klant is gemaild. */
  customerMailed?: boolean
  /** mailto-link als automatisch versturen niet lukte. */
  mailto?: string
  message?: string
}

// Rem tegen misbruik: max. 5 verzoeken per IP per 10 minuten. Daarnaast max. 3 bevestigingen per
// e-mailadres per uur, zodat niemand via dit formulier de mailbox van een ander kan vullen. Het
// verzoek zelf komt dan nog steeds bij ons binnen: het recht om te ontbinden blijft altijd open.
const ipLimited = createLimiter(5, 10 * 60 * 1000)
const recipientLimited = createLimiter(3, 60 * 60 * 1000)

async function sendMail(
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
      console.error(`[herroeping] mail niet verstuurd (status ${res.status})`)
    }
    return res.ok
  } catch {
    console.error("[herroeping] mail niet verstuurd (netwerkfout)")
    return false
  }
}

export async function submitWithdrawal(
  _prev: WithdrawalState,
  formData: FormData
): Promise<WithdrawalState> {
  // Honeypot: echte bezoekers vullen dit verborgen veld niet in.
  if (String(formData.get("website") ?? "")) {
    return { status: "idle" }
  }

  const { input, errors } = parseWithdrawal(formData)
  const values = {
    order_number: String(formData.get("order_number") ?? ""),
    email: String(formData.get("email") ?? ""),
    name: String(formData.get("name") ?? ""),
    products: String(formData.get("products") ?? ""),
    note: String(formData.get("note") ?? ""),
  }
  if (Object.keys(errors).length) {
    return { status: "invalid", errors, values }
  }

  const h = await headers()
  if (ipLimited(clientIp(h.get("x-forwarded-for")))) {
    return {
      status: "invalid",
      values,
      message: `Je hebt net al een paar verzoeken verstuurd. Probeer het over een paar minuten opnieuw of mail naar ${COMPANY.email}.`,
    }
  }

  const receivedAt = new Date()
  const shopTo = process.env.WITHDRAWAL_TO || COMPANY.email
  const { toShop, toCustomer, reference } = buildWithdrawalMails(
    input,
    receivedAt,
    { brand: COMPANY.brand, email: COMPANY.email, returnAddress: RETURN_ADDRESS }
  )

  const shopMailed = await sendMail(shopTo, toShop, input.email)
  if (!shopMailed) {
    // Niet doen alsof het gelukt is: de klant mailt het verzoek zelf.
    return {
      status: "not_sent",
      values,
      mailto: withdrawalMailto(COMPANY.email, toShop),
    }
  }

  const customerMailed =
    !recipientLimited(input.email.toLowerCase()) &&
    (await sendMail(input.email, toCustomer, COMPANY.email))
  console.info(`[herroeping] verzoek ontvangen: ${reference}`)

  return {
    status: "sent",
    reference,
    receivedAt: formatReceivedAt(receivedAt),
    summary: toCustomer.text,
    customerMailed,
  }
}
