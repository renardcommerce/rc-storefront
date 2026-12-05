// Ontbindingsfunctie (herroepingsknop): validatie en mailteksten.
// Pure functies, getest in withdrawal.test.ts. Versturen zit in lib/data/withdrawal.ts.

export type WithdrawalInput = {
  orderNumber: string
  email: string
  name: string
  /** Optioneel: welke producten; leeg = de hele bestelling. */
  products?: string
  /** Optioneel: een reden is niet verplicht. */
  note?: string
}

export type WithdrawalErrors = Partial<Record<keyof WithdrawalInput, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const clean = (s: unknown, max: number) =>
  String(s ?? "")
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max)

/** Bestelnummer zoals de klant het kent: cijfers/letters, eventueel met # of RC- ervoor. */
export function normalizeOrderNumber(raw: string): string {
  return raw
    .trim()
    .replace(/^#/, "")
    .replace(/^rc-?/i, "")
    .trim()
}

export function parseWithdrawal(form: {
  get: (k: string) => unknown
}): { input: WithdrawalInput; errors: WithdrawalErrors } {
  const input: WithdrawalInput = {
    orderNumber: normalizeOrderNumber(clean(form.get("order_number"), 40)),
    email: clean(form.get("email"), 200).toLowerCase(),
    name: clean(form.get("name"), 120),
    products: clean(form.get("products"), 1000),
    note: clean(form.get("note"), 1000),
  }
  const errors: WithdrawalErrors = {}
  if (!/^[0-9A-Za-z-]{1,30}$/.test(input.orderNumber)) {
    errors.orderNumber = "Vul je bestelnummer in (staat in je bevestigingsmail)."
  }
  if (!EMAIL_RE.test(input.email)) {
    errors.email = "Vul het e-mailadres in waarmee je hebt besteld."
  }
  if (input.name.length < 2) {
    errors.name = "Vul je naam in."
  }
  return { input, errors }
}

/** Datum en tijd in Nederlandse notatie, tijdzone Amsterdam. */
export function formatReceivedAt(d: Date): string {
  return new Intl.DateTimeFormat("nl-NL", {
    timeZone: "Europe/Amsterdam",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d)
}

/** Kenmerk van het verzoek: RC-ONT-<bestelnummer>-<jjjjmmddHHMM> (Amsterdamse tijd). */
export function withdrawalReference(orderNumber: string, d: Date): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("nl-NL", {
      timeZone: "Europe/Amsterdam",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
      .formatToParts(d)
      .map((x) => [x.type, x.value])
  )
  return `RC-ONT-${orderNumber}-${p.year}${p.month}${p.day}${p.hour}${p.minute}`
}

export type MailText = { subject: string; text: string }

export function buildWithdrawalMails(
  input: WithdrawalInput,
  receivedAt: Date,
  shop: { brand: string; email: string; returnAddress: string }
): { toShop: MailText; toCustomer: MailText; reference: string } {
  const reference = withdrawalReference(input.orderNumber, receivedAt)
  const when = formatReceivedAt(receivedAt)
  const products = input.products || "De hele bestelling"

  const details = [
    `Kenmerk: ${reference}`,
    `Ontvangen op: ${when}`,
    `Bestelnummer: ${input.orderNumber}`,
    `Naam: ${input.name}`,
    `E-mail: ${input.email}`,
    `Product(en): ${products}`,
    ...(input.note ? [`Toelichting: ${input.note}`] : []),
  ].join("\n")

  return {
    reference,
    toShop: {
      subject: `Ontbinding overeenkomst – bestelling ${input.orderNumber} (${reference})`,
      text: `Er is via de webshop een verzoek tot ontbinding (herroeping) ingediend.\n\n${details}\n\nControleer de bestelling en neem zo nodig contact op met de klant.`,
    },
    toCustomer: {
      subject: `Ontvangstbevestiging: ontbinding bestelling ${input.orderNumber}`,
      text: [
        `Beste ${input.name},`,
        "",
        `We hebben je verzoek om de overeenkomst te ontbinden (herroepen) ontvangen op ${when}.`,
        "",
        details,
        "",
        "Wat nu?",
        `- Stuur het product binnen 14 dagen na vandaag terug naar: ${shop.returnAddress}. Vermeld je bestelnummer in of op het pakket.`,
        "- De kosten van het terugsturen zijn voor jouw rekening.",
        "- We betalen het aankoopbedrag, inclusief de kosten voor standaardverzending, binnen 14 dagen terug via dezelfde betaalmethode. We mogen wachten tot we het product hebben ontvangen of je hebt aangetoond dat je het hebt teruggestuurd.",
        "",
        `Vragen? Beantwoord deze e-mail of mail naar ${shop.email}.`,
        "",
        `Met vriendelijke groet,`,
        shop.brand,
      ].join("\n"),
    },
  }
}

/** mailto-link als automatisch versturen niet lukt: de klant kan het verzoek zelf mailen. */
export function withdrawalMailto(to: string, mail: MailText): string {
  return `mailto:${to}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.text)}`
}
