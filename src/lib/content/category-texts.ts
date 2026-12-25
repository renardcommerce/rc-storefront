// Categorieteksten, ronde 2 (zie docs/seo/categorie-sjabloon.md en categories.ts).
// Sleutel = handle van de categorie in Medusa. Specificaties komen uit de
// producttitels en -omschrijvingen in Medusa (stand 21-12-2026).
import { levertijdTekst } from "../util/levering"
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST_TEXT } from "../util/shipping"
import type { CategoryContent, CategoryFaq } from "./categories"

/** Vaste laatste vraag: verzending en levertijd uit de gedeelde constanten. */
export const verzendVraag = (wat: string): CategoryFaq => ({
  q: `Wat kost verzending en hoe snel heb ik mijn ${wat}?`,
  a: `Verzending naar Nederland en België kost ${SHIPPING_COST_TEXT} en is gratis vanaf € ${FREE_SHIPPING_THRESHOLD}. De levertijd is ${levertijdTekst()}. Je hebt 14 dagen bedenktijd.`,
})

/**
 * CAT6 en 10 Gbps (verzoek R, 21-12-2026). De eerste twee zinnen gaan over de
 * CAT6-standaard, niet over onze productdata; de laatste zin zegt wat wij
 * opgeven. Tabellen en lijstjes houden "1000 Mbps" uit de productdata.
 * Eén tekst voor de categorieën CAT6 en Netwerkkabels en voor de koopgids.
 */
export const CAT6_10G_STANDAARD =
  "CAT6 doet 1 Gbps. Op korte afstand, tot ongeveer 55 meter, kan de CAT6-standaard ook tot 10 Gbps aan, als de apparaten aan beide kanten dat ondersteunen."
export const CAT6_10G_ONZE_KABELS =
  "Onze CAT6-kabels zijn opgegeven tot 1000 Mbps: reken daarmee als je kiest."
export const CAT6_10G = `${CAT6_10G_STANDAARD} ${CAT6_10G_ONZE_KABELS}`

export const LENGTES = "0,5, 1, 1,5, 2, 3, 5, 10, 15, 20, 25 en 30 meter"
const LENGTE_TIP =
  "Meet de route die de kabel echt aflegt, dus langs de plint en om de hoek, en neem de eerstvolgende lengte die langer is."
const RJ45_VRAAG: CategoryFaq = {
  q: "Past deze kabel op mijn modem, tv of spelcomputer?",
  a: "Ja, als het apparaat een netwerkpoort (RJ45) heeft. Dat is de standaard aansluiting op modems, routers, switches, pc's, laptops, smart-tv's, spelcomputers en access points.",
}
const HERTZ_VRAAG: CategoryFaq = {
  q: "Wat is het verschil tussen 4K 30Hz en 4K 60Hz?",
  a: "De resolutie is gelijk (4K). Het verschil is het aantal beelden per seconde: 30 of 60. Met 60Hz bewegen muis, sport en games vloeiender. Je haalt het alleen als je bron en je scherm het ook ondersteunen.",
}
const DRIVER_VRAAG: CategoryFaq = {
  q: "Heb ik software of drivers nodig?",
  a: "Nee. De kabels en adapters zijn plug & play: aansluiten, op je scherm de juiste ingang kiezen en klaar.",
}
const RICHTING_VRAAG: CategoryFaq = {
  q: "Kan ik een DisplayPort naar HDMI-kabel ook andersom gebruiken?",
  a: "Nee. De kabel werkt van een DisplayPort-bron naar een HDMI-scherm. Voor een HDMI-bron op een DisplayPort-scherm heb je een HDMI naar DisplayPort-adapter nodig; die is actief en krijgt voeding via USB.",
}

export const EXTRA_CATEGORY_CONTENT: Record<string, CategoryContent> = {
  cat8: {
    intro:
      "CAT8-netwerkkabels met RJ45-stekker, tot 40 Gbps. Plat of rond, zwart, van 0,5 tot 30 meter. Voor een vaste verbinding met pc, console, tv of access point.",
    sections: [
      {
        heading: "Wanneer kies je CAT8?",
        paragraphs: [
          "CAT8 is de snelste categorie in ons assortiment: de kabels ondersteunen snelheden tot 40 Gbps. Je kiest CAT8 als de kabel niet de zwakste schakel mag zijn, bijvoorbeeld tussen modem en router, naar een game-pc of naar een access point.",
          "Die snelheid haal je alleen als je modem, router, switch en het aangesloten apparaat haar ook ondersteunen. Is dat niet zo, dan werkt de kabel gewoon op de snelheid van de rest van je netwerk.",
        ],
      },
      {
        heading: "Plat of rond?",
        items: [
          "Plat: dun en buigzaam, netjes te plaatsen langs muren, plinten, bureaus en kabelgoten.",
          "Rond: de klassieke uitvoering, voor een vaste plek bij je bureau, router, switch of andere netwerkapparatuur.",
        ],
      },
      {
        heading: "Lengtes",
        paragraphs: [`Beide uitvoeringen zijn er in ${LENGTES}. ${LENGTE_TIP}`],
      },
    ],
    table: {
      caption: "Onze CAT8-kabels",
      head: ["Uitvoering", "Kleur", "Snelheid tot", "Lengtes"],
      rows: [
        ["Plat", "Zwart", "40 Gbps", "0,5 tot 30 meter"],
        ["Rond", "Zwart", "40 Gbps", "0,5 tot 30 meter"],
      ],
    },
    faq: [
      {
        q: "Is CAT8 zinvol voor thuis?",
        a: "Voor veel thuisnetwerken is CAT6 (tot 1000 Mbps) snel genoeg. CAT8 kies je als je ruimte wilt voor hogere snelheden, of als je de kabel wegwerkt en hem later niet wilt vervangen. Sneller dan je abonnement en apparatuur toelaten, wordt het niet.",
      },
      {
        q: "Werkt een CAT8-kabel op een oudere router of modem?",
        a: "Ja. De stekker is RJ45, dezelfde als bij CAT6 en CAT7. De kabel werkt dan op de snelheid die je router of modem aankan.",
      },
      {
        q: "Wat is het verschil tussen de platte en de ronde CAT8-kabel?",
        a: "Beide ondersteunen tot 40 Gbps en hebben RJ45-stekkers. De platte kabel is dunner en makkelijker weg te werken; de ronde is de klassieke uitvoering voor een vaste plek.",
      },
      {
        q: "Kan ik een CAT8-kabel verlengen?",
        a: "Ja, met een RJ45-koppelstuk 1 naar 1 klik je twee kabels aan elkaar. Je hebt geen voeding of software nodig.",
      },
      verzendVraag("kabel"),
    ],
    links: [
      { label: "Alle netwerkkabels", href: "/categories/netwerkkabels" },
      { label: "Platte netwerkkabels", href: "/categories/platte-netwerkkabels" },
      { label: "CAT6-kabels", href: "/categories/cat6" },
      { label: "Koppelstukken & splitters", href: "/categories/rj45-koppelstukken" },
      { label: "Verzending & levering", href: "/content/verzending" },
    ],
  },

  cat6: {
    intro:
      "CAT6-netwerkkabels met RJ45-stekker, tot 1000 Mbps. Plat, in zwart of wit, van 0,5 tot 30 meter. Voor internet, streamen, gamen en thuiswerken.",
    sections: [
      {
        heading: "Wanneer is CAT6 genoeg?",
        paragraphs: [
          "Onze CAT6-kabels ondersteunen snelheden tot 1000 Mbps (1 Gbps). Voor internet, streamen, gamen, videobellen en thuiswerken is dat een logische keuze.",
          "De snelheid die je werkelijk haalt, hangt af van je apparatuur en je internetabonnement. Wil je meer ruimte dan 1 Gbps, kijk dan naar CAT7 of CAT8.",
        ],
      },
      {
        heading: "CAT6 en 10 Gbps",
        paragraphs: [
          CAT6_10G,
          "Wil je met zekerheid meer dan 1 Gbps, kies dan CAT7 (tot 10 Gbps) of CAT8 (tot 40 Gbps).",
        ],
      },
      {
        heading: "Zwart of wit?",
        paragraphs: [
          "Alle CAT6-kabels zijn plat en daardoor netjes te plaatsen langs muren, plinten en bureaus. Je kiest uit zwart en wit: wit valt weg langs een witte plint of deurpost, zwart achter een tv-meubel of bureau.",
        ],
      },
      {
        heading: "Lengtes",
        paragraphs: [`Beide kleuren zijn er in ${LENGTES}. ${LENGTE_TIP}`],
      },
    ],
    table: {
      caption: "Onze CAT6-kabels",
      head: ["Kleur", "Uitvoering", "Snelheid tot", "Lengtes"],
      rows: [
        ["Zwart", "Plat", "1000 Mbps", "0,5 tot 30 meter"],
        ["Wit", "Plat", "1000 Mbps", "0,5 tot 30 meter"],
      ],
    },
    faq: [
      {
        q: "Is CAT6 snel genoeg voor mijn internetabonnement?",
        a: "CAT6 ondersteunt tot 1000 Mbps. Heb je een abonnement tot 1 Gbit/s, dan is de kabel niet de beperkende factor. Voor snellere abonnementen of apparatuur kies je CAT7 (tot 10 Gbps) of CAT8 (tot 40 Gbps).",
      },
      {
        q: "Kan een CAT6-kabel ook 10 Gbps aan?",
        a: CAT6_10G,
      },
      {
        q: "Wat is het verschil tussen CAT6 en CAT8?",
        a: "De maximale snelheid: CAT6 tot 1000 Mbps, CAT8 tot 40 Gbps. De stekker (RJ45) is gelijk, dus beide passen op dezelfde apparaten.",
      },
      {
        q: "Hoe werk ik een platte netwerkkabel netjes weg?",
        a: "Leg de kabel langs de plint, langs de muur, achter je bureau of in een kabelgoot. Omdat hij plat en buigzaam is, volgt hij hoeken makkelijk. Kies wit of zwart, passend bij de ondergrond.",
      },
      RJ45_VRAAG,
      verzendVraag("kabel"),
    ],
    links: [
      { label: "Alle netwerkkabels", href: "/categories/netwerkkabels" },
      { label: "Platte netwerkkabels", href: "/categories/platte-netwerkkabels" },
      { label: "CAT8-kabels", href: "/categories/cat8" },
      { label: "Koppelstukken & splitters", href: "/categories/rj45-koppelstukken" },
      { label: "Verzending & levering", href: "/content/verzending" },
    ],
  },

  "platte-netwerkkabels": {
    intro:
      "Platte netwerkkabels in CAT6, CAT7 en CAT8, zwart of wit, van 0,5 tot 30 meter. Dun en buigzaam: netjes weg te werken langs plint, muur of bureau.",
    sections: [
      {
        heading: "Waarom een platte netwerkkabel?",
        paragraphs: [
          "Een platte netwerkkabel is dun en buigzaam. Je legt hem langs een plint, een muur of achter een bureau, of in een kabelgoot, en hij volgt hoeken makkelijk. Zo krijg je een vaste verbinding zonder dat er een dikke kabel in het zicht ligt.",
          "Aan beide kanten zit een gewone RJ45-stekker. De kabel werkt dus op dezelfde apparaten als een ronde netwerkkabel: inpluggen en klaar.",
        ],
      },
      {
        heading: "Welke categorie kies je?",
        items: [
          "CAT6: tot 1000 Mbps, in zwart of wit.",
          "CAT7: tot 10 Gbps, in zwart.",
          "CAT8: tot 40 Gbps, in zwart.",
        ],
      },
      {
        heading: "De juiste lengte",
        paragraphs: [`Alle platte kabels zijn er in ${LENGTES}. ${LENGTE_TIP}`],
      },
    ],
    table: {
      caption: "Onze platte netwerkkabels",
      head: ["Categorie", "Snelheid tot", "Kleur", "Lengtes"],
      rows: [
        ["CAT6", "1000 Mbps", "Zwart of wit", "0,5 tot 30 meter"],
        ["CAT7", "10 Gbps", "Zwart", "0,5 tot 30 meter"],
        ["CAT8", "40 Gbps", "Zwart", "0,5 tot 30 meter"],
      ],
    },
    faq: [
      {
        q: "Is een platte netwerkkabel even snel als een ronde?",
        a: "Bij ons wel: de platte en de ronde CAT8-kabel ondersteunen allebei tot 40 Gbps. De categorie bepaalt de maximale snelheid, niet de vorm.",
      },
      {
        q: "Welke platte netwerkkabel is er in het wit?",
        a: "De platte CAT6-kabel is er in wit en in zwart. CAT7 en CAT8 zijn zwart.",
      },
      {
        q: "Hoe werk ik een platte netwerkkabel netjes weg?",
        a: "Leg de kabel langs de plint, langs de muur, achter je bureau of in een kabelgoot. Omdat hij plat en buigzaam is, volgt hij hoeken makkelijk.",
      },
      RJ45_VRAAG,
      {
        q: "Wat doe ik als de kabel net te kort is?",
        a: "Met een RJ45-koppelstuk 1 naar 1 klik je twee netwerkkabels aan elkaar. Je hebt geen voeding of software nodig.",
      },
      verzendVraag("kabel"),
    ],
    links: [
      { label: "Alle netwerkkabels", href: "/categories/netwerkkabels" },
      { label: "CAT6-kabels", href: "/categories/cat6" },
      { label: "CAT7-kabels", href: "/categories/cat7" },
      { label: "CAT8-kabels", href: "/categories/cat8" },
      { label: "Koppelstukken & splitters", href: "/categories/rj45-koppelstukken" },
    ],
  },

  "rj45-koppelstukken": {
    intro:
      "RJ45-koppelstukken om netwerkkabels te verlengen of te koppelen. 1 naar 1 en 1 naar 2, zwart, per 2 stuks. Geen voeding of software nodig.",
    sections: [
      {
        heading: "Wat doet een koppelstuk?",
        paragraphs: [
          "Een koppelstuk heeft RJ45-aansluitingen waar je netwerkkabels in vastklikt. Je hebt geen gereedschap, voeding of software nodig. Het is compact en zwart, en makkelijk weg te werken achter een bureau, tv-meubel of router.",
        ],
      },
      {
        heading: "1 naar 1 of 1 naar 2?",
        items: [
          "1 naar 1: verbindt twee netwerkkabels tot één langere kabel. Handig als een internetkabel net te kort is.",
          "1 naar 2: een compacte RJ45-aansluiting voor kabelbeheer. Let op: dit is geen netwerkswitch en maakt van één internetpoort geen twee gelijktijdige internetverbindingen.",
        ],
      },
      {
        heading: "Waar gebruik je ze?",
        items: [
          "Bij een thuiswerkplek of kantooropstelling.",
          "In de modemkast of de routerhoek.",
          "Achter het tv-meubel, bij een smart-tv of spelcomputer.",
        ],
      },
    ],
    table: {
      caption: "Onze koppelstukken",
      head: ["Type", "Waarvoor", "Aansluiting", "Per verpakking"],
      rows: [
        ["1 naar 1", "Twee netwerkkabels verlengen", "RJ45 naar RJ45", "2 stuks"],
        ["1 naar 2", "Kabelbeheer, geen netwerkswitch", "RJ45 naar RJ45", "2 stuks"],
      ],
    },
    faq: [
      {
        q: "Hoe verleng ik een netwerkkabel?",
        a: "Klik de bestaande kabel in de ene kant van een koppelstuk 1 naar 1 en een tweede kabel in de andere kant. Daarna werkt het als één langere kabel, zonder voeding of software.",
      },
      {
        q: "Maakt een koppelstuk 1 naar 2 van één internetpoort twee verbindingen?",
        a: "Nee. Een koppelstuk 1 naar 2 is geen netwerkswitch: je kunt er niet twee apparaten tegelijk mee op één poort laten internetten. Daarvoor heb je een switch nodig.",
      },
      {
        q: "Heeft een koppelstuk stroom nodig?",
        a: "Nee. Je gebruikt het direct, zonder adapter, stroomkabel of installatie.",
      },
      {
        q: "Werkt een koppelstuk met CAT6-, CAT7- en CAT8-kabels?",
        a: "De koppelstukken zijn gemaakt voor standaard RJ45-netwerkkabels. Al onze CAT6-, CAT7- en CAT8-kabels hebben RJ45-stekkers en passen er dus in.",
      },
      {
        q: "Hoeveel koppelstukken zitten er in een verpakking?",
        a: "Twee. Zowel het koppelstuk 1 naar 1 als het koppelstuk 1 naar 2 wordt als set van 2 stuks geleverd, handig voor meerdere plekken of als reserve.",
      },
      verzendVraag("koppelstuk"),
    ],
    links: [
      { label: "Alle netwerkkabels", href: "/categories/netwerkkabels" },
      { label: "Platte netwerkkabels", href: "/categories/platte-netwerkkabels" },
      { label: "CAT8-kabels", href: "/categories/cat8" },
      { label: "Verzending & levering", href: "/content/verzending" },
    ],
  },

  displayport: {
    intro:
      "DisplayPort-kabels en -adapters: van DisplayPort naar HDMI, VGA of DisplayPort. Sluit je pc of laptop aan op een monitor, tv of beamer. Plug & play.",
    sections: [
      {
        heading: "Welke DisplayPort-kabel heb je nodig?",
        paragraphs: [
          "Kijk eerst welke aansluiting je scherm heeft. Je pc, laptop, docking station of videokaart heeft de DisplayPort-uitgang; de kabel of adapter bepaalt waar je op uitkomt.",
        ],
        items: [
          "Scherm met HDMI: DisplayPort naar HDMI, als kabel of als adapter.",
          "Scherm met DisplayPort: een DisplayPort naar DisplayPort-kabel.",
          "Ouder scherm of beamer met VGA: een DisplayPort naar VGA-adapterkabel (Full HD, 60Hz).",
        ],
      },
      {
        heading: "Kabel of adapter?",
        items: [
          "Kabel (male naar male): één kabel van bron naar scherm, zonder losse tussenstukken.",
          "Adapter of adapterkabel (male naar female): je gebruikt de HDMI- of VGA-kabel die je al hebt.",
        ],
      },
      {
        heading: "Let op de richting",
        paragraphs: [
          "Een DisplayPort naar HDMI-kabel werkt van een DisplayPort-bron naar een HDMI-scherm. Wil je het omgekeerde, een HDMI-bron op een DisplayPort-scherm, dan heb je een HDMI naar DisplayPort-adapter nodig. Die is actief en krijgt voeding via USB.",
        ],
      },
      {
        heading: "Resolutie en hertz",
        paragraphs: [
          "Bij elk product staat de maximale resolutie en het aantal hertz (Hz), bijvoorbeeld 4K 30Hz of 4K 60Hz. Hoe hoger het aantal hertz, hoe vloeiender bewegend beeld. Je haalt dit alleen als je bron en je scherm het ook ondersteunen.",
        ],
      },
    ],
    table: {
      caption: "Onze DisplayPort-kabels en -adapters",
      head: ["Verbinding", "Beeld tot", "Uitvoering"],
      rows: [
        ["DisplayPort naar HDMI", "4K 30Hz, 4K 60Hz, 4K 120Hz of 8K 60Hz", "Kabel van 1 tot 3 meter, adapter of adapterkabel"],
        ["DisplayPort naar DisplayPort", "16K 120Hz", "Kabel van 1, 2 of 3 meter"],
        ["DisplayPort naar VGA", "Full HD 60Hz", "Adapterkabel"],
        ["HDMI naar DisplayPort", "4K 60Hz", "Actieve adapter of kabel met USB-voeding"],
      ],
    },
    faq: [
      {
        q: "Geeft DisplayPort naar HDMI ook geluid door?",
        a: "Ja. Beeld en geluid gaan samen via HDMI, als beide apparaten dit ondersteunen.",
      },
      RICHTING_VRAAG,
      HERTZ_VRAAG,
      DRIVER_VRAAG,
      {
        q: "Mijn laptop heeft een kleinere aansluiting. Wat nu?",
        a: "Dan heeft je laptop mogelijk Mini DisplayPort. Een gewone DisplayPort-stekker past daar niet in. Daarvoor hebben we aparte Mini DisplayPort-kabels en -adapters.",
      },
      verzendVraag("kabel of adapter"),
    ],
    links: [
      { label: "DisplayPort naar HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Audio & Video", href: "/categories/audio-video" },
      { label: "Verzending & levering", href: "/content/verzending" },
    ],
  },

  "displayport-naar-hdmi": {
    intro:
      "DisplayPort naar HDMI-kabels en -adapters. Sluit een pc of laptop met DisplayPort aan op een tv, monitor of beamer met HDMI. 4K en 8K, plug & play.",
    sections: [
      {
        heading: "Kabel, adapter of adapterkabel?",
        items: [
          "Kabel (DisplayPort male naar HDMI male): alles in één. Je hebt geen losse adapter of extra HDMI-kabel nodig. Lengtes: 1, 1,8, 2 en 3 meter.",
          "Compacte adapter (DisplayPort male naar HDMI female): een klein tussenstuk waar je je eigen HDMI-kabel in steekt.",
          "Adapterkabel: een kort stukje kabel met een HDMI-aansluiting, ook voor je eigen HDMI-kabel.",
        ],
      },
      {
        heading: "Welke resolutie kies je?",
        paragraphs: [
          "Onze DisplayPort naar HDMI-producten zijn er voor 4K 30Hz, 4K 60Hz, 4K 120Hz en 8K 60Hz. Kies wat je scherm aankan. Een hogere variant werkt ook op een scherm met een lagere resolutie; andersom beperkt een 4K 30Hz-kabel een 4K 60Hz-scherm tot 30 beelden per seconde.",
        ],
      },
      {
        heading: "Alleen van DisplayPort naar HDMI",
        paragraphs: [
          "Je sluit de DisplayPort-kant aan op de bron (pc, laptop, docking station of videokaart) en de HDMI-kant op het scherm. Andersom werkt het niet: voor een HDMI-bron op een DisplayPort-scherm is er de HDMI naar DisplayPort-adapter met USB-voeding.",
        ],
      },
      {
        heading: "Uitvoeringen",
        paragraphs: [
          "Naast de standaard uitvoering zijn er adapters met een aluminium behuizing en kabels met een sterke, flexibele nylon mantel voor intensiever gebruik.",
        ],
      },
    ],
    table: {
      caption: "DisplayPort naar HDMI: onze uitvoeringen",
      head: ["Uitvoering", "Beeld tot", "Lengte"],
      rows: [
        ["Kabel", "4K 30Hz, 4K 60Hz, 4K 120Hz of 8K 60Hz", "1, 1,8, 2 of 3 meter"],
        ["Compacte adapter", "4K 30Hz of 4K 60Hz", "Geen kabel"],
        ["Adapterkabel", "4K 30Hz, 4K 60Hz of 8K 60Hz", "Korte kabel"],
      ],
    },
    faq: [
      {
        q: "Geeft een DisplayPort naar HDMI-kabel ook geluid door?",
        a: "Ja. Beeld en geluid gaan samen via HDMI, als beide apparaten dit ondersteunen.",
      },
      RICHTING_VRAAG,
      HERTZ_VRAAG,
      {
        q: "Kan ik mijn pc hiermee op een tv aansluiten?",
        a: "Ja. De kabels en adapters zijn geschikt voor monitoren, tv's en beamers met een HDMI-ingang. Kies op de tv de HDMI-ingang waar je de kabel in hebt gestoken.",
      },
      DRIVER_VRAAG,
      verzendVraag("kabel of adapter"),
    ],
    links: [
      { label: "Alle DisplayPort-kabels", href: "/categories/displayport" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Audio & Video", href: "/categories/audio-video" },
      { label: "Verzending & levering", href: "/content/verzending" },
    ],
  },

  "mini-displayport": {
    intro:
      "Mini DisplayPort-kabels en -adapters naar HDMI en DisplayPort. Sluit je laptop of pc met Mini DisplayPort aan op een monitor, tv of beamer.",
    sections: [
      {
        heading: "Heb je Mini DisplayPort?",
        paragraphs: [
          "Mini DisplayPort is de kleine variant van DisplayPort. Controleer welke uitgang je laptop of pc heeft voordat je bestelt: een Mini DisplayPort-stekker past niet in een gewone DisplayPort-poort, en andersom ook niet.",
        ],
      },
      {
        heading: "Naar HDMI of naar DisplayPort?",
        items: [
          "Scherm met HDMI: een Mini DisplayPort naar HDMI-kabel van 1,8 of 3 meter, of een adapterkabel voor je eigen HDMI-kabel. In 4K 30Hz en 4K 60Hz.",
          "Scherm met DisplayPort: een Mini DisplayPort naar DisplayPort-kabel van 1, 2 of 3 meter.",
          "Verloopstuk: een aluminium adapter van Mini DisplayPort naar DisplayPort, of van DisplayPort naar Mini DisplayPort (4K 60Hz).",
        ],
      },
      {
        heading: "Kabel of adapterkabel?",
        paragraphs: [
          "Met een kabel ga je in één keer van je laptop naar het scherm. Een adapterkabel is kort en heeft een HDMI-aansluiting: je gebruikt hem met een HDMI-scherm of met een losse HDMI-kabel die je al hebt.",
        ],
      },
    ],
    table: {
      caption: "Onze Mini DisplayPort-kabels en -adapters",
      head: ["Verbinding", "Beeld tot", "Uitvoering"],
      rows: [
        ["Mini DisplayPort naar HDMI", "4K 30Hz of 4K 60Hz", "Kabel van 1,8 of 3 meter, of adapterkabel"],
        ["Mini DisplayPort naar DisplayPort", "16K 60Hz", "Kabel van 1, 2 of 3 meter"],
        ["Mini DisplayPort en DisplayPort, verloopstuk", "4K 60Hz", "Aluminium adapter"],
      ],
    },
    faq: [
      {
        q: "Geeft Mini DisplayPort naar HDMI ook geluid door?",
        a: "Ja, de kabels en adapters zijn geschikt voor beeld en geluid, wanneer je apparaat audio via Mini DisplayPort ondersteunt.",
      },
      {
        q: "Kan ik de adapterkabel met mijn eigen HDMI-kabel gebruiken?",
        a: "Ja. De adapterkabel heeft een HDMI-aansluiting. Je steekt er je eigen HDMI-kabel in, of je sluit hem aan op een scherm met een vaste HDMI-kabel.",
      },
      HERTZ_VRAAG,
      DRIVER_VRAAG,
      verzendVraag("kabel of adapter"),
    ],
    links: [
      { label: "Alle DisplayPort-kabels", href: "/categories/displayport" },
      { label: "DisplayPort naar HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Audio & Video", href: "/categories/audio-video" },
      { label: "Verzending & levering", href: "/content/verzending" },
    ],
  },

  "audio-video": {
    intro:
      "Kabels en adapters om je pc of laptop aan te sluiten op een monitor, tv of beamer. Van DisplayPort of Mini DisplayPort naar HDMI of VGA. Plug & play.",
    sections: [
      {
        heading: "Zo vind je de juiste kabel",
        paragraphs: [
          "Kijk naar twee aansluitingen: de uitgang van je computer en de ingang van je scherm. De kabel of adapter vormt de brug daartussen.",
        ],
        items: [
          "Je computer heeft DisplayPort en je scherm HDMI: kies DisplayPort naar HDMI.",
          "Je computer heeft het kleinere Mini DisplayPort en je scherm HDMI: kies Mini DisplayPort naar HDMI.",
          "Je computer heeft DisplayPort en je oudere monitor of beamer VGA: kies DisplayPort naar VGA.",
        ],
      },
      {
        heading: "Kabel, adapter of adapterkabel?",
        items: [
          "Kabel: loopt in één keer van je computer naar het scherm.",
          "Adapter: een klein tussenstuk waar je je eigen HDMI-kabel in steekt.",
          "Adapterkabel: hetzelfde idee, maar met een kort stukje kabel. Dat geeft minder druk op de poort van je laptop.",
        ],
      },
      {
        heading: "Let op resolutie, hertz en richting",
        paragraphs: [
          "Bij elk product staat het hoogste beeld dat het aankan, zoals 4K 30Hz of 4K 60Hz. Je computer en je scherm moeten dat beeld ook ondersteunen.",
          "De kabels werken in één richting: van de computer naar het scherm. Controleer dus welke kant DisplayPort is en welke kant HDMI of VGA.",
        ],
      },
    ],
    table: {
      caption: "Van je computer naar je scherm",
      head: ["Verbinding", "Beeld tot", "Geluid", "Uitvoering"],
      rows: [
        ["DisplayPort naar HDMI", "4K 30Hz, 4K 60Hz, 4K 120Hz of 8K 60Hz", "Ja, als je apparaten dit ondersteunen", "Kabel, adapter of adapterkabel"],
        ["Mini DisplayPort naar HDMI", "4K 30Hz of 4K 60Hz", "Ja, als je apparaten dit ondersteunen", "Kabel of adapterkabel"],
        ["DisplayPort naar VGA", "Full HD 60Hz", "Nee", "Adapterkabel"],
      ],
    },
    faq: [
      {
        q: "Hoe weet ik of ik DisplayPort of HDMI heb?",
        a: "Een DisplayPort-stekker heeft één schuine hoek, een HDMI-stekker loopt aan twee kanten schuin toe. Vaak staat de naam ook bij de poort. Mini DisplayPort is een stuk kleiner en bijna vierkant.",
      },
      {
        q: "Krijg ik ook geluid op mijn tv of monitor?",
        a: "Via HDMI wel, als je computer en je scherm dat ondersteunen. Kies het scherm daarna als geluidsuitgang op je computer. VGA geeft alleen beeld door.",
      },
      {
        q: "Kan ik een oude monitor of beamer met VGA nog gebruiken?",
        a: "Ja, met een DisplayPort naar VGA-adapterkabel. Die gaat tot Full HD bij 60Hz. Je hebt ook een losse VGA-kabel nodig; die is niet meegeleverd.",
      },
      HERTZ_VRAAG,
      DRIVER_VRAAG,
      verzendVraag("kabel of adapter"),
    ],
    links: [
      { label: "DisplayPort", href: "/categories/displayport" },
      { label: "DisplayPort naar HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Verzending & levering", href: "/content/verzending" },
    ],
  },
}
