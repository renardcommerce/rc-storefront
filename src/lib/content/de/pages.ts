// Duitse klantenservice- en juridische teksten. Live sinds 26-12-2026 na letterlijk ja van R; niet nagelezen door een jurist of moedertaalspreker. De Nederlandse tekst is leidend (melding boven elke juridische pagina).
// Zelfde slugs, volgorde en blokken als CONTENT_PAGES in ../pages.ts. Wijzigt daar een tekst, wijzig hem dan ook hier.
// Herroepingsteksten volgen de Duitse tekst van bijlage I bij Richtlijn 2011/83/EU waar de Nederlandse bron dat ook doet.
import { levertijdTekst } from "../../util/levering"
import {
  COMPANY,
  RETURN_ADDRESS,
  type ContentBlock,
  type ContentPage,
} from "../pages"

const LIEFERZEIT = levertijdTekst(undefined, "de")

// Zelfde knoptekst overal. Nog te bevestigen door de jurist: of dit de wettelijk voorgeschreven Duitse tekst is.
const BUTTON = "Vertrag hier widerrufen"

// Alle betaalmethoden die live actief zijn. Verandert dat in Mollie, pas het dan hier aan.
const PAYMENT_METHODS = "iDEAL, Bancontact, Kreditkarte, PayPal, Apple Pay und Google Pay"

const companyBlock: ContentBlock = {
  type: "ul",
  items: [
    `${COMPANY.brand} ist der Handelsname von ${COMPANY.legalName}`,
    `Adresse: ${COMPANY.address}`,
    `E-Mail: ${COMPANY.email}`,
    `KvK-Nummer (niederländisches Handelsregister): ${COMPANY.kvk}`,
    `USt-IdNr.: ${COMPANY.vat}`,
    ...(COMPANY.phone ? [`Telefon: ${COMPANY.phone}`] : []),
  ],
}

const CONTACT_LINE = [
  COMPANY.legalName,
  COMPANY.address,
  ...(COMPANY.phone ? [`Telefon ${COMPANY.phone}`] : []),
  COMPANY.email,
].join(", ")

const SHIPPING_TEXT = "Der Versand kostet 6,95 € (inkl. MwSt.). Ab einem Bestellwert von 20 € ist der Versand kostenlos. Das gilt für Bestellungen in den Niederlanden und in Belgien."

export const dePages: Record<string, ContentPage> = {
  faq: {
    title: "Häufig gestellte Fragen",
    description: "Antworten auf häufig gestellte Fragen zu Bestellung, Versand, Bezahlung und Rücksendung.",
    blocks: [
      { type: "p", text: "Hier finden Sie Antworten auf die am häufigsten gestellten Fragen. Ist Ihre Frage nicht dabei? Dann kontaktieren Sie uns, wir helfen Ihnen gern." },
      { type: "h", text: "Was kostet der Versand?" },
      { type: "p", text: SHIPPING_TEXT },
      { type: "h", text: "In welche Länder liefern Sie?" },
      { type: "p", text: "Wir liefern an Verbraucher in den Niederlanden und in Belgien." },
      { type: "h", text: "Wie lange dauert die Lieferung?" },
      { type: "p", text: `Die Lieferzeit beträgt ${LIEFERZEIT}. Sobald Ihr Paket unterwegs ist, erhalten Sie eine Nachricht von uns.` },
      { type: "h", text: "Wie kann ich bezahlen?" },
      { type: "p", text: `Sie können mit ${PAYMENT_METHODS} bezahlen. Welche Zahlungsarten auf Ihrem Gerät verfügbar sind, sehen Sie an der Kasse.` },
      { type: "h", text: "Kann ich meine Bestellung zurücksenden?" },
      { type: "p", text: `Ja. Sie haben ab Erhalt Ihrer Bestellung eine Widerrufsfrist von 14 Tagen. Die Kosten der Rücksendung tragen Sie. Online widerrufen können Sie über die Schaltfläche „${BUTTON}“ auf der Seite „Bestellung widerrufen“ oder bei Ihrer Bestellung in Ihrem Kundenkonto. Auf der Seite „Rücksendung & Widerruf“ lesen Sie genau, wie es funktioniert. Die Rücksendeadresse lautet: ${RETURN_ADDRESS}.` },
      { type: "h", text: "Was ist, wenn mein Produkt defekt ist?" },
      { type: "p", text: "Kontaktieren Sie uns, am besten mit Ihrer Bestellnummer und einem Foto. Nach niederländischem Recht haben Sie Anspruch auf die gesetzliche Gewährleistung: Ein Produkt muss so funktionieren, wie Sie es vernünftigerweise erwarten dürfen." },
    ],
  },
  contact: {
    title: "Kontakt",
    description: `Nehmen Sie Kontakt mit ${COMPANY.brand} auf.`,
    blocks: [
      { type: "p", text: "Haben Sie eine Frage zu einem Produkt oder zu Ihrer Bestellung? Schreiben Sie uns eine E-Mail, wir antworten Ihnen auf Deutsch. Geben Sie bei Fragen zu einer Bestellung bitte immer Ihre Bestellnummer an." },
      { type: "h", text: "Unsere Angaben" },
      companyBlock,
      { type: "h", text: "Haben Sie es sich anders überlegt?" },
      { type: "p", text: "Innerhalb von 14 Tagen nach Erhalt können Sie Ihre Bestellung online widerrufen. Sie erhalten sofort eine Eingangsbestätigung per E-Mail." },
      { type: "link", text: BUTTON, href: "/herroepen", variant: "secondary" },
    ],
  },
  verzending: {
    title: "Versand & Lieferung",
    description: `Alles über Versandkosten und Lieferung bei ${COMPANY.brand}.`,
    blocks: [
      { type: "h", text: "Versandkosten" },
      { type: "p", text: SHIPPING_TEXT },
      { type: "h", text: "Liefergebiet" },
      { type: "p", text: "Wir liefern an Verbraucher in den Niederlanden und in Belgien." },
      { type: "h", text: "Lieferzeit" },
      { type: "p", text: `Die Lieferzeit beträgt ${LIEFERZEIT}.` },
      { type: "h", text: "Paket beschädigt oder nicht angekommen?" },
      { type: "p", text: `Schreiben Sie uns an ${COMPANY.email}, dann klären wir das für Sie.` },
    ],
  },
  retourneren: {
    title: "Rücksendung & Widerruf",
    description: "14 Tage Widerrufsfrist: So widerrufen Sie Ihre Bestellung, senden sie zurück und erhalten Ihr Geld zurück.",
    blocks: [
      { type: "h", text: "14 Tage Widerrufsfrist" },
      { type: "p", text: "Sie haben das Recht, den Vertrag innerhalb von 14 Tagen ohne Angabe von Gründen zu widerrufen. Die Widerrufsfrist endet 14 Tage nach dem Tag, an dem Sie oder ein von Ihnen benannter Dritter, der nicht der Beförderer ist, das Produkt erhalten haben. Bestellen Sie in einer Bestellung mehrere Produkte, die getrennt geliefert werden, läuft die Frist bis 14 Tage nach Erhalt des letzten Produkts." },
      { type: "link", text: BUTTON, href: "/herroepen" },
      { type: "h", text: "So widerrufen Sie" },
      { type: "ul", items: [
        `Online (am schnellsten): Nutzen Sie die Schaltfläche oben oder öffnen Sie Ihre Bestellung in Ihrem Kundenkonto und wählen Sie „${BUTTON}“. Geben Sie Ihre Bestellnummer und Ihre E-Mail-Adresse ein und bestätigen Sie. Sie erhalten sofort eine Eingangsbestätigung per E-Mail mit Datum und Uhrzeit.`,
        `Per E-Mail oder Post: Teilen Sie uns mit einer eindeutigen Erklärung mit, dass Sie den Vertrag widerrufen. Unsere Angaben: ${CONTACT_LINE}. Sie können dafür das Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.`,
        "Zur Wahrung der Frist reicht es aus, dass Sie Ihren Widerruf vor Ablauf der Widerrufsfrist absenden.",
      ] },
      { type: "link", text: "Muster-Widerrufsformular", href: "/content/modelformulier-herroeping", variant: "secondary" },
      { type: "h", text: "Produkt zurücksenden" },
      { type: "p", text: `Senden Sie das Produkt so schnell wie möglich zurück, spätestens jedoch 14 Tage nach dem Tag, an dem Sie den Vertrag widerrufen haben. Die Frist ist gewahrt, wenn Sie das Produkt vor Ablauf dieser 14 Tage absenden. Rücksendungen (aus den Niederlanden und aus Belgien) gehen an: ${RETURN_ADDRESS}. Geben Sie Ihre Bestellnummer oder Rücksendenummer im oder auf dem Paket an. Schicken Sie Rücksendungen nicht an unsere Korrespondenzadresse in Fochteloo.` },
      { type: "link", text: "Rücksendung im Kundenkonto anmelden", href: "/account/orders", variant: "secondary" },
      { type: "h", text: "Kosten der Rücksendung" },
      { type: "p", text: "Sie tragen die unmittelbaren Kosten der Rücksendung. Verschicken Sie Ihr Paket am besten mit Sendungsverfolgung und bewahren Sie den Einlieferungsbeleg auf." },
      { type: "h", text: "Erstattung" },
      { type: "p", text: "Wenn Sie den Vertrag widerrufen, erstatten wir Ihnen alle Zahlungen, die Sie bis dahin geleistet haben, einschließlich der Kosten für den Standardversand. Das tun wir so schnell wie möglich, spätestens jedoch 14 Tage nach Eingang Ihres Widerrufs bei uns. Haben Sie eine teurere Versandart als den günstigsten von uns angebotenen Standardversand gewählt, erstatten wir diese Mehrkosten nicht. Für die Erstattung verwenden wir dieselbe Zahlungsart, mit der Sie bezahlt haben, es sei denn, Sie stimmen ausdrücklich einer anderen zu; für die Erstattung entstehen Ihnen keine Kosten. Wir können die Erstattung zurückhalten, bis wir das Produkt zurückerhalten haben oder bis Sie nachgewiesen haben, dass Sie es zurückgesandt haben, je nachdem, was zuerst eintritt." },
      { type: "h", text: "Zustand des Produkts" },
      { type: "p", text: "Sie dürfen das Produkt auspacken und so ansehen, wie Sie es auch in einem Geschäft tun würden, um Beschaffenheit, Eigenschaften und Funktionsweise zu prüfen. Sie haften nur für einen Wertverlust, der dadurch entsteht, dass Sie das Produkt mehr benutzt haben, als dafür nötig ist. Senden Sie das Produkt möglichst in der Originalverpackung zurück." },
      { type: "h", text: "Defektes Produkt" },
      { type: "p", text: "Haben Sie ein defektes oder falsches Produkt erhalten? Kontaktieren Sie uns. Nach niederländischem Recht haben Sie immer Anspruch auf ein Produkt, das so funktioniert, wie Sie es vernünftigerweise erwarten dürfen (gesetzliche Gewährleistung). Das gilt unabhängig von Ihrer Widerrufsfrist." },
    ],
  },
  "modelformulier-herroeping": {
    title: "Muster-Widerrufsformular",
    description: `Das gesetzliche Musterformular, um Ihren Kauf bei ${COMPANY.brand} zu widerrufen. Zum Ausdrucken oder Speichern als PDF.`,
    blocks: [
      { type: "p", text: "Füllen Sie dieses Formular nur aus und senden Sie es nur zurück, wenn Sie den Vertrag widerrufen möchten. Sie müssen dieses Formular nicht verwenden: Sie können auch online oder mit einer einfachen E-Mail widerrufen." },
      { type: "print", text: "Formular drucken oder als PDF speichern" },
      { type: "h", text: "Muster-Widerrufsformular" },
      { type: "p", text: "(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)" },
      { type: "ul", items: [
        `An: ${CONTACT_LINE}`,
        "Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren:",
        "…………………………………………………………",
        "Bestellt am (*) / Erhalten am (*): ……………………",
        "Bestellnummer (nicht erforderlich, aber hilfreich): ……………………",
        "Name des/der Verbraucher(s): ……………………",
        "Anschrift des/der Verbraucher(s): ……………………",
        "Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier): ……………………",
        "Datum: ……………………",
      ] },
      { type: "p", text: "(*) Unzutreffendes streichen." },
      { type: "h", text: "Wohin damit?" },
      { type: "p", text: `Senden Sie das ausgefüllte Formular per E-Mail an ${COMPANY.email} oder per Post an ${COMPANY.legalName}, ${COMPANY.address}. Das Produkt selbst senden Sie an unsere Rücksendeadresse: ${RETURN_ADDRESS}.` },
      { type: "link", text: `Lieber online? ${BUTTON}`, href: "/herroepen", variant: "secondary" },
    ],
  },
  "algemene-voorwaarden": {
    title: "Allgemeine Geschäftsbedingungen",
    description: `Die Allgemeinen Geschäftsbedingungen (AGB) von ${COMPANY.brand}.`,
    blocks: [
      { type: "h", text: "1. Wer wir sind" },
      companyBlock,
      { type: "h", text: "2. Geltungsbereich" },
      { type: "p", text: `Diese Geschäftsbedingungen gelten für jedes Angebot von ${COMPANY.brand} und für jeden Vertrag, der über diesen Onlineshop mit Verbrauchern zustande kommt. Sie können diese Geschäftsbedingungen jederzeit speichern oder ausdrucken. Schon vor Ihrer Bestellung stehen sie auf dieser Seite für Sie bereit.` },
      { type: "h", text: "3. Angebot und Preise" },
      { type: "p", text: "Alle Preise sind in Euro angegeben und enthalten die Mehrwertsteuer. Offensichtliche Irrtümer oder Fehler im Angebot binden uns nicht." },
      { type: "h", text: "4. Versandkosten" },
      { type: "p", text: SHIPPING_TEXT },
      { type: "h", text: "5. Der Vertrag" },
      { type: "p", text: "Der Vertrag kommt zustande, sobald Sie Ihre Bestellung aufgegeben haben. Sie erhalten darüber eine Bestätigung per E-Mail. Wir dürfen eine Bestellung ablehnen, wenn es dafür einen triftigen Grund gibt, zum Beispiel wenn ein Produkt nicht mehr lieferbar ist; bereits gezahlte Beträge erstatten wir dann." },
      { type: "h", text: "6. Zahlung" },
      { type: "p", text: `Sie bezahlen, wenn Sie Ihre Bestellung aufgeben. Möglich ist die Zahlung mit ${PAYMENT_METHODS}. Welche Zahlungsarten verfügbar sind, sehen Sie an der Kasse. Zahlungen werden von unserem Zahlungsdienstleister Mollie abgewickelt. Ihre vollständigen Bank- oder Kartendaten sehen oder erhalten wir nicht.` },
      { type: "h", text: "7. Lieferung" },
      { type: "p", text: `Wir liefern an Verbraucher in den Niederlanden und in Belgien, und zwar an die Adresse, die Sie bei Ihrer Bestellung angeben. Die Lieferzeit beträgt ${LIEFERZEIT}. Können wir nicht innerhalb der vereinbarten oder gesetzlichen Frist liefern, teilen wir Ihnen das mit. Die Gefahr der Beschädigung oder des Verlusts geht in dem Moment auf Sie über, in dem Sie das Produkt erhalten.` },
      { type: "h", text: "8. Widerrufsrecht (Widerrufsfrist)" },
      { type: "p", text: `Sie können den Vertrag innerhalb von 14 Tagen nach Erhalt des Produkts ohne Angabe von Gründen widerrufen. Das geht online über die Schaltfläche „${BUTTON}“ (auf der Seite „Bestellung widerrufen“ und bei Ihrer Bestellung in Ihrem Kundenkonto), per E-Mail oder per Post, auf Wunsch mit dem Muster-Widerrufsformular. Nach einem Online-Widerruf erhalten Sie sofort eine Eingangsbestätigung per E-Mail. Sie senden das Produkt innerhalb von 14 Tagen nach Ihrem Widerruf an folgende Adresse zurück: ${RETURN_ADDRESS}. Sie tragen die unmittelbaren Kosten der Rücksendung. Wir erstatten den Kaufpreis einschließlich der Kosten für den Standardversand spätestens 14 Tage nach Eingang Ihres Widerrufs bei uns; wir dürfen damit warten, bis wir das Produkt zurückerhalten haben oder Sie nachgewiesen haben, dass Sie es zurückgesandt haben. Den vollständigen Ablauf finden Sie auf der Seite „Rücksendung & Widerruf“.` },
      { type: "h", text: "9. Gewährleistung" },
      { type: "p", text: "Unsere Produkte entsprechen dem Vertrag und dem, was Sie vernünftigerweise erwarten dürfen. Ihre gesetzliche Gewährleistung nach niederländischem Recht bleibt immer bestehen." },
      { type: "h", text: "10. Beschwerden" },
      { type: "p", text: `Haben Sie eine Beschwerde, teilen Sie uns diese bitte so schnell wie möglich mit, nachdem Sie das Problem entdeckt haben, am besten per E-Mail an ${COMPANY.email}. Finden wir gemeinsam keine Lösung, können Sie sich an das zuständige Gericht wenden.` },
      { type: "h", text: "11. Personenbezogene Daten" },
      { type: "p", text: "Wie wir mit Ihren personenbezogenen Daten umgehen, lesen Sie in unserer Datenschutzerklärung." },
      { type: "h", text: "12. Anwendbares Recht" },
      { type: "p", text: "Für diese Geschäftsbedingungen und alle Verträge gilt niederländisches Recht. Zwingende Verbraucherschutzvorschriften des Landes, in dem Sie wohnen (zum Beispiel Belgien), gelten weiterhin." },
    ],
  },
  privacybeleid: {
    title: "Datenschutzerklärung",
    description: `Wie ${COMPANY.brand} mit Ihren personenbezogenen Daten umgeht.`,
    blocks: [
      { type: "p", text: "Wir gehen sorgfältig mit Ihren personenbezogenen Daten um und halten uns an die Datenschutz-Grundverordnung (DSGVO). Im Folgenden lesen Sie, welche Daten wir verarbeiten, warum, wie lange und an wen wir sie weitergeben." },
      { type: "h", text: "Verantwortlicher" },
      companyBlock,
      { type: "h", text: "Welche Daten wir verarbeiten" },
      { type: "ul", items: [
        "Kontakt- und Adressdaten: Name, Adresse, E-Mail-Adresse und (wenn Sie sie angeben) Telefonnummer",
        "Bestelldaten: Produkte, Beträge, Versandart und Zahlungsstatus",
        "Zahlungsdaten: die Zahlungsart und der Status Ihrer Zahlung (Ihre vollständigen Bank- oder Kartendaten sehen wir nicht; diese verarbeitet Mollie)",
        "Kontodaten, wenn Sie ein Kundenkonto anlegen: E-Mail-Adresse, Name und Ihr (verschlüsselt gespeichertes) Passwort",
        "Nachrichten an unseren Kundenservice, Rücksendungen und Widerrufe",
        "Technische Daten: Ihre IP-Adresse, nur kurzzeitig, um den Onlineshop zu schützen und den Missbrauch von Formularen zu verhindern",
        "Nur mit Ihrer Einwilligung: Daten über Ihren Besuch (aufgerufene Seiten, Gerät und Browser, Ihre ungefähre Region) und über Ihre Bestellung (Bestellnummer, Produkte und Betrag), mittels Google Analytics und Google Ads. Ihren Namen, Ihre Adresse und Ihre E-Mail-Adresse übermitteln wir für diese Messungen nicht an Google",
        "Nur wenn Sie nach Ihrer Bestellung selbst auf die Schaltfläche für Google Kundenrezensionen klicken: Ihre E-Mail-Adresse, Bestellnummer, das Lieferland und das voraussichtliche Lieferdatum",
      ] },
      { type: "h", text: "Zwecke und Rechtsgrundlagen" },
      { type: "ul", items: [
        "Ihre Bestellung bearbeiten, die Zahlung abwickeln, das Paket versenden und zustellen – Erfüllung des Vertrags",
        "Ihr Kundenkonto verwalten – Erfüllung des Vertrags",
        "Rücksendungen, Widerrufe, Gewährleistung und Beschwerden bearbeiten – Erfüllung des Vertrags und rechtliche Verpflichtung",
        "Bestell- und Rechnungsdaten für die Steuerbehörde aufbewahren – rechtliche Verpflichtung",
        "Den Onlineshop schützen und Missbrauch verhindern – berechtigtes Interesse",
        "Messen, wie der Onlineshop genutzt wird und ob unsere Anzeigen bei Google zu einer Bestellung führen – nur mit Ihrer Einwilligung",
        "Google nach der Lieferung nach Ihren Erfahrungen fragen lassen (Google Kundenrezensionen) – nur mit Ihrer Einwilligung",
      ] },
      { type: "p", text: "Wir senden Ihnen keinen Newsletter und keine Werbung per E-Mail, wir verkaufen Ihre Daten nicht und wir treffen keine automatisierten Entscheidungen über Sie. Nur wenn Sie in Marketing-Cookies einwilligen, darf Google Ihren Besuch nutzen, um unsere Anzeigen zu messen und anzupassen." },
      { type: "h", text: "Wie lange wir Daten aufbewahren" },
      { type: "ul", items: [
        "Bestell- und Rechnungsdaten: 7 Jahre, aufgrund der steuerlichen Aufbewahrungspflicht",
        "Ihr Kundenkonto: solange Ihr Kundenkonto besteht; wenn Sie es löschen oder uns darum bitten, löschen wir Ihre Kontodaten (Bestelldaten bewahren wir noch so lange auf, wie die steuerliche Aufbewahrungspflicht gilt)",
        "Nachrichten an den Kundenservice, Rücksendungen und Widerrufe: bis zu 2 Jahre nach Abschluss der Bearbeitung",
        "IP-Adresse zum Schutz von Formularen: höchstens 10 Minuten",
        "Messdaten in Google Analytics (nur mit Einwilligung): höchstens 14 Monate",
      ] },
      { type: "h", text: "An wen wir Daten weitergeben" },
      { type: "p", text: "Wir geben nur die Daten weiter, die nötig sind, und zwar an Unternehmen, die uns beim Betrieb des Onlineshops helfen. Mit Auftragsverarbeitern haben wir Vereinbarungen über Sicherheit und Vertraulichkeit getroffen." },
      { type: "ul", items: [
        "Hetzner Online GmbH (EU): Hosting des Servers, auf dem der Onlineshop und Ihre Daten liegen",
        "Medusa: die Shopsoftware, die auf unserem eigenen Server bei Hetzner läuft",
        "Mollie B.V. (Niederlande): Abwicklung von Zahlungen",
        "Resend: Versand von E-Mails, zum Beispiel Ihrer Bestellbestätigung und der Eingangsbestätigung für einen Widerruf",
        "Fulfillment: E-Freight Forwarding BV (Lagerung, Verpackung, Versand und Bearbeitung von Rücksendungen), über die Bestellplattform ChannelDock: Name, Adresse, E-Mail-Adresse, Telefonnummer (wenn Sie sie angeben) und bestellte Produkte",
        "Der Versanddienstleister, der Ihr Paket zustellt: Name, Adresse und, falls nötig, E-Mail-Adresse für die Sendungsverfolgung",
        "Google Ireland Ltd. (Irland): Google Analytics und Google Ads, nur wenn Sie darin einwilligen: Daten über Ihren Besuch und Ihre Bestellung, ohne Name, Adresse oder E-Mail-Adresse",
        "Google Ireland Ltd. (Irland), für Google Kundenrezensionen: nur wenn Sie nach Ihrer Bestellung selbst auf die Schaltfläche klicken. Google ist selbst dafür verantwortlich, was es mit diesen Daten macht; siehe die Datenschutzerklärung von Google (policies.google.com/privacy)",
      ] },
      { type: "p", text: "Resend hat seinen Sitz in den Vereinigten Staaten, und auch Google kann Daten in den Vereinigten Staaten verarbeiten. Daten, die dorthin gelangen, werden nur mit geeigneten Garantien gemäß der DSGVO übermittelt, zum Beispiel auf Grundlage der Standardvertragsklauseln der Europäischen Kommission oder des EU-US Data Privacy Framework." },
      { type: "h", text: "Cookies" },
      { type: "p", text: "Funktionale Cookies sind nötig, damit der Onlineshop funktioniert; diese setzen wir immer. Analyse- und Marketing-Cookies setzen wir nur mit Ihrer Einwilligung. Bei Ihrem ersten Besuch fragen wir Sie danach über ein Cookie-Banner; ohne Einwilligung laden wir kein Google-Skript und es wird nichts an Google übermittelt, es sei denn, Sie klicken nach Ihrer Bestellung selbst auf die Schaltfläche für Google Kundenrezensionen. Sie können Ihre Auswahl jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite ändern oder widerrufen. Nach einem Jahr fragen wir Sie erneut." },
      { type: "ul", items: [
        "_medusa_cart_id: merkt sich Ihren Warenkorb (7 Tage)",
        "_medusa_jwt: hält Sie in Ihrem Kundenkonto angemeldet (1 Tag oder bis Sie sich abmelden)",
        "_medusa_cache_id: sorgt dafür, dass Sie die richtige, aktuelle Version der Seiten sehen (1 Tag)",
        "_medusa_locale: merkt sich Ihre Sprachauswahl, nur wenn Sie diese ändern (1 Jahr)",
        "_rc_market: bringt Sie nach der Zahlung zurück in die Sprache, in der Sie bestellt haben, nur wenn Sie den Bestellvorgang auf Französisch, Englisch oder Deutsch abschließen (1 Tag)",
        "rc-consent (in Ihrem Browser, kein Cookie): merkt sich Ihre Cookie-Auswahl (1 Jahr)",
      ] },
      { type: "p", text: "Nur mit Ihrer Einwilligung:" },
      { type: "ul", items: [
        "_ga und _ga_<ID> (Google Analytics, Einwilligung für Analyse): erkennen Ihren Browser bei einem späteren Besuch wieder, damit wir Besuche und Bestellungen zählen können (2 Jahre)",
        "_gcl_au und vergleichbare Cookies von Google Ads (Einwilligung für Marketing): ordnen einen Klick auf unsere Anzeige einer Bestellung zu (90 Tage)",
        "Cookies von Google im Fenster von Google Kundenrezensionen: nur wenn Sie auf die Schaltfläche klicken. Google kann sie setzen und auslesen; Sie können sie in Ihrem Browser verwalten oder löschen",
      ] },
      { type: "h", text: "Sicherheit" },
      { type: "p", text: "Der Onlineshop nutzt eine verschlüsselte Verbindung (https). Nur Personen, die Ihre Daten für ihre Arbeit benötigen, haben darauf Zugriff." },
      { type: "h", text: "Ihre Rechte" },
      { type: "p", text: `Sie haben das Recht, Auskunft über Ihre Daten zu erhalten, sie berichtigen oder löschen zu lassen, die Verarbeitung einschränken zu lassen, Ihre Daten übertragen zu lassen und der Verarbeitung auf Grundlage unseres berechtigten Interesses zu widersprechen. Senden Sie Ihre Anfrage an ${COMPANY.email}. Wir antworten innerhalb eines Monats; bei komplexen Anfragen kann diese Frist um zwei Monate verlängert werden, das teilen wir Ihnen dann mit. Um Missbrauch zu verhindern, können wir Sie bitten, Ihre Identität zu bestätigen.` },
      { type: "p", text: "Sind Sie nicht zufrieden damit, wie wir mit Ihren Daten umgehen, teilen Sie uns das bitte zuerst mit. Sie können auch eine Beschwerde bei der Autoriteit Persoonsgegevens (niederländische Datenschutzbehörde) oder bei der Gegevensbeschermingsautoriteit (belgische Datenschutzbehörde) einreichen." },
      { type: "h", text: "Änderungen" },
      { type: "p", text: "Wir können diese Datenschutzerklärung anpassen. Die aktuelle Fassung finden Sie immer auf dieser Seite." },
    ],
  },
}
