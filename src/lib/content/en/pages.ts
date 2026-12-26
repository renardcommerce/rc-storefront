// CONCEPT: Engelse klantenservice- en juridische teksten, nog niet nagelezen door een moedertaalspreker. Niet juridisch gecontroleerd: niet publiceren zonder controle.
// Zelfde slugs, volgorde en blokken als CONTENT_PAGES in ../pages.ts. Wijzigt daar een tekst, wijzig hem dan ook hier.
// Herroepingsteksten volgen de Engelse tekst van bijlage I bij Richtlijn 2011/83/EU waar de Nederlandse bron dat ook doet.
import { levertijdTekst } from "../../util/levering"
import {
  COMPANY,
  RETURN_ADDRESS,
  type ContentBlock,
  type ContentPage,
} from "../pages"

const DELIVERY_TIME = levertijdTekst(undefined, "en")

// Zelfde knoptekst overal. Nog te bevestigen door de jurist: of dit de wettelijk voorgeschreven Engelse tekst is.
const BUTTON = "Withdraw from contract here"

// Alle betaalmethoden die live actief zijn. Verandert dat in Mollie, pas het dan hier aan.
const PAYMENT_METHODS = "iDEAL, Bancontact, credit card, PayPal, Apple Pay and Google Pay"

const companyBlock: ContentBlock = {
  type: "ul",
  items: [
    `${COMPANY.brand} is the trading name of ${COMPANY.legalName}`,
    `Address: ${COMPANY.address}`,
    `Email: ${COMPANY.email}`,
    `KvK number (Dutch Chamber of Commerce): ${COMPANY.kvk}`,
    `VAT number: ${COMPANY.vat}`,
    ...(COMPANY.phone ? [`Telephone: ${COMPANY.phone}`] : []),
  ],
}

const CONTACT_LINE = [
  COMPANY.legalName,
  COMPANY.address,
  ...(COMPANY.phone ? [`telephone ${COMPANY.phone}`] : []),
  COMPANY.email,
].join(", ")

const SHIPPING_TEXT = "Delivery costs €6.95 (including VAT). Delivery is free for orders of €20 or more. This applies to orders in the Netherlands and Belgium."

export const enPages: Record<string, ContentPage> = {
  faq: {
    title: "Frequently asked questions",
    description: "Answers to frequently asked questions about ordering, delivery, payment and returns.",
    blocks: [
      { type: "p", text: "Here you will find answers to the most frequently asked questions. Is your question not listed? Contact us and we will be happy to help." },
      { type: "h", text: "How much does delivery cost?" },
      { type: "p", text: SHIPPING_TEXT },
      { type: "h", text: "Which countries do you deliver to?" },
      { type: "p", text: "We deliver to consumers in the Netherlands and Belgium." },
      { type: "h", text: "What is the delivery time?" },
      { type: "p", text: `The delivery time is ${DELIVERY_TIME}. As soon as your parcel is on its way, you will receive a message from us.` },
      { type: "h", text: "How can I pay?" },
      { type: "p", text: `You can pay with ${PAYMENT_METHODS}. The methods available on your device are shown at checkout.` },
      { type: "h", text: "Can I return my order?" },
      { type: "p", text: `Yes. You have a cooling-off period of 14 days from receipt of your order. You bear the cost of returning the goods. You can withdraw online using the "${BUTTON}" button on the Withdraw from an order page or with your order in your account. The Returns and withdrawal page explains exactly how it works. The return address is ${RETURN_ADDRESS}.` },
      { type: "h", text: "What if my product is defective?" },
      { type: "p", text: "Contact us, preferably with your order number and a photo. Under Dutch law you have a legal guarantee of conformity: a product must work as you can reasonably expect it to." },
    ],
  },
  contact: {
    title: "Contact",
    description: `Contact ${COMPANY.brand}.`,
    blocks: [
      { type: "p", text: "Do you have a question about a product or your order? Send us an email and we will reply in English. If your question is about an order, always include your order number." },
      { type: "h", text: "Our details" },
      companyBlock,
      { type: "h", text: "Changed your mind about your purchase?" },
      { type: "p", text: "You can withdraw from your order online within 14 days of receiving it. You will immediately receive an acknowledgement of receipt by email." },
      { type: "link", text: BUTTON, href: "/herroepen", variant: "secondary" },
    ],
  },
  verzending: {
    title: "Delivery",
    description: `Everything about delivery costs and delivery at ${COMPANY.brand}.`,
    blocks: [
      { type: "h", text: "Delivery costs" },
      { type: "p", text: SHIPPING_TEXT },
      { type: "h", text: "Delivery area" },
      { type: "p", text: "We deliver to consumers in the Netherlands and Belgium." },
      { type: "h", text: "Delivery time" },
      { type: "p", text: `The delivery time is ${DELIVERY_TIME}.` },
      { type: "h", text: "Parcel damaged or not received?" },
      { type: "p", text: `Contact us at ${COMPANY.email} and we will look into it for you.` },
    ],
  },
  retourneren: {
    title: "Returns and withdrawal",
    description: "14-day cooling-off period: how to withdraw from your order, send it back and get your money back.",
    blocks: [
      { type: "h", text: "14-day cooling-off period" },
      { type: "p", text: "You have the right to withdraw from this contract within 14 days without giving any reason. The withdrawal period expires 14 days after the day on which you, or a third party indicated by you (other than the carrier), received the product. If you order several products in one order and they are delivered separately, the period runs until 14 days after you receive the last product." },
      { type: "link", text: BUTTON, href: "/herroepen" },
      { type: "h", text: "How to withdraw" },
      { type: "ul", items: [
        `Online (fastest): use the button above, or open your order in your account and choose "${BUTTON}". Enter your order number and email address and confirm. You will immediately receive an acknowledgement of receipt by email, showing the date and time.`,
        `By email or post: inform us by an unequivocal statement that you withdraw from the contract. Our details: ${CONTACT_LINE}. You may use the model withdrawal form for this, but it is not obligatory.`,
        "You are in time if you send your withdrawal before the cooling-off period has expired.",
      ] },
      { type: "link", text: "Model withdrawal form", href: "/content/modelformulier-herroeping", variant: "secondary" },
      { type: "h", text: "Sending the product back" },
      { type: "p", text: `Send the product back as soon as possible, and no later than 14 days after the day on which you withdrew from the contract. You are in time if you send the product before those 14 days have expired. Returns (from the Netherlands and Belgium) go to: ${RETURN_ADDRESS}. Include your order number or return number in or on the parcel. Do not send returns to our correspondence address in Fochteloo.` },
      { type: "link", text: "Register a return in your account", href: "/account/orders", variant: "secondary" },
      { type: "h", text: "Cost of returning the product" },
      { type: "p", text: "You bear the direct cost of returning the product. We recommend sending your parcel with tracking and keeping the proof of postage." },
      { type: "h", text: "Refund" },
      { type: "p", text: "If you withdraw from the contract, we will refund all payments you have made up to that point, including the cost of standard delivery. We will do this as soon as possible, and no later than 14 days after we receive your withdrawal. If you chose a more expensive type of delivery than the least expensive standard delivery we offer, we will not refund those extra costs. We will refund you using the same payment method you used to pay, unless you expressly agree to something else; you will not be charged any fees for the refund. We may withhold the refund until we have received the product back or until you have supplied evidence of having sent it back, whichever is the earliest." },
      { type: "h", text: "Condition of the product" },
      { type: "p", text: "You may unpack and inspect the product as you would in a shop, to establish its nature, characteristics and functioning. You are only liable for any diminished value that results from using the product more than is necessary for this. If possible, send the product back in its original packaging." },
      { type: "h", text: "Defective product" },
      { type: "p", text: "Have you received a defective or incorrect product? Contact us. Under Dutch law you are always entitled to a product that works as you can reasonably expect it to (legal guarantee of conformity). This is separate from your cooling-off period." },
    ],
  },
  "modelformulier-herroeping": {
    title: "Model withdrawal form",
    description: `The statutory model form for withdrawing from your purchase at ${COMPANY.brand}. Print it or save it as a PDF.`,
    blocks: [
      { type: "p", text: "Only complete and return this form if you wish to withdraw from the contract. You do not have to use this form: you can also withdraw online or send an ordinary email." },
      { type: "print", text: "Print the form or save it as a PDF" },
      { type: "h", text: "Model withdrawal form" },
      { type: "p", text: "(complete and return this form only if you wish to withdraw from the contract)" },
      { type: "ul", items: [
        `To: ${CONTACT_LINE}`,
        "I/We (*) hereby give notice that I/We (*) withdraw from my/our (*) contract of sale of the following goods:",
        "…………………………………………………………",
        "Ordered on (*) / Received on (*): ……………………",
        "Order number (not required, but helpful): ……………………",
        "Name of consumer(s): ……………………",
        "Address of consumer(s): ……………………",
        "Signature of consumer(s) (only if this form is notified on paper): ……………………",
        "Date: ……………………",
      ] },
      { type: "p", text: "(*) Delete as appropriate." },
      { type: "h", text: "Where to send it?" },
      { type: "p", text: `Send the completed form by email to ${COMPANY.email} or by post to ${COMPANY.legalName}, ${COMPANY.address}. Send the product itself to our return address: ${RETURN_ADDRESS}.` },
      { type: "link", text: `Prefer to do it online? ${BUTTON}`, href: "/herroepen", variant: "secondary" },
    ],
  },
  "algemene-voorwaarden": {
    title: "Terms and conditions",
    description: `The terms and conditions of ${COMPANY.brand}.`,
    blocks: [
      { type: "h", text: "1. Who we are" },
      companyBlock,
      { type: "h", text: "2. Applicability" },
      { type: "p", text: `These terms and conditions apply to every offer made by ${COMPANY.brand} and to every contract concluded with consumers through this webshop. You can save or print these terms and conditions at any time. They are available to you on this page before you order.` },
      { type: "h", text: "3. Offers and prices" },
      { type: "p", text: "All prices are in euros and include VAT. We are not bound by obvious mistakes or errors in the offer." },
      { type: "h", text: "4. Delivery costs" },
      { type: "p", text: SHIPPING_TEXT },
      { type: "h", text: "5. The contract" },
      { type: "p", text: "The contract is concluded as soon as you have placed your order. You will receive confirmation of this by email. We may refuse an order if there is a valid reason to do so, for example if a product is no longer available; in that case we will refund any amounts already paid." },
      { type: "h", text: "6. Payment" },
      { type: "p", text: `You pay when you place your order. You can pay with ${PAYMENT_METHODS}. The available payment methods are shown at checkout. Payments are processed by our payment service provider Mollie. We do not see or receive your full bank or card details.` },
      { type: "h", text: "7. Delivery" },
      { type: "p", text: `We deliver to consumers in the Netherlands and Belgium, to the address you provide with your order. The delivery time is ${DELIVERY_TIME}. If we cannot deliver within the agreed or statutory period, we will let you know. The risk of damage or loss passes to you at the moment you receive the product.` },
      { type: "h", text: "8. Right of withdrawal (cooling-off period)" },
      { type: "p", text: `You can withdraw from the contract within 14 days of receiving the product without giving any reason. You can do this online using the "${BUTTON}" button (on the Withdraw from an order page and with your order in your account), by email or by post, using the model withdrawal form if you wish. After withdrawing online, you will immediately receive an acknowledgement of receipt by email. You must send the product back within 14 days of your withdrawal to ${RETURN_ADDRESS}. You bear the direct cost of returning the product. We will refund the purchase price, including the cost of standard delivery, no later than 14 days after we receive your withdrawal; we may wait until we have received the product back or you have supplied evidence of having sent it back. The full procedure is set out on the Returns and withdrawal page.` },
      { type: "h", text: "9. Guarantee" },
      { type: "p", text: "Our products conform to the contract and to what you can reasonably expect. Your legal guarantee of conformity under Dutch law always remains in force." },
      { type: "h", text: "10. Complaints" },
      { type: "p", text: `If you have a complaint, report it as soon as possible after discovering the problem, preferably by email to ${COMPANY.email}. If we cannot resolve it together, you can bring the matter before the competent court.` },
      { type: "h", text: "11. Personal data" },
      { type: "p", text: "Our privacy policy explains how we handle your personal data." },
      { type: "h", text: "12. Governing law" },
      { type: "p", text: "These terms and conditions and all contracts are governed by Dutch law. Mandatory consumer protection in the country where you live (for example Belgium) remains in force." },
    ],
  },
  privacybeleid: {
    title: "Privacy policy",
    description: `How ${COMPANY.brand} handles your personal data.`,
    blocks: [
      { type: "p", text: "We handle your personal data with care and comply with the General Data Protection Regulation (GDPR). Below you can read which data we process, why, for how long and with whom we share it." },
      { type: "h", text: "Data controller" },
      companyBlock,
      { type: "h", text: "Which data we process" },
      { type: "ul", items: [
        "Contact and address details: name, address, email address and (if you provide it) telephone number",
        "Order details: products, amounts, delivery method and payment status",
        "Payment details: the payment method and the status of your payment (we do not see your full bank or card details; Mollie processes those)",
        "Account details if you create an account: email address, name and your password (stored in encrypted form)",
        "Messages to our customer service, returns and withdrawal requests",
        "Technical data: your IP address, only for a short time, to secure the webshop and prevent misuse of forms",
        "Only with your consent: data about your visit (pages viewed, device and browser, your approximate region) and about your order (order number, products and amount), via Google Analytics and Google Ads. For these measurements we do not send your name, address or email address to Google",
        "Only if you click the Google Customer Reviews button yourself after ordering: your email address, order number, delivery country and expected delivery date",
      ] },
      { type: "h", text: "Purposes and legal bases" },
      { type: "ul", items: [
        "Processing your order, payment, dispatch and delivery – performance of the contract",
        "Managing your account – performance of the contract",
        "Handling returns, withdrawals, guarantee claims and complaints – performance of the contract and legal obligation",
        "Keeping order and invoice details for the tax authorities – legal obligation",
        "Securing the webshop and preventing misuse – legitimate interest",
        "Measuring how the webshop is used and whether our Google ads lead to an order – only with your consent",
        "Letting Google ask about your experience after delivery (Google Customer Reviews) – only with your consent",
      ] },
      { type: "p", text: "We do not send you newsletters or advertising by email, we do not sell your data and we do not make automated decisions about you. Only if you consent to marketing cookies may Google use your visit to measure and tailor our ads." },
      { type: "h", text: "How long we keep data" },
      { type: "ul", items: [
        "Order and invoice details: 7 years, because of the statutory tax retention obligation",
        "Your account: for as long as your account exists; if you delete it or ask us to, we erase your account details (we do keep order details for as long as the tax retention obligation applies)",
        "Messages to customer service, returns and withdrawal requests: up to 2 years after they have been dealt with",
        "IP address for securing forms: no more than 10 minutes",
        "Analytics data in Google Analytics (only with consent): no more than 14 months",
      ] },
      { type: "h", text: "Who we share data with" },
      { type: "p", text: "We only share the data that is necessary, with parties that help us run the webshop. We have made agreements with processors on security and confidentiality." },
      { type: "ul", items: [
        "Hetzner Online GmbH (EU): hosting of the server on which the webshop and your data are stored",
        "Medusa: the webshop software, which runs on our own server at Hetzner",
        "Mollie B.V. (Netherlands): processing payments",
        "Resend: sending emails, such as your order confirmation and the acknowledgement of receipt of a withdrawal",
        "Fulfilment: E-Freight Forwarding BV (storage, packing, dispatch and processing of returns), via the order platform ChannelDock: name, address, email address, telephone number (if you provide it) and products ordered",
        "The carrier that delivers your parcel: name, address and, where necessary, email address for tracking",
        "Google Ireland Ltd. (Ireland): Google Analytics and Google Ads, only if you consent to this: data about your visit and your order, without your name, address or email address",
        "Google Ireland Ltd. (Ireland), for Google Customer Reviews: only if you click the button yourself after ordering. Google is itself responsible for what it does with this data; see Google's privacy policy (policies.google.com/privacy)",
      ] },
      { type: "p", text: "Resend is based in the United States, and Google may also process data in the United States. Data that ends up there is only transferred with appropriate safeguards in accordance with the GDPR, such as the European Commission's standard contractual clauses or the EU-US Data Privacy Framework." },
      { type: "h", text: "Cookies" },
      { type: "p", text: "Functional cookies are needed to make the webshop work; we always place these. We only place analytics and marketing cookies with your consent. On your first visit we ask for this through a cookie banner; without consent we do not load any Google script and nothing is sent to Google, unless you click the Google Customer Reviews button yourself after ordering. You can change or withdraw your choice at any time via \"Cookie settings\" at the bottom of every page. We will ask you again after one year." },
      { type: "ul", items: [
        "_medusa_cart_id: remembers your basket (7 days)",
        "_medusa_jwt: keeps you logged in to your account (1 day, or until you log out)",
        "_medusa_cache_id: makes sure you see the correct, current version of pages (1 day)",
        "_medusa_locale: remembers your language choice, only if you change it (1 year)",
        "_rc_market: brings you back after payment to the language you ordered in, only if you check out in French, English or German (1 day)",
        "rc-consent (in your browser, not a cookie): remembers your cookie choice (1 year)",
      ] },
      { type: "p", text: "Only with your consent:" },
      { type: "ul", items: [
        "_ga and _ga_<ID> (Google Analytics, consent for analytics): recognise your browser on your next visit, so that we can count visits and orders (2 years)",
        "_gcl_au and similar Google Ads cookies (consent for marketing): link a click on our ad to an order (90 days)",
        "Google cookies in the Google Customer Reviews window: only if you click the button. Google can place and read them; you can manage or delete them in your browser",
      ] },
      { type: "h", text: "Security" },
      { type: "p", text: "The webshop uses an encrypted connection (https). Only people who need it for their work have access to your data." },
      { type: "h", text: "Your rights" },
      { type: "p", text: `You have the right to access your data, to have it corrected or erased, to have its processing restricted, to have your data transferred (data portability) and to object to processing based on our legitimate interest. Send your request to ${COMPANY.email}. We will respond within one month; for complex requests this may be extended by two months, in which case we will let you know. To prevent misuse, we may ask you to confirm your identity.` },
      { type: "p", text: "If you are not satisfied with how we handle your data, please let us know first. You can also lodge a complaint with the Autoriteit Persoonsgegevens (the Dutch Data Protection Authority) or the Gegevensbeschermingsautoriteit (the Belgian Data Protection Authority)." },
      { type: "h", text: "Changes" },
      { type: "p", text: "We may amend this privacy policy. The current version is always available on this page." },
    ],
  },
}
