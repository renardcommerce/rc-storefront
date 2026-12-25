// Eigen teksten voor categoriepagina's: intro, uitleg en veelgestelde vragen.
// Vast sjabloon per categorie (zie docs/seo/categorie-sjabloon.md):
//   intro (boven de producten) -> producten -> uitleg -> vergelijkingstabel ->
//   FAQ -> links naar verwante categorieën.
//
// Regels:
// - Specificaties (snelheid, uitvoering, lengte, kleur) komen uit onze eigen
//   productdata in Medusa; noem niets wat we niet verkopen.
// - Geen voorraad of prijzen in deze teksten: die veranderen, de tekst niet.
// - Verzendkosten en levertijd via de gedeelde constanten, nooit uitgeschreven.
// - Platte tekst (geen HTML); wordt ook als FAQPage-JSON-LD uitgeleverd.
import { levertijdTekst } from "../util/levering"
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST_TEXT } from "../util/shipping"
import { CAT6_10G, EXTRA_CATEGORY_CONTENT } from "./category-texts"

export type CategoryFaq = { q: string; a: string }
export type CategoryTable = {
  caption: string
  head: string[]
  rows: string[][]
}
export type CategorySection = {
  heading: string
  paragraphs?: string[]
  items?: string[]
}
export type CategoryLink = { label: string; href: string }
export type CategoryContent = {
  /** Korte intro onder de H1, ook de meta description (max. ~155 tekens). */
  intro: string
  /** Uitleg onder het productraster. */
  sections: CategorySection[]
  table?: CategoryTable
  faq: CategoryFaq[]
  /** Interne links naar subcategorieën en verwante pagina's (pad zonder landcode). */
  links: CategoryLink[]
}

const CONTENT: Record<string, CategoryContent> = {
  netwerkkabels: {
    intro:
      "Internetkabels met RJ45-stekker voor een vaste, stabiele verbinding: CAT6, CAT7 en CAT8, plat of rond, van 0,5 tot 30 meter. Plus koppelstukken om kabels te verlengen.",
    sections: [
      {
        heading: "Welke netwerkkabel heb je nodig?",
        paragraphs: [
          "Een netwerkkabel (ook internetkabel, ethernetkabel of UTP-kabel genoemd) verbindt je modem of router rechtstreeks met een pc, laptop, smart-tv, spelcomputer of access point. Je bent dan niet afhankelijk van wifi.",
          "Kies eerst de categorie: die bepaalt welke snelheid de kabel maximaal aankan. Kies daarna de uitvoering (plat of rond) en de lengte. Alle kabels hebben aan beide kanten een RJ45-stekker en werken zonder installatie: inpluggen en klaar.",
        ],
      },
      {
        heading: "Plat of rond?",
        items: [
          "Platte kabel: dun en buigzaam, netjes weg te werken langs een plint, in een kabelgoot of achter een bureau.",
          "Ronde kabel: de klassieke uitvoering, geschikt voor een vaste plek bij je router, switch of bureau.",
        ],
      },
      {
        heading: "De juiste lengte kiezen",
        paragraphs: [
          "Meet de route die de kabel gaat afleggen, dus langs de plint en om de hoek, niet de rechte lijn. Neem daarna de eerstvolgende lengte die langer is: een kabel die strak staat, trekt aan de stekkers.",
          "Is een kabel net te kort? Met een koppelstuk 1 naar 1 klik je twee netwerkkabels aan elkaar.",
        ],
      },
    ],
    table: {
      caption: "Onze netwerkkabels per categorie",
      head: ["Categorie", "Snelheid tot", "Uitvoering", "Lengtes"],
      rows: [
        ["CAT6", "1000 Mbps", "Plat, zwart of wit", "0,5 tot 30 meter"],
        ["CAT7", "10 Gbps", "Plat, zwart", "0,5 tot 30 meter"],
        ["CAT8", "40 Gbps", "Plat of rond, zwart", "0,5 tot 30 meter"],
      ],
    },
    faq: [
      {
        q: "Wat is het verschil tussen CAT6, CAT7 en CAT8?",
        a: "De categorie geeft aan welke snelheid de kabel maximaal ondersteunt. Onze CAT6-kabels gaan tot 1000 Mbps, CAT7 tot 10 Gbps en CAT8 tot 40 Gbps. De stekker is bij alle drie dezelfde: RJ45.",
      },
      {
        q: "Wordt mijn internet sneller met een CAT8-kabel?",
        a: "Alleen als de rest van je netwerk die snelheid ook aankan. De snelheid die je haalt, hangt af van je internetabonnement, je modem of router en het apparaat dat je aansluit. De kabel is dan niet meer de beperkende factor.",
      },
      {
        q: "Kan een CAT6-kabel ook 10 Gbps aan?",
        a: CAT6_10G,
      },
      {
        q: "Past een netwerkkabel op mijn modem, tv of spelcomputer?",
        a: "Ja, als het apparaat een netwerkpoort (RJ45) heeft. Dat is de standaard aansluiting op modems, routers, switches, pc's, laptops, smart-tv's, spelcomputers en access points.",
      },
      {
        q: "Kan ik twee netwerkkabels aan elkaar koppelen?",
        a: "Ja, met een RJ45-koppelstuk 1 naar 1 klik je twee kabels aan elkaar. Je hebt geen voeding of software nodig. De koppelstukken worden per 2 stuks geleverd.",
      },
      {
        q: "Maakt een koppelstuk 1 naar 2 van één internetpoort twee verbindingen?",
        a: "Nee. Een koppelstuk 1 naar 2 is geen netwerkswitch: je kunt er niet twee apparaten tegelijk mee op één poort laten internetten. Daarvoor heb je een switch nodig.",
      },
      {
        q: "Wat kost verzending en hoe snel heb ik mijn kabel?",
        a: `Verzending naar Nederland en België kost ${SHIPPING_COST_TEXT} en is gratis vanaf € ${FREE_SHIPPING_THRESHOLD}. De levertijd is ${levertijdTekst()}. Je hebt 14 dagen bedenktijd.`,
      },
    ],
    links: [
      { label: "CAT6-kabels", href: "/categories/cat6" },
      { label: "CAT7-kabels", href: "/categories/cat7" },
      { label: "CAT8-kabels", href: "/categories/cat8" },
      { label: "Platte netwerkkabels", href: "/categories/platte-netwerkkabels" },
      { label: "Koppelstukken & splitters", href: "/categories/rj45-koppelstukken" },
      { label: "Verzending & levering", href: "/content/verzending" },
    ],
  },
  ...EXTRA_CATEGORY_CONTENT,
}

/** Tekst voor een categorie, of null als er (nog) geen is. */
export function categoryContent(handle: string | undefined | null): CategoryContent | null {
  if (!handle) return null
  return CONTENT[handle] ?? null
}

export const CATEGORY_CONTENT_HANDLES = Object.keys(CONTENT)

/**
 * Categorienaam midden in een zin ("Veelgestelde vragen over netwerkkabels").
 * Alleen een gewoon woord krijgt een kleine letter; namen met hoofdletters
 * verderop (CAT8, DisplayPort, Mini DisplayPort) blijven zoals ze zijn.
 */
export function nameInSentence(name: string, lang = "nl"): string {
  // Duits: zelfstandige naamwoorden houden hun hoofdletter.
  if (lang === "de") return name
  const rest = name.slice(1)
  return rest === rest.toLowerCase() && !/\d/.test(name)
    ? name.charAt(0).toLowerCase() + rest
    : name
}

/** FAQPage-JSON-LD; dezelfde vragen en antwoorden als zichtbaar op de pagina. */
export function faqJsonLd(faq: CategoryFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}
