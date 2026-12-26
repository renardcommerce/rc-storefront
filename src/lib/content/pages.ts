import { levertijdTekst } from "../util/levering"

// Content voor klantenservice- en juridische pagina's (route: /[countryCode]/content/[slug]).
// Bedrijfsgegevens staan alleen in COMPANY.

// CONCEPT-label uit sinds de juridische controle (V1). Weer op true zetten als teksten opnieuw ter controle liggen.
export const SHOW_CONCEPT_LABEL = false
export const CONCEPT_LABEL = "CONCEPT – nog juridisch te controleren"

export const COMPANY = {
  brand: "RC CHOICE", // handelsnaam webshop
  legalName: "Renard Commerce",
  website: "https://renardcommerce.com", // bedrijfssite, zonder schuine streep
  email: "service@renardcommerce.com",
  address: "Zuideinde 10-A, 8428 HE Fochteloo, Friesland, Nederland",
  kvk: "80198961",
  vat: "NL003405536B18",
  // Alleen tonen als gevuld (zie companyBlock en het retourformulier).
  phone: "+31 6 488 260 71",
}

// Retouradres = magazijn E-Freight (fulfilment). Enige bron: wijzig het adres
// alleen hier. Wordt gebruikt op de retourpagina, FAQ, voorwaarden en het
// printbare retourformulier (NL en BE).
// Het correspondentieadres voor een herroeping per post blijft COMPANY.address.
export const RETURN_ADDRESS_LINES = [
  "RC CHOICE Retouren",
  "p/a E-Freight",
  "Vanadiumweg 13",
  "3812 PX Amersfoort",
  "Nederland",
] as const
export const RETURN_ADDRESS = RETURN_ADDRESS_LINES.join(", ")

// Levertijd komt uit src/lib/util/levering.ts (enige plek, ook voor de Google-feed).
// Komt terug op verzending, FAQ, algemene voorwaarden (art. 7) en de productpagina, NL en BE.
export const LEVERTIJD = levertijdTekst()

export type ContentBlock =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "link"; text: string; href: string; variant?: "primary" | "secondary" } // href relatief aan de landcode, bv. "/account/orders"
  | { type: "print"; text: string } // knop "printen / opslaan als pdf"

export type ContentPage = {
  title: string
  description: string
  blocks: ContentBlock[]
}

const companyBlock: ContentBlock = {
  type: "ul",
  items: [
    `${COMPANY.brand} is de handelsnaam van ${COMPANY.legalName}`,
    `Adres: ${COMPANY.address}`,
    `E-mail: ${COMPANY.email}`,
    `KvK-nummer: ${COMPANY.kvk}`,
    `Btw-nummer: ${COMPANY.vat}`,
    ...(COMPANY.phone ? [`Telefoon: ${COMPANY.phone}`] : []),
  ],
}

// Waar je ons bereikt voor een herroeping (modelinstructie: naam, adres, telefoon, e-mail).
const CONTACT_LINE = [
  COMPANY.legalName,
  COMPANY.address,
  ...(COMPANY.phone ? [`telefoon ${COMPANY.phone}`] : []),
  COMPANY.email,
].join(", ")

const SHIPPING_TEXT = "Verzending kost € 6,95 (incl. btw). Vanaf een bestelbedrag van € 20 is verzending gratis. Dit geldt voor bestellingen in Nederland en België."

export const CONTENT_PAGES: Record<string, ContentPage> = {
  faq: {
    title: "Veelgestelde vragen",
    description: "Antwoorden op veelgestelde vragen over bestellen, verzending, betalen en retourneren.",
    blocks: [
      { type: "p", text: "Hier vind je antwoorden op de meest gestelde vragen. Staat je vraag er niet tussen? Neem dan contact met ons op, we helpen je graag." },
      { type: "h", text: "Wat kost verzending?" },
      { type: "p", text: SHIPPING_TEXT },
      { type: "h", text: "Naar welke landen leveren jullie?" },
      { type: "p", text: "We leveren aan consumenten in Nederland en België." },
      { type: "h", text: "Wat is de levertijd?" },
      { type: "p", text: `De levertijd is ${LEVERTIJD}. Zodra je pakket onderweg is, ontvang je bericht van ons.` },
      { type: "h", text: "Hoe kan ik betalen?" },
      { type: "p", text: "Je kunt betalen met iDEAL, Bancontact, creditcard, PayPal, Apple Pay en Google Pay. Welke methoden op jouw apparaat beschikbaar zijn, zie je bij het afrekenen." },
      { type: "h", text: "Kan ik mijn bestelling retourneren?" },
      { type: "p", text: `Ja. Je hebt 14 dagen bedenktijd vanaf ontvangst van je bestelling. De kosten van het terugsturen zijn voor jouw rekening. Online ontbinden kan via de knop \"Hier de overeenkomst ontbinden\" op de pagina Bestelling ontbinden of bij je bestelling in je account. Op de pagina Retourneren & herroeping lees je precies hoe het werkt. Het retouradres is ${RETURN_ADDRESS}.` },
      { type: "h", text: "Wat als mijn product defect is?" },
      { type: "p", text: "Neem contact met ons op, het liefst met je bestelnummer en een foto. Je hebt volgens het Nederlandse recht wettelijke garantie: een product moet werken zoals je redelijkerwijs mag verwachten." },
    ],
  },
  contact: {
    title: "Contact",
    description: "Neem contact op met RC CHOICE.",
    blocks: [
      { type: "p", text: "Heb je een vraag over een product of je bestelling? Stuur ons een e-mail. Vermeld bij vragen over een bestelling altijd je bestelnummer." },
      { type: "h", text: "Gegevens" },
      companyBlock,
      { type: "h", text: "Van je aankoop af?" },
      { type: "p", text: "Binnen 14 dagen na ontvangst kun je je bestelling online ontbinden. Je krijgt direct een ontvangstbevestiging per e-mail." },
      { type: "link", text: "Hier de overeenkomst ontbinden", href: "/herroepen", variant: "secondary" },
    ],
  },
  verzending: {
    title: "Verzending & levering",
    description: "Alles over verzendkosten en levering bij RC CHOICE.",
    blocks: [
      { type: "h", text: "Verzendkosten" },
      { type: "p", text: SHIPPING_TEXT },
      { type: "h", text: "Leveringsgebied" },
      { type: "p", text: "We leveren aan consumenten in Nederland en België." },
      { type: "h", text: "Levertijd" },
      { type: "p", text: `De levertijd is ${LEVERTIJD}.` },
      { type: "h", text: "Pakket beschadigd of niet ontvangen?" },
      { type: "p", text: `Neem contact met ons op via ${COMPANY.email}, dan zoeken we het voor je uit.` },
    ],
  },
  retourneren: {
    title: "Retourneren & herroeping",
    description: "14 dagen bedenktijd: zo ontbind je je bestelling, stuur je het terug en krijg je je geld terug.",
    blocks: [
      { type: "h", text: "14 dagen bedenktijd" },
      { type: "p", text: "Je hebt het recht om binnen 14 dagen zonder opgave van reden de overeenkomst te herroepen (ontbinden). De termijn verloopt 14 dagen na de dag waarop jij, of iemand die jij hebt aangewezen (niet de vervoerder), het product hebt ontvangen. Bestel je meerdere producten in één bestelling die apart worden geleverd, dan loopt de termijn tot 14 dagen na ontvangst van het laatste product." },
      { type: "link", text: "Hier de overeenkomst ontbinden", href: "/herroepen" },
      { type: "h", text: "Zo herroep je" },
      { type: "ul", items: [
        "Online (snelst): gebruik de knop hierboven, of open je bestelling in je account en kies \"Hier de overeenkomst ontbinden\". Je vult je bestelnummer en e-mailadres in en bevestigt. Je krijgt direct een ontvangstbevestiging per e-mail, met datum en tijd.",
        `Per e-mail of post: laat ons ondubbelzinnig weten dat je de overeenkomst herroept. Onze gegevens: ${CONTACT_LINE}. Je mag hiervoor het modelformulier voor herroeping gebruiken, maar dat hoeft niet.`,
        "Je bent op tijd als je je herroeping verstuurt voordat de bedenktijd voorbij is.",
      ] },
      { type: "link", text: "Modelformulier voor herroeping", href: "/content/modelformulier-herroeping", variant: "secondary" },
      { type: "h", text: "Terugsturen" },
      { type: "p", text: `Stuur het product zo snel mogelijk terug, maar uiterlijk 14 dagen na de dag waarop je de overeenkomst hebt herroepen. Je bent op tijd als je het product verstuurt voordat die 14 dagen voorbij zijn. Retouren (vanuit Nederland en België) gaan naar: ${RETURN_ADDRESS}. Vermeld je bestelnummer of retournummer in of op het pakket. Stuur retouren niet naar ons correspondentieadres in Fochteloo.` },
      { type: "link", text: "Retour aanmelden in je account", href: "/account/orders", variant: "secondary" },
      { type: "h", text: "Kosten van het terugsturen" },
      { type: "p", text: "De rechtstreekse kosten van het terugsturen zijn voor jouw rekening. Verstuur je pakket bij voorkeur met track & trace en bewaar het verzendbewijs." },
      { type: "h", text: "Terugbetaling" },
      { type: "p", text: "Herroep je de overeenkomst, dan betalen we alle betalingen die je tot dan hebt gedaan terug, inclusief de kosten voor standaardverzending. Dat doen we zo snel mogelijk, maar uiterlijk 14 dagen nadat we je herroeping hebben ontvangen. Heb je gekozen voor een duurdere verzendwijze dan de goedkoopste standaardverzending die wij aanbieden, dan betalen we die extra kosten niet terug. We betalen terug via dezelfde betaalmethode als waarmee je hebt betaald, tenzij je uitdrukkelijk met iets anders instemt; je betaalt voor de terugbetaling geen kosten. We mogen wachten met terugbetalen tot we het product terug hebben of tot je hebt aangetoond dat je het hebt teruggestuurd, wat het eerst is." },
      { type: "h", text: "Staat van het product" },
      { type: "p", text: "Je mag het product uitpakken en bekijken zoals je dat ook in een winkel zou doen, om de aard, kenmerken en werking vast te stellen. Je bent alleen aansprakelijk voor waardevermindering die komt doordat je het product meer hebt gebruikt dan daarvoor nodig is. Stuur het product bij voorkeur terug in de originele verpakking." },
      { type: "h", text: "Defect product" },
      { type: "p", text: "Ontvang je een defect of verkeerd product? Neem contact met ons op. Je hebt volgens het Nederlandse recht altijd recht op een product dat werkt zoals je redelijkerwijs mag verwachten (wettelijke garantie). Dat staat los van je bedenktijd." },
    ],
  },
  "modelformulier-herroeping": {
    title: "Modelformulier voor herroeping",
    description: "Het wettelijke modelformulier om je aankoop bij RC CHOICE te herroepen. Printen of als pdf bewaren.",
    blocks: [
      { type: "p", text: "Dit formulier alleen invullen en terugsturen als je de overeenkomst wilt herroepen. Je hoeft dit formulier niet te gebruiken: online ontbinden of een gewone e-mail mag ook." },
      { type: "print", text: "Formulier printen of opslaan als pdf" },
      { type: "h", text: "Modelformulier voor herroeping" },
      { type: "p", text: "(dit formulier alleen invullen en terugzenden als u de overeenkomst wilt herroepen)" },
      { type: "ul", items: [
        `Aan: ${CONTACT_LINE}`,
        "Ik/Wij (*) deel/delen (*) u hierbij mede dat ik/wij (*) onze overeenkomst betreffende de verkoop van de volgende goederen herroep/herroepen (*):",
        "…………………………………………………………",
        "Besteld op (*) / Ontvangen op (*): ……………………",
        "Bestelnummer (niet verplicht, wel handig): ……………………",
        "Naam/Namen consument(en): ……………………",
        "Adres consument(en): ……………………",
        "Handtekening van consument(en) (alleen wanneer dit formulier op papier wordt ingediend): ……………………",
        "Datum: ……………………",
      ] },
      { type: "p", text: "(*) Doorhalen wat niet van toepassing is." },
      { type: "h", text: "Waar naartoe?" },
      { type: "p", text: `Stuur het ingevulde formulier per e-mail naar ${COMPANY.email} of per post naar ${COMPANY.legalName}, ${COMPANY.address}. Het product zelf stuur je naar ons retouradres: ${RETURN_ADDRESS}.` },
      { type: "link", text: "Liever online? Hier de overeenkomst ontbinden", href: "/herroepen", variant: "secondary" },
    ],
  },
  "algemene-voorwaarden": {
    title: "Algemene voorwaarden",
    description: "De algemene voorwaarden van RC CHOICE.",
    blocks: [
      { type: "h", text: "1. Wie zijn wij" },
      companyBlock,
      { type: "h", text: "2. Toepasselijkheid" },
      { type: "p", text: "Deze voorwaarden gelden voor elk aanbod van RC CHOICE en voor elke overeenkomst die via deze webshop met consumenten tot stand komt. Je kunt deze voorwaarden altijd opslaan of printen. Voordat je bestelt, staan ze voor je klaar op deze pagina." },
      { type: "h", text: "3. Aanbod en prijzen" },
      { type: "p", text: "Alle prijzen zijn in euro's en inclusief btw. Kennelijke vergissingen of fouten in het aanbod binden ons niet." },
      { type: "h", text: "4. Verzendkosten" },
      { type: "p", text: SHIPPING_TEXT },
      { type: "h", text: "5. De overeenkomst" },
      { type: "p", text: "De overeenkomst komt tot stand zodra je je bestelling hebt geplaatst. Je ontvangt hiervan een bevestiging per e-mail. We mogen een bestelling weigeren als daar een gegronde reden voor is, bijvoorbeeld als een product niet meer leverbaar is; reeds betaalde bedragen betalen we dan terug." },
      { type: "h", text: "6. Betaling" },
      { type: "p", text: "Je betaalt bij het plaatsen van je bestelling met iDEAL, Bancontact, creditcard, PayPal, Apple Pay of Google Pay. Welke betaalmethoden beschikbaar zijn, zie je bij het afrekenen. Betalingen worden verwerkt door onze betaaldienstverlener Mollie. Wij zien of ontvangen je volledige bank- of kaartgegevens niet." },
      { type: "h", text: "7. Levering" },
      { type: "p", text: `We leveren aan consumenten in Nederland en België, op het adres dat je bij je bestelling opgeeft. De levertijd is ${LEVERTIJD}. Kunnen we niet binnen de afgesproken of wettelijke termijn leveren, dan laten we dat weten. Het risico van beschadiging of verlies gaat op jou over op het moment dat je het product ontvangt.` },
      { type: "h", text: "8. Herroepingsrecht (bedenktijd)" },
      { type: "p", text: `Je kunt de overeenkomst binnen 14 dagen na ontvangst van het product zonder opgave van reden herroepen (ontbinden). Dat kan online via de knop "Hier de overeenkomst ontbinden" (op de pagina Bestelling ontbinden en bij je bestelling in je account), per e-mail of per post, eventueel met het modelformulier voor herroeping. Na een online herroeping krijg je direct een ontvangstbevestiging per e-mail. Je stuurt het product binnen 14 dagen na je herroeping terug naar ${RETURN_ADDRESS}. De rechtstreekse kosten van het terugsturen zijn voor jouw rekening. We betalen het aankoopbedrag, inclusief de kosten voor standaardverzending, uiterlijk 14 dagen nadat we je herroeping hebben ontvangen terug; we mogen wachten tot we het product terug hebben of je hebt aangetoond dat je het hebt teruggestuurd. De volledige werkwijze staat op de pagina Retourneren & herroeping.` },
      { type: "h", text: "9. Garantie" },
      { type: "p", text: "Onze producten voldoen aan de overeenkomst en aan wat je redelijkerwijs mag verwachten. Je wettelijke garantie volgens het Nederlandse recht blijft altijd van kracht." },
      { type: "h", text: "10. Klachten" },
      { type: "p", text: `Heb je een klacht, meld die dan zo snel mogelijk nadat je het probleem hebt ontdekt, bij voorkeur per e-mail naar ${COMPANY.email}. Komen we er samen niet uit, dan kun je je wenden tot de bevoegde rechter.` },
      { type: "h", text: "11. Persoonsgegevens" },
      { type: "p", text: "Hoe we met je persoonsgegevens omgaan, lees je in ons privacybeleid." },
      { type: "h", text: "12. Toepasselijk recht" },
      { type: "p", text: "Op deze voorwaarden en alle overeenkomsten is Nederlands recht van toepassing. Dwingende consumentenbescherming in het land waar je woont (bijvoorbeeld België) blijft van kracht." },
    ],
  },
  privacybeleid: {
    title: "Privacybeleid",
    description: "Hoe RC CHOICE omgaat met je persoonsgegevens.",
    blocks: [
      { type: "p", text: "We gaan zorgvuldig om met je persoonsgegevens en houden ons aan de Algemene verordening gegevensbescherming (AVG). Hieronder lees je welke gegevens we verwerken, waarom, hoe lang en met wie we ze delen." },
      { type: "h", text: "Verwerkingsverantwoordelijke" },
      companyBlock,
      { type: "h", text: "Welke gegevens we verwerken" },
      { type: "ul", items: [
        "Contact- en adresgegevens: naam, adres, e-mailadres en (als je dat opgeeft) telefoonnummer",
        "Bestelgegevens: producten, bedragen, verzendwijze en betaalstatus",
        "Betaalgegevens: de betaalmethode en de status van je betaling (je volledige bank- of kaartgegevens zien wij niet; die verwerkt Mollie)",
        "Accountgegevens als je een account aanmaakt: e-mailadres, naam en je (versleuteld opgeslagen) wachtwoord",
        "Berichten aan onze klantenservice, retouren en herroepingsverzoeken",
        "Technische gegevens: je IP-adres, alleen kortstondig om de webshop te beveiligen en misbruik van formulieren te voorkomen",
        "Alleen met je toestemming: gegevens over je bezoek (bekeken pagina's, apparaat en browser, ongeveer je regio) en over je bestelling (ordernummer, producten en bedrag), via Google Analytics en Google Ads. Je naam, adres en e-mailadres sturen we voor deze metingen niet naar Google",
        "Alleen als je na je bestelling zelf op de knop voor Google Klantreviews klikt: je e-mailadres, ordernummer, bezorgland en verwachte leverdatum",
      ] },
      { type: "h", text: "Waarvoor en op welke grondslag" },
      { type: "ul", items: [
        "Je bestelling verwerken, betalen, verzenden en bezorgen – uitvoering van de overeenkomst",
        "Je account beheren – uitvoering van de overeenkomst",
        "Retouren, herroepingen, garantie en klachten afhandelen – uitvoering van de overeenkomst en wettelijke verplichting",
        "Bestel- en factuurgegevens bewaren voor de belastingdienst – wettelijke verplichting",
        "De webshop beveiligen en misbruik voorkomen – gerechtvaardigd belang",
        "Meten hoe de webshop wordt gebruikt en of onze advertenties bij Google tot een bestelling leiden – alleen met je toestemming",
        "Google na de bezorging naar je ervaring laten vragen (Google Klantreviews) – alleen met je toestemming",
      ] },
      { type: "p", text: "We sturen je geen nieuwsbrief of reclame per e-mail, we verkopen je gegevens niet en we nemen geen geautomatiseerde besluiten over je. Alleen als je toestemming geeft voor marketingcookies, mag Google je bezoek gebruiken om onze advertenties te meten en af te stemmen." },
      { type: "h", text: "Hoe lang we gegevens bewaren" },
      { type: "ul", items: [
        "Bestel- en factuurgegevens: 7 jaar, vanwege de fiscale bewaarplicht",
        "Je account: zolang je account bestaat; verwijder je het of vraag je ons dat, dan wissen we je accountgegevens (bestelgegevens bewaren we nog wel zolang de fiscale bewaarplicht geldt)",
        "Berichten aan de klantenservice, retouren en herroepingsverzoeken: tot 2 jaar na afhandeling",
        "IP-adres voor beveiliging van formulieren: maximaal 10 minuten",
        "Meetgegevens in Google Analytics (alleen met toestemming): maximaal 14 maanden",
      ] },
      { type: "h", text: "Met wie we gegevens delen" },
      { type: "p", text: "We delen alleen de gegevens die nodig zijn, met partijen die ons helpen de webshop te laten werken. Met verwerkers hebben we afspraken gemaakt over beveiliging en geheimhouding." },
      { type: "ul", items: [
        "Hetzner Online GmbH (EU): hosting van de server waarop de webshop en je gegevens staan",
        "Medusa: de webshopsoftware, die draait op onze eigen server bij Hetzner",
        "Mollie B.V. (Nederland): afhandelen van betalingen",
        "Resend: verzenden van e-mails, zoals je orderbevestiging en de ontvangstbevestiging van een herroeping",
        "Fulfilment: E-Freight Forwarding BV (opslag, inpakken, verzenden en verwerking van retouren), via het orderplatform ChannelDock: naam, adres, e-mailadres, telefoonnummer (als je dat invult) en bestelde producten",
        "De vervoerder die je pakket bezorgt: naam, adres en zo nodig e-mailadres voor track & trace",
        "Google Ireland Ltd. (Ierland): Google Analytics en Google Ads, alleen als je daar toestemming voor geeft: gegevens over je bezoek en je bestelling, zonder naam, adres of e-mailadres",
        "Google Ireland Ltd. (Ierland), voor Google Klantreviews: alleen als je na je bestelling zelf op de knop klikt. Google is zelf verantwoordelijk voor wat het met deze gegevens doet; zie het privacybeleid van Google (policies.google.com/privacy)",
      ] },
      { type: "p", text: "Resend is gevestigd in de Verenigde Staten, en ook Google kan gegevens in de Verenigde Staten verwerken. Gegevens die daar terechtkomen, worden alleen doorgegeven met passende waarborgen volgens de AVG, zoals de standaardcontractbepalingen van de Europese Commissie of het EU-VS Data Privacy Framework." },
      { type: "h", text: "Cookies" },
      { type: "p", text: "Functionele cookies zijn nodig om de webshop te laten werken; die plaatsen we altijd. Analyse- en marketingcookies plaatsen we alleen met je toestemming. Bij je eerste bezoek vragen we die via een cookiebanner; zonder toestemming laden we geen Google-script en gaat er niets naar Google, behalve als je na je bestelling zelf op de knop voor Google Klantreviews klikt. Je kunt je keuze altijd wijzigen of intrekken via \"Cookie-instellingen\" onderaan elke pagina. We vragen het na een jaar opnieuw." },
      { type: "ul", items: [
        "_medusa_cart_id: onthoudt je winkelwagen (7 dagen)",
        "_medusa_jwt: houdt je ingelogd in je account (1 dag, of tot je uitlogt)",
        "_medusa_cache_id: zorgt dat je de juiste, actuele versie van pagina's ziet (1 dag)",
        "_medusa_locale: onthoudt je taalkeuze, alleen als je die wijzigt (1 jaar)",
        "_rc_market: brengt je na het betalen terug in de taal waarin je bestelde, alleen als je in het Frans, Engels of Duits afrekent (1 dag)",
        "rc-consent (in je browser, geen cookie): onthoudt je cookiekeuze (1 jaar)",
      ] },
      { type: "p", text: "Alleen met je toestemming:" },
      { type: "ul", items: [
        "_ga en _ga_<ID> (Google Analytics, toestemming voor analyse): herkennen je browser bij een volgend bezoek, zodat we bezoeken en bestellingen kunnen tellen (2 jaar)",
        "_gcl_au en vergelijkbare cookies van Google Ads (toestemming voor marketing): koppelen een klik op onze advertentie aan een bestelling (90 dagen)",
        "Cookies van Google in het venster van Google Klantreviews: alleen als je op de knop klikt. Google kan ze plaatsen en uitlezen; je beheert of verwijdert ze in je browser",
      ] },
      { type: "h", text: "Beveiliging" },
      { type: "p", text: "De webshop gebruikt een versleutelde verbinding (https). Alleen mensen die het voor hun werk nodig hebben, hebben toegang tot je gegevens." },
      { type: "h", text: "Jouw rechten" },
      { type: "p", text: `Je hebt het recht om je gegevens in te zien, te laten corrigeren of verwijderen, de verwerking te laten beperken, je gegevens over te laten dragen en bezwaar te maken tegen verwerking op basis van ons gerechtvaardigd belang. Stuur je verzoek naar ${COMPANY.email}. We reageren binnen een maand; bij ingewikkelde verzoeken kan dat met twee maanden worden verlengd, dat laten we je dan weten. Om misbruik te voorkomen kunnen we vragen of je je identiteit wilt bevestigen.` },
      { type: "p", text: "Ben je niet tevreden over hoe we met je gegevens omgaan, laat het ons dan eerst weten. Je kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens (Nederland) of de Gegevensbeschermingsautoriteit (België)." },
      { type: "h", text: "Wijzigingen" },
      { type: "p", text: "We kunnen dit privacybeleid aanpassen. De actuele versie staat altijd op deze pagina." },
    ],
  },
}
