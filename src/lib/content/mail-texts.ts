import { LANG_NAMES, type Lang } from "../i18n/markets"

// Klantmails die de shop zelf verstuurt: retour aangemeld en herroeping ontvangen. Nederlands is de bron.
// Bestelling, verzending en wachtwoord: rc-medusa, src/modules/resend/mail-texts.ts.
// De mail aan de klantenservice blijft altijd Nederlands.
const NBSP = "\u00a0"

const nl = {
  dear: (name: string) => `Beste ${name},`,
  questions: (email: string) => `Vragen? Beantwoord deze e-mail of mail naar ${email}.`,
  regards: "Met vriendelijke groet,",
  next: "Wat nu?",
  colon: ":",
  number: "Retournummer",
  reference: "Kenmerk",
  receivedOn: "Ontvangen op",
  order: "Bestelnummer",
  name: "Naam",
  email: "E-mail",
  items: "Artikelen",
  reason: "reden",
  products: "Product(en)",
  wholeOrder: "De hele bestelling",
  note: "Toelichting",
  returnSubject: (order: string | number) => `Je retour voor bestelling ${order} is aangemeld`,
  returnReceived: "We hebben je retouraanvraag ontvangen.",
  returnPrint: "Print het retourformulier uit je account en stop het bij het pakket. Geen printer? Schrijf je retournummer op een briefje.",
  returnSend: (address: string) => `Stuur het pakket naar: ${address}.`,
  withdrawSubject: (order: string) => `Ontvangstbevestiging: ontbinding bestelling ${order}`,
  withdrawReceived: (when: string) => `We hebben je verzoek om de overeenkomst te ontbinden (herroepen) ontvangen op ${when}.`,
  withdrawSend: (address: string) => `Stuur het product binnen 14 dagen na vandaag terug naar: ${address}. Vermeld je bestelnummer in of op het pakket.`,
  withdrawCost: "De kosten van het terugsturen zijn voor jouw rekening.",
  withdrawRefund:
    "We betalen het aankoopbedrag, inclusief de kosten voor standaardverzending, binnen 14 dagen terug via dezelfde betaalmethode. We mogen wachten tot we het product hebben ontvangen of je hebt aangetoond dat je het hebt teruggestuurd.",
}

export type CustomerMailTexts = typeof nl

const fr: CustomerMailTexts = {
  dear: (name) => `Bonjour ${name},`,
  questions: (email) => `Des questions${NBSP}? Répondez à cet e-mail ou écrivez à ${email}.`,
  regards: "Cordialement,",
  next: `Et maintenant${NBSP}?`,
  colon: `${NBSP}:`,
  number: "Numéro de retour",
  reference: "Référence",
  receivedOn: "Reçue le",
  order: "Numéro de commande",
  name: "Nom",
  email: "E-mail",
  items: "Articles",
  reason: "motif",
  products: "Produit(s)",
  wholeOrder: "Toute la commande",
  note: "Précisions",
  returnSubject: (order) => `Votre retour pour la commande ${order} est enregistré`,
  returnReceived: "Nous avons bien reçu votre demande de retour.",
  returnPrint: "Imprimez le formulaire de retour depuis votre compte et glissez-le dans le colis. Pas d'imprimante ? Notez votre numéro de retour sur un papier.".replace(" ?", `${NBSP}?`),
  returnSend: (address) => `Envoyez le colis à l'adresse suivante${NBSP}: ${address}.`,
  withdrawSubject: (order) => `Accusé de réception${NBSP}: rétractation pour la commande ${order}`,
  withdrawReceived: (when) => `Nous avons reçu votre demande de rétractation le ${when}.`,
  withdrawSend: (address) => `Renvoyez le produit dans les 14 jours à compter d'aujourd'hui à l'adresse suivante${NBSP}: ${address}. Indiquez votre numéro de commande dans ou sur le colis.`,
  withdrawCost: "Les frais de renvoi sont à votre charge.",
  withdrawRefund:
    "Nous remboursons le montant de l'achat, y compris les frais de livraison standard, dans les 14 jours, par le même moyen de paiement. Nous pouvons attendre d'avoir reçu le produit ou que vous ayez prouvé l'avoir renvoyé.",
}

const en: CustomerMailTexts = {
  dear: (name) => `Dear ${name},`,
  questions: (email) => `Any questions? Reply to this email or write to ${email}.`,
  regards: "Kind regards,",
  next: "What happens next?",
  colon: ":",
  number: "Return number",
  reference: "Reference",
  receivedOn: "Received on",
  order: "Order number",
  name: "Name",
  email: "Email",
  items: "Items",
  reason: "reason",
  products: "Product(s)",
  wholeOrder: "The whole order",
  note: "Comments",
  returnSubject: (order) => `Your return for order ${order} has been registered`,
  returnReceived: "We have received your return request.",
  returnPrint: "Print the return form from your account and put it in the parcel. No printer? Write your return number on a piece of paper.",
  returnSend: (address) => `Send the parcel to: ${address}.`,
  withdrawSubject: (order) => `Acknowledgement of receipt: withdrawal from order ${order}`,
  withdrawReceived: (when) => `We received your request to withdraw from the contract on ${when}.`,
  withdrawSend: (address) => `Send the product back within 14 days of today to: ${address}. Put your order number in or on the parcel.`,
  withdrawCost: "You pay the cost of returning it.",
  withdrawRefund:
    "We'll refund the purchase price, including the cost of standard delivery, within 14 days, using the same payment method. We may wait until we have the product back or you have shown that you have sent it back.",
}

// CONCEPT: nog niet nagelezen door een moedertaalspreker.
const de: CustomerMailTexts = {
  dear: (name) => `Guten Tag ${name},`,
  questions: (email) => `Fragen? Antworten Sie auf diese E-Mail oder schreiben Sie an ${email}.`,
  regards: "Mit freundlichen Grüßen",
  next: "Wie geht es weiter?",
  colon: ":",
  number: "Rücksendenummer",
  reference: "Referenz",
  receivedOn: "Eingegangen am",
  order: "Bestellnummer",
  name: "Name",
  email: "E-Mail",
  items: "Artikel",
  reason: "Grund",
  products: "Produkt(e)",
  wholeOrder: "Die gesamte Bestellung",
  note: "Anmerkung",
  returnSubject: (order) => `Ihre Rücksendung zur Bestellung ${order} ist angemeldet`,
  returnReceived: "wir haben Ihre Rücksendeanfrage erhalten.",
  returnPrint: "Drucken Sie das Rücksendeformular aus Ihrem Konto aus und legen Sie es dem Paket bei. Kein Drucker? Notieren Sie Ihre Rücksendenummer auf einem Zettel.",
  returnSend: (address) => `Senden Sie das Paket an: ${address}.`,
  withdrawSubject: (order) => `Eingangsbestätigung: Widerruf der Bestellung ${order}`,
  withdrawReceived: (when) => `wir haben Ihren Widerruf des Vertrags am ${when} erhalten.`,
  withdrawSend: (address) => `Senden Sie das Produkt innerhalb von 14 Tagen ab heute zurück an: ${address}. Geben Sie Ihre Bestellnummer im oder auf dem Paket an.`,
  withdrawCost: "Die Kosten der Rücksendung tragen Sie.",
  withdrawRefund:
    "Wir erstatten den Kaufbetrag einschließlich der Kosten für den Standardversand innerhalb von 14 Tagen über dieselbe Zahlungsart. Wir dürfen damit warten, bis wir das Produkt erhalten haben oder Sie nachgewiesen haben, dass Sie es zurückgesendet haben.",
}

/** Extra regel in de mail aan de klantenservice als de klant geen Nederlands gebruikt. */
export const customerLanguage = (lang: Lang): string => (lang === "nl" ? "" : `\nTaal van de klant: ${LANG_NAMES[lang]}`)

export const CUSTOMER_MAIL_TEXTS: Record<Lang, CustomerMailTexts> = { nl, fr, en, de }
