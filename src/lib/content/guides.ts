// Kennisbank: koopgidsen (route: /[countryCode]/content/[slug], samen met pages.ts).
// Plan en volgorde: docs/seo/zichtbaarheid-plan.md, sectie 5.
//
// Regels (gelijk aan de categorieteksten):
// - Eigen tekst; specificaties alleen uit onze productdata in Medusa.
// - Geen prijzen of voorraad.
// - concept: true = de gids is bereikbaar via de link (om te lezen en te keuren),
//   maar staat niet in de sitemap, is noindex en wordt nergens gelinkt.
//   Publiceren = concept op false zetten (akkoord R). De gids staat dan in de
//   sitemap en onder "Koopgidsen" op de categorieën in `categories`.
// - Stand 26-12-2026: alle 19 gidsen gepubliceerd (17 t/m 19: netwerkbekabeling, kabel werkt niet, DisplayPort of HDMI).
import { CAT6_10G_ONZE_KABELS, CAT6_10G_STANDAARD } from "./category-texts"
import { EXTRA_GUIDES } from "./guide-texts"
import type { ContentPage } from "./pages"

export type Guide = ContentPage & {
  concept: boolean
  /** Handles van de categorieën die naar deze gids linken zodra hij gepubliceerd is. */
  categories: string[]
  /** Doel-zoekwoord uit het plan; alleen voor ons, niet zichtbaar. */
  keyword: string
}

export const GUIDE_CONCEPT_LABEL = "CONCEPT – nog niet gepubliceerd"

const LENGTES = "0,5, 1, 1,5, 2, 3, 5, 10, 15, 20, 25 en 30 meter"

export const GUIDES: Record<string, Guide> = {
  "welke-netwerkkabel-heb-ik-nodig": {
    concept: false,
    categories: ["netwerkkabels", "cat6", "cat8"],
    keyword: "welke netwerkkabel heb ik nodig",
    title: "Welke netwerkkabel heb ik nodig?",
    description:
      "In drie stappen de juiste netwerkkabel: categorie (CAT6, CAT7 of CAT8), plat of rond en de lengte. Met een korte keuzehulp.",
    blocks: [
      {
        type: "p",
        text: "Een netwerkkabel kies je in drie stappen: de categorie, de uitvoering en de lengte. De stekker hoef je niet te kiezen. Alle netwerkkabels in onze shop hebben aan beide kanten een RJ45-stekker, de standaard aansluiting op modems, routers, switches, pc's, laptops, smart-tv's, spelcomputers en access points.",
      },
      { type: "h", text: "Stap 1: kies de categorie" },
      {
        type: "p",
        text: "De categorie (CAT) zegt welke snelheid de kabel maximaal ondersteunt.",
      },
      {
        type: "ul",
        items: [
          "CAT6: tot 1000 Mbps. Voor internet, streamen, gamen en thuiswerken.",
          "CAT7: tot 10 Gbps. Voor wie meer ruimte wil dan 1 Gbps.",
          "CAT8: tot 40 Gbps. De snelste kabel in ons assortiment.",
        ],
      },
      {
        type: "p",
        text: "Een snellere kabel maakt je internet niet vanzelf sneller. De snelheid die je haalt, hangt af van je abonnement, je modem of router en het apparaat dat je aansluit. De kabel moet alleen niet de zwakste schakel zijn.",
      },
      { type: "h", text: "Stap 2: plat of rond" },
      {
        type: "ul",
        items: [
          "Plat: dun en buigzaam. Netjes weg te werken langs een plint, een muur of achter een bureau. Platte kabels zijn er in CAT6, CAT7 en CAT8.",
          "Rond: de klassieke uitvoering, voor een vaste plek bij je router, switch of bureau. Rond is er in CAT8.",
        ],
      },
      {
        type: "p",
        text: "Voor de snelheid maakt de vorm bij ons niet uit: de platte en de ronde CAT8-kabel ondersteunen allebei tot 40 Gbps.",
      },
      { type: "h", text: "Stap 3: de lengte" },
      {
        type: "p",
        text: `Meet de route die de kabel echt aflegt: langs de plint, om de deurpost en omhoog naar het apparaat. Dat is bijna altijd langer dan de rechte lijn. Neem daarna de eerstvolgende lengte die langer is. Onze kabels zijn er in ${LENGTES}.`,
      },
      {
        type: "p",
        text: "Een kabel die strak staat, trekt aan de stekkers en aan de poorten van je apparatuur. Een halve meter over is beter dan tien centimeter te kort. De kabels zijn bedoeld voor gebruik binnen.",
      },
      { type: "h", text: "Snel kiezen" },
      {
        type: "ul",
        items: [
          "Tv, spelcomputer of pc aansluiten op het modem: CAT6, plat, in de gemeten lengte.",
          "Een kabel die je voor jaren wegwerkt: CAT7 of CAT8, zodat er ruimte is als je netwerk later sneller wordt.",
          "Een korte kabel tussen modem, router en switch: CAT8 van 0,5 of 1 meter.",
          "Witte plinten of deurposten: CAT6 in het wit.",
        ],
      },
      { type: "h", text: "Kabel toch te kort?" },
      {
        type: "p",
        text: "Met een RJ45-koppelstuk 1 naar 1 klik je twee netwerkkabels aan elkaar. Je hebt geen voeding of software nodig.",
      },
      { type: "link", text: "Bekijk alle netwerkkabels", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "Koppelstukken bekijken",
        href: "/categories/rj45-koppelstukken",
        variant: "secondary",
      },
    ],
  },

  "verschil-cat6-cat7-cat8": {
    concept: false,
    categories: ["netwerkkabels", "cat6", "cat8"],
    keyword: "verschil cat6 cat7 cat8",
    title: "CAT6, CAT7 of CAT8: wat is het verschil?",
    description:
      "CAT6, CAT7 en CAT8 naast elkaar: snelheid, uitvoering en wanneer je welke kiest. Dezelfde RJ45-stekker, een andere maximale snelheid.",
    blocks: [
      {
        type: "p",
        text: "CAT6, CAT7 en CAT8 zijn categorieën netwerkkabels. Hoe hoger het getal, hoe hoger de snelheid die de kabel maximaal ondersteunt. De stekker is bij alle drie gelijk: RJ45. Je sluit ze dus op dezelfde apparaten aan en je kunt ze door elkaar gebruiken.",
      },
      { type: "h", text: "De verschillen op een rij" },
      {
        type: "ul",
        items: [
          "CAT6: tot 1000 Mbps. Plat, in zwart of wit.",
          "CAT7: tot 10 Gbps. Plat, in zwart.",
          "CAT8: tot 40 Gbps. Plat of rond, in zwart.",
        ],
      },
      {
        type: "p",
        text: "Alle drie zijn er in lengtes van 0,5 tot 30 meter.",
      },
      { type: "h", text: "CAT6 en 10 Gbps" },
      { type: "p", text: CAT6_10G_STANDAARD },
      {
        type: "p",
        text: `${CAT6_10G_ONZE_KABELS} Wil je met zekerheid meer dan 1 Gbps, kies dan CAT7 of CAT8.`,
      },
      { type: "h", text: "Wat merk je ervan?" },
      {
        type: "p",
        text: "Een netwerk is zo snel als de langzaamste schakel. Die schakel is meestal je internetabonnement, je modem of het apparaat zelf, en niet de kabel. Heb je een abonnement tot 1 Gbps, dan is een CAT6-kabel niet de beperkende factor. Een CAT8-kabel verandert daar niets aan.",
      },
      {
        type: "p",
        text: "De hogere categorieën worden interessant als je apparatuur meer aankan dan 1 Gbps, bijvoorbeeld een router, switch of pc met een snellere netwerkpoort. Ook dan geldt: je haalt de hoge snelheid alleen als de apparaten aan beide kanten van de kabel die ondersteunen.",
      },
      { type: "h", text: "Wanneer kies je welke?" },
      {
        type: "ul",
        items: [
          "CAT6: internet, streamen, gamen en thuiswerken op een netwerk tot 1 Gbps. Ook de keuze als je een witte kabel wilt.",
          "CAT7: je wilt ruimte boven 1 Gbps, of je werkt de kabel weg en wilt hem lang laten liggen.",
          "CAT8: je wilt de snelste kabel, of je wilt een ronde kabel.",
        ],
      },
      { type: "h", text: "Kun je categorieën door elkaar gebruiken?" },
      {
        type: "p",
        text: "Ja. Omdat de stekker gelijk is, kun je een CAT6-kabel naar de tv leggen en een CAT8-kabel naar je pc. Elke verbinding werkt op de snelheid die de kabel en de apparaten aan beide kanten aankunnen.",
      },
      { type: "h", text: "Een veelgemaakte denkfout" },
      {
        type: "p",
        text: "\"Met een CAT8-kabel wordt mijn wifi sneller.\" Dat klopt niet. Een netwerkkabel vervangt wifi voor het ene apparaat dat je ermee aansluit. Dat apparaat krijgt een vaste, stabiele verbinding. Voor de apparaten die op wifi blijven, verandert er niets.",
      },
      { type: "link", text: "Bekijk alle netwerkkabels", href: "/categories/netwerkkabels" },
      { type: "link", text: "CAT6-kabels bekijken", href: "/categories/cat6", variant: "secondary" },
      {
        type: "link",
        text: "CAT8-kabels bekijken",
        href: "/categories/cat8",
        variant: "secondary",
      },
    ],
  },

  "netwerkkabel-verlengen": {
    concept: false,
    categories: ["rj45-koppelstukken", "netwerkkabels"],
    keyword: "netwerkkabel verlengen",
    title: "Netwerkkabel verlengen: zo werkt een koppelstuk",
    description:
      "Netwerkkabel te kort? Met een RJ45-koppelstuk klik je twee kabels aan elkaar. Zo werkt het, en dit is het verschil tussen 1 naar 1 en 1 naar 2.",
    blocks: [
      {
        type: "p",
        text: "Je internetkabel is net te kort, of de tv is verhuisd naar de andere kant van de kamer. Je hebt dan twee mogelijkheden: een langere kabel leggen, of de bestaande kabel verlengen met een koppelstuk. Dat tweede is zo gedaan: vastklikken en klaar.",
      },
      { type: "h", text: "Zo verleng je een netwerkkabel" },
      {
        type: "ul",
        items: [
          "Klik de bestaande kabel stevig vast in de ene kant van het koppelstuk.",
          "Klik een tweede netwerkkabel vast in de andere kant.",
          "Sluit het uiteinde van de tweede kabel aan op je apparaat.",
        ],
      },
      {
        type: "p",
        text: "Daarna heb je één langere verbinding. Je hebt geen voeding of software nodig.",
      },
      { type: "h", text: "Wat heb je nodig?" },
      {
        type: "ul",
        items: [
          "Een RJ45-koppelstuk 1 naar 1.",
          "Een tweede netwerkkabel voor het stuk dat je tekortkomt.",
        ],
      },
      {
        type: "p",
        text: "Onze koppelstukken zijn compact en zwart en worden per 2 stuks geleverd. Dat is handig voor een tweede plek in huis of als reserve. Ze zijn gemaakt voor standaard RJ45-netwerkkabels; al onze CAT6-, CAT7- en CAT8-kabels passen erin.",
      },
      { type: "h", text: "1 naar 1 of 1 naar 2?" },
      {
        type: "p",
        text: "Om te verlengen heb je het koppelstuk 1 naar 1 nodig: het verbindt twee kabels met elkaar. Het koppelstuk 1 naar 2 is bedoeld voor kabelbeheer. Het is geen netwerkswitch en maakt van één internetpoort geen twee gelijktijdige internetverbindingen. Wil je twee apparaten tegelijk op één poort aansluiten, dan heb je een netwerkswitch nodig.",
      },
      { type: "h", text: "Verlengen of een langere kabel?" },
      {
        type: "ul",
        items: [
          "Verlengen is handig als de eerste kabel al is weggewerkt en je alleen het laatste stuk mist.",
          `Een nieuwe, langere kabel is netter als je de route toch opnieuw legt: één kabel, zonder tussenstuk. Onze kabels zijn er in ${LENGTES}.`,
        ],
      },
      { type: "h", text: "Drie tips" },
      {
        type: "ul",
        items: [
          "Leg het koppelstuk op een plek waar je erbij kunt, bijvoorbeeld achter het tv-meubel of in de modemkast.",
          "Neem de tweede kabel iets langer dan nodig, zodat er geen spanning op de stekkers staat.",
          "Gebruik voor het verlengstuk bij voorkeur dezelfde categorie als de eerste kabel. De verbinding werkt op de snelheid van de langzaamste kabel.",
        ],
      },
      { type: "link", text: "Bekijk de koppelstukken", href: "/categories/rj45-koppelstukken" },
      {
        type: "link",
        text: "Alle netwerkkabels",
        href: "/categories/netwerkkabels",
        variant: "secondary",
      },
    ],
  },

  // Gids 4 t/m 16: zie guide-texts.ts.
  ...EXTRA_GUIDES,
}

/**
 * Andere gidsen om onder een gids te tonen ("Meer uit de kennisbank").
 * Een gepubliceerde gids linkt alleen naar gepubliceerde gidsen. Een gids in
 * concept toont ze allemaal, zodat R van de ene naar de andere kan klikken.
 * Volgorde: eerst de gidsen die de meeste categorieën delen, hooguit RELATED_MAX.
 */
export const RELATED_MAX = 6
export const relatedGuides = (slug: string): { slug: string; title: string }[] => {
  const current = GUIDES[slug]
  if (!current) return []
  const gedeeld = (g: Guide) => g.categories.filter((c) => current.categories.includes(c)).length
  return Object.entries(GUIDES)
    .filter(([s, g]) => s !== slug && (current.concept || !g.concept))
    .sort(([, a], [, b]) => gedeeld(b) - gedeeld(a))
    .slice(0, current.concept ? undefined : RELATED_MAX)
    .map(([s, g]) => ({ slug: s, title: g.title }))
}

/** Gepubliceerde gidsen die bij een categorie horen (blok "Koopgidsen" op de categoriepagina). */
export const guidesForCategory = (handle: string): { slug: string; title: string }[] =>
  Object.entries(GUIDES)
    .filter(([, g]) => !g.concept && g.categories.includes(handle))
    .map(([slug, g]) => ({ slug, title: g.title }))

// Gidsen per soort product, de meest passende eerst. Het patroon wordt met de handle vergeleken;
// het eerste dat past, telt.
const PRODUCT_GUIDES: [RegExp, string[]][] = [
  [/koppelstuk/, ["netwerkkabel-verlengen", "netwerkkabel-splitsen", "welke-netwerkkabel-heb-ik-nodig"]],
  [/^internetkabel-cat6/, ["welke-netwerkkabel-heb-ik-nodig", "cat6-snelheid", "netwerkkabel-wegwerken"]],
  [/^internetkabel-.*-platte-/, ["welke-netwerkkabel-heb-ik-nodig", "platte-of-ronde-netwerkkabel", "netwerkkabel-wegwerken"]],
  [/^internetkabel-/, ["welke-netwerkkabel-heb-ik-nodig", "verschil-cat6-cat7-cat8", "platte-of-ronde-netwerkkabel"]],
  [/^mini-displayport-naar-hdmi/, ["mini-displayport-naar-hdmi-waar-op-letten", "laptop-aansluiten-op-tv-of-monitor"]],
  [/^displayport-naar-vga/, ["displayport-naar-vga-oude-monitor-of-beamer", "laptop-aansluiten-op-tv-of-monitor"]],
  [
    /^displayport-naar-hdmi/,
    ["displayport-naar-hdmi-kabel-of-adapter", "4k-30hz-of-60hz-displayport-naar-hdmi", "laptop-aansluiten-op-tv-of-monitor"],
  ],
]

/** Gepubliceerde gidsen die bij een product horen (blok "Koopgidsen" op de productpagina). */
export const guidesForProduct = (handle: string | undefined | null): { slug: string; title: string }[] =>
  (PRODUCT_GUIDES.find(([re]) => re.test(handle ?? ""))?.[1] ?? [])
    .filter((slug) => GUIDES[slug] && !GUIDES[slug].concept)
    .map((slug) => ({ slug, title: GUIDES[slug].title }))

const CAT6_PLAT_2 = "internetkabel-cat6-ethernet-netwerk-tot-1000mbps-rj45-platte-utp-kabel-zwart-2-meter"
const CAT8_PLAT = "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-platte-utp-kabel-zwart"
const CAT8_ROND_1 = "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-ronde-utp-kabel-zwart-1-meter"
const DP_HDMI = "displayport-naar-hdmi"
const DP_HDMI_COMPACT_60 = `${DP_HDMI}-adapter-4k-60hz-dp-male-naar-hdmi-female-compact`
const DP_VGA = "displayport-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female"
const MINI_DP_HDMI = "mini-displayport-naar-hdmi-adapter-kabel-4k-30hz-mini-dp-male-naar-hdmi-female"

/** Producten (handles) onder elke gids: hooguit 3, elk een andere keuze uit de gids. */
export const GUIDE_PRODUCTS: Record<string, string[]> = {
  "welke-netwerkkabel-heb-ik-nodig": [CAT6_PLAT_2, `${CAT8_PLAT}-2-meter`, CAT8_ROND_1],
  "verschil-cat6-cat7-cat8": [CAT6_PLAT_2, `${CAT8_PLAT}-2-meter`],
  // Verlengen kan alleen met het koppelstuk 1 naar 1 (nooit 1 naar 2). Is dat uitverkocht, dan een langere kabel uit één stuk.
  "netwerkkabel-verlengen": ["internet-kabel-koppelstuk-1-naar-1-rj45-naar-rj45-verlengstuk-2-stuks", `${CAT8_PLAT}-3-meter`],
  "platte-of-ronde-netwerkkabel": [`${CAT8_PLAT}-1-meter`, CAT8_ROND_1, CAT6_PLAT_2],
  "displayport-naar-hdmi-kabel-of-adapter": [
    `${DP_HDMI}-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male`,
    DP_HDMI_COMPACT_60,
    `${DP_HDMI}-adapter-kabel-4k-30hz-dp-male-naar-hdmi-female`,
  ],
  "4k-30hz-of-60hz-displayport-naar-hdmi": [
    `${DP_HDMI}-kabel-4k-30hz-3-meter-dp-male-naar-hdmi-male`,
    `${DP_HDMI}-kabel-4k-60hz-3-meter-dp-male-naar-hdmi-male`,
    DP_HDMI_COMPACT_60,
  ],
  "laptop-aansluiten-op-tv-of-monitor": [
    `${DP_HDMI}-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male`,
    MINI_DP_HDMI,
    DP_VGA,
  ],
  "mini-displayport-naar-hdmi-waar-op-letten": [MINI_DP_HDMI],
  "displayport-naar-vga-oude-monitor-of-beamer": [DP_VGA],
  "wifi-of-kabel": [CAT6_PLAT_2, `${CAT8_PLAT}-3-meter`],
  "displayport-naar-hdmi-geen-beeld": [`${DP_HDMI}-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male`, DP_HDMI_COMPACT_60],
  "maximale-lengte-netwerkkabel": [CAT6_PLAT_2, `${CAT8_PLAT}-3-meter`],
  "netwerkkabel-splitsen": ["internet-kabel-koppelstuk-1-naar-2-rj45-naar-rj45-verlengstuk-2-stuks", CAT6_PLAT_2],
  "cat6-snelheid": [CAT6_PLAT_2, `${CAT8_PLAT}-2-meter`],
  "netwerkkabel-wegwerken": [CAT6_PLAT_2, `${CAT8_PLAT}-3-meter`],
  "netwerkbekabeling-in-huis": [CAT6_PLAT_2, `${CAT8_PLAT}-3-meter`],
  "internetkabel-werkt-niet": [CAT6_PLAT_2, `${CAT8_PLAT}-1-meter`],
  "displayport-of-hdmi": [`${DP_HDMI}-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male`, DP_HDMI_COMPACT_60, DP_VGA],
  "displayport-naar-hdmi-geen-geluid": [`${DP_HDMI}-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male`, DP_HDMI_COMPACT_60],
}

/** Slugs van gepubliceerde gidsen (voor de sitemap en voor links). */
export const publishedGuideSlugs = (): string[] =>
  Object.entries(GUIDES)
    .filter(([, g]) => !g.concept)
    .map(([slug]) => slug)

/** Aantal woorden in de lopende tekst van een gids. */
export const guideWordCount = (g: Guide): number =>
  g.blocks
    .map((b) => (b.type === "ul" ? b.items.join(" ") : b.type === "link" || b.type === "print" ? "" : b.text))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length
