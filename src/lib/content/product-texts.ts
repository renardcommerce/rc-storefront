// Eigen teksten op de productpagina: specificatietabel, "geschikt voor" en
// veelgestelde vragen. Sleutel = handle van het product in Medusa.
//
// Regels (gelijk aan de categorieteksten, zie docs/seo/categorie-sjabloon.md):
// - Alleen de 14 bestelbare producten (stand 21-12-2026). Een product zonder
//   blok hier houdt de bestaande, afgeleide specificaties en krijgt geen FAQ.
// - Elke waarde komt uit de titel of de omschrijving van dat product in Medusa.
//   Staat iets daar niet (kleur van een DisplayPort-kabel, lengte van een
//   adapter), dan staat het hier ook niet: liever geen veld dan een fout veld.
// - Geen prijzen, voorraad of levertijd: die staan al op de pagina.
// - Platte tekst (geen HTML); de FAQ wordt ook als FAQPage-JSON-LD uitgeleverd.
import type { CategoryFaq } from "./categories"

export type ProductSpecRow = { label: string; value: string }
export type ProductText = {
  /** Meta description (max. 155 tekens), per product anders: de omschrijvingen in Medusa beginnen vaak gelijk. */
  meta: string
  /** Vervangt de afgeleide rijen (lengte, aansluiting, versie) in de tabel. */
  specs: ProductSpecRow[]
  suitableFor: string[]
  notFor: string[]
  faq: CategoryFaq[]
}

// ---------- netwerkkabels ----------

const NETWERK_GESCHIKT = [
  "Modem, router en switch",
  "Pc en laptop",
  "Smart-tv, spelcomputer en mediaspeler",
  "Access point",
  "Thuis en op kantoor, binnen",
]
const NETWERK_NIET = ["Apparaten zonder RJ45-netwerkpoort", "Gebruik buiten"]

const RJ45_VRAAG: CategoryFaq = {
  q: "Past deze kabel op mijn modem, tv of spelcomputer?",
  a: "Ja, als het apparaat een RJ45-netwerkpoort heeft. De kabel werkt met modems, routers, switches, pc's, laptops, spelcomputers, smart-tv's en access points. Aansluiten op twee netwerkpoorten en hij werkt.",
}
const BINNEN_VRAAG: CategoryFaq = {
  q: "Kan ik deze kabel buiten of onder een deur door leggen?",
  a: "De kabel is bedoeld voor binnengebruik. Vermijd scherpe knikken en beknelling, en leg hem niet langdurig onder een deur of zware meubels.",
}
const CAT8_SNELHEID_VRAAG: CategoryFaq = {
  q: "Haal ik met deze kabel 40 Gbps?",
  a: "Alleen als je modem, router, switch en het aangesloten apparaat die snelheid ook ondersteunen. Je internetsnelheid blijft afhankelijk van je abonnement en provider. De kabel is dan niet de beperkende factor.",
}

const METER: Record<string, string> = { "0,5": "0,5 meter", "1": "1 meter", "2": "2 meter", "3": "3 meter" }
const LENGTE_TIP =
  "Meet de route die de kabel echt aflegt en zorg dat er geen spanning op de stekkers staat."
// Waarvoor de lengte handig is. Gebruik uit de productomschrijving (modem,
// router, switch, pc, tv, bureau, plint, meubel); de afstand is de lengte zelf.
const LENGTE_GEBRUIK: Record<string, string> = {
  "0,5": "Voor apparaten die direct naast of boven elkaar staan, zoals een modem, router en switch bij elkaar.",
  "1": "Voor apparaten die dicht bij elkaar staan, bijvoorbeeld van router naar switch of naar een pc op hetzelfde bureau.",
  "2": "Voor een pc, laptop, tv of spelcomputer op korte afstand van het modem of de router, bijvoorbeeld in hetzelfde meubel.",
  "3": "Voor een apparaat in dezelfde ruimte als het modem of de router, als de kabel een stuk langs de plint of achter een meubel loopt.",
}

type Netwerk = {
  cat: "CAT6" | "CAT8"
  snelheid: string
  vorm: "Plat" | "Rond"
  lengte: keyof typeof LENGTE_GEBRUIK
}

const netwerkSpecs = (n: Netwerk): ProductSpecRow[] => [
  { label: "Type", value: "Netwerkkabel (internetkabel)" },
  { label: "Categorie", value: n.cat },
  { label: "Snelheid", value: `tot ${n.snelheid}` },
  { label: "Uitvoering", value: n.vorm },
  { label: "Kabeltype", value: "UTP" },
  { label: "Aansluiting", value: "RJ45 naar RJ45" },
  { label: "Lengte", value: `${n.lengte} m` },
  { label: "Kleur", value: "Zwart" },
  { label: "Gebruik", value: "Binnen" },
]

const lengteVraag = (n: Netwerk): CategoryFaq => ({
  q: `Waarvoor is een netwerkkabel van ${METER[n.lengte]} handig?`,
  a: `${LENGTE_GEBRUIK[n.lengte]} ${LENGTE_TIP}`,
})

const cat8Plat = (lengte: Netwerk["lengte"]): ProductText => {
  const n: Netwerk = { cat: "CAT8", snelheid: "40 Gbps", vorm: "Plat", lengte }
  return {
    meta: `Platte zwarte CAT8-netwerkkabel van ${METER[lengte]}, tot 40 Gbps. Makkelijk weg te werken langs plint of bureau. Voor modem, router, pc, tv en spelcomputer.`,
    specs: netwerkSpecs(n),
    suitableFor: [...NETWERK_GESCHIKT, "Wegwerken langs plint, muur, bureau of in een kabelgoot"],
    notFor: NETWERK_NIET,
    faq: [lengteVraag(n), CAT8_SNELHEID_VRAAG, RJ45_VRAAG, BINNEN_VRAAG],
  }
}

const cat8Rond = (lengte: Netwerk["lengte"]): ProductText => {
  const n: Netwerk = { cat: "CAT8", snelheid: "40 Gbps", vorm: "Rond", lengte }
  return {
    meta: `Ronde zwarte CAT8-netwerkkabel van ${METER[lengte]}, tot 40 Gbps, met RJ45-stekkers. Voor een vaste plek bij je bureau, router, switch of access point.`,
    specs: netwerkSpecs(n),
    suitableFor: [...NETWERK_GESCHIKT, "Een vaste plek bij bureau, router of switch"],
    notFor: NETWERK_NIET,
    faq: [
      {
        q: "Wanneer kies je de ronde in plaats van de platte CAT8-kabel?",
        a: "De snelheid is gelijk: beide ondersteunen tot 40 Gbps. Rond is de uitvoering voor een vaste plek bij je bureau, router, switch of andere netwerkapparatuur. Plat is dunner en makkelijker weg te werken langs een plint.",
      },
      CAT8_SNELHEID_VRAAG,
      lengteVraag(n),
      RJ45_VRAAG,
    ],
  }
}

const cat6Plat = (lengte: Netwerk["lengte"]): ProductText => {
  const n: Netwerk = { cat: "CAT6", snelheid: "1000 Mbps", vorm: "Plat", lengte }
  return {
    meta: `Platte zwarte CAT6-netwerkkabel van ${METER[lengte]}, tot 1000 Mbps. Voor internet, streamen, gamen en werken. Makkelijk weg te werken langs een plint.`,
    specs: netwerkSpecs(n),
    suitableFor: [...NETWERK_GESCHIKT, "Wegwerken langs plint, muur, bureau of in een kabelgoot"],
    notFor: NETWERK_NIET,
    faq: [
      {
        q: "Is deze CAT6-kabel snel genoeg voor mijn internet?",
        a: "De kabel ondersteunt snelheden tot 1000 Mbps. Dat is bedoeld voor internet, streamen, gamen en werken. De snelheid die je haalt, hangt ook af van je modem, router, switch, apparaat en internetabonnement.",
      },
      lengteVraag(n),
      RJ45_VRAAG,
      BINNEN_VRAAG,
    ],
  }
}

// ---------- koppelstuk ----------

const KOPPELSTUK_1_NAAR_2: ProductText = {
  meta: "Zwart RJ45-koppelstuk 1 naar 2, set van 2 stuks. Klik je netwerkkabels netjes vast, zonder stroom of software. Let op: het is geen netwerkswitch.",
  specs: [
    { label: "Type", value: "RJ45-koppelstuk" },
    { label: "Uitvoering", value: "1 naar 2" },
    { label: "Aansluiting", value: "RJ45 naar RJ45" },
    { label: "Aantal", value: "2 stuks" },
    { label: "Kleur", value: "Zwart" },
    { label: "Lengte", value: "circa 0,04 m" },
    { label: "Voeding", value: "Niet nodig" },
    { label: "Installatie", value: "Plug & play, geen software" },
  ],
  suitableFor: [
    "Standaard RJ45-netwerkkabels",
    "Kabelbeheer bij een thuiswerkplek of op kantoor",
    "Modemkast of routerhoek",
    "Achter tv, mediabox, computer of spelcomputer",
  ],
  notFor: [
    "Twee apparaten tegelijk laten internetten op één poort: daarvoor heb je een netwerkswitch nodig",
  ],
  faq: [
    {
      q: "Kan ik hiermee twee apparaten tegelijk laten internetten op één poort?",
      a: "Nee. Dit koppelstuk is geen netwerkswitch, router of versterker. Het maakt van één internetpoort geen twee gelijktijdige internetverbindingen. Wil je twee apparaten tegelijk bekabeld aansluiten, gebruik dan een netwerkswitch.",
    },
    {
      q: "Waarvoor gebruik je een koppelstuk 1 naar 2 dan wel?",
      a: "Voor kabelbeheer: een compacte RJ45-aansluiting waarin je netwerkkabels vastklikt, zodat ze netjes aangesloten blijven en je ze niet steeds hoeft los te halen.",
    },
    {
      q: "Heeft het koppelstuk stroom of software nodig?",
      a: "Nee. Je klikt de RJ45-stekkers stevig vast en het koppelstuk is klaar voor gebruik, zonder adapter, stroomkabel of installatieprogramma.",
    },
    {
      q: "Hoeveel koppelstukken zitten er in de verpakking?",
      a: "Twee. Het koppelstuk wordt geleverd als set van 2 stuks, in een compacte zwarte uitvoering.",
    },
  ],
}

// ---------- DisplayPort ----------

const DP_BRON = "Pc, laptop of grafische kaart met DisplayPort-uitgang"

const DP_RICHTING_VRAAG = (wat: string): CategoryFaq => ({
  q: `Kan ik deze ${wat} ook van HDMI naar DisplayPort gebruiken?`,
  a: "Nee. Het signaal gaat in één richting: van een DisplayPort-bron naar een HDMI-scherm. Voor een HDMI-bron op een DisplayPort-scherm heb je een HDMI naar DisplayPort-kabel of een actieve adapter nodig.",
})
const DP_ANDERE_POORT_VRAAG = (wat: string): CategoryFaq => ({
  q: `Past deze ${wat} op een laptop met USB-C of Mini DisplayPort?`,
  a: "Nee. De stekker is een gewone DisplayPort-stekker. Die past niet in een USB-C- of Mini DisplayPort-aansluiting. Controleer welke uitgang je pc of laptop heeft voordat je bestelt.",
})
const HZ_30_VRAAG: CategoryFaq = {
  q: "Wat betekent 4K 30Hz?",
  a: "Je scherm krijgt een 4K-beeld met 30 beelden per seconde. Met de 4K 60Hz-uitvoering zijn dat er 60 en bewegen muis, sport en games vloeiender. Je haalt 4K 30Hz alleen als je bron en je scherm het ondersteunen.",
}
const hz60Vraag = (wat: string, metKabel: boolean): CategoryFaq => ({
  q: `Haal ik met deze ${wat} altijd 4K 60Hz?`,
  a: `Alleen als je bron, je scherm${metKabel ? ", je HDMI-kabel" : ""} en de instellingen 4K 60Hz ondersteunen. De maximale resolutie en het aantal hertz hangen dus ook van je apparaten af.`,
})
const HDMI_KABEL_NODIG_VRAAG = (wat: string): CategoryFaq => ({
  q: `Heb ik bij deze ${wat} nog een HDMI-kabel nodig?`,
  a: `Ja. De ${wat} heeft een HDMI-aansluiting (female). Je steekt er een losse HDMI-kabel in en sluit die aan op je monitor, tv of beamer.`,
})

const dpHdmiKabel = (beeld: "4K 30Hz" | "4K 60Hz", lengte: "1,8" | "3"): ProductText => ({
  meta: `DisplayPort naar HDMI-kabel van ${lengte} meter, beeld tot ${beeld}. Van een pc of laptop met DisplayPort direct naar een tv, monitor of beamer met HDMI.`,
  specs: [
    { label: "Type", value: "Kabel" },
    { label: "Aansluiting", value: "DisplayPort naar HDMI" },
    { label: "Stekkers", value: "DisplayPort male naar HDMI male" },
    { label: "Beeld tot", value: beeld },
    { label: "Lengte", value: `${lengte} m` },
    { label: "Richting", value: "Alleen van DisplayPort naar HDMI" },
    { label: "Geluid", value: "Kan mee via HDMI, als beide apparaten dit ondersteunen" },
    { label: "Installatie", value: "Plug & play" },
  ],
  suitableFor: [
    DP_BRON,
    "Tv, monitor of beamer met HDMI-ingang",
    "Een tweede scherm voor thuiswerken of kantoor",
    "Presentaties, films, series en games op een groter scherm",
  ],
  notFor: ["Een HDMI-bron op een DisplayPort-scherm", "USB-C- of Mini DisplayPort-aansluitingen"],
  faq: [
    {
      q: "Heb ik nog een adapter of een losse HDMI-kabel nodig?",
      a: "Nee. Dit is één kabel met aan de ene kant een DisplayPort-stekker en aan de andere kant een HDMI-stekker. De DisplayPort-kant gaat in je pc of laptop, de HDMI-kant in het scherm.",
    },
    DP_RICHTING_VRAAG("kabel"),
    beeld === "4K 30Hz" ? HZ_30_VRAAG : hz60Vraag("kabel", false),
    DP_ANDERE_POORT_VRAAG("kabel"),
  ],
})

const DP_ADAPTER_GESCHIKT = [
  "Pc, laptop, docking station of werkstation met DisplayPort-uitgang",
  "Monitor, tv of beamer met HDMI-ingang",
  "Je eigen HDMI-kabel",
  "Een tweede scherm, thuiswerkplek of presentatie",
]
const DP_ADAPTER_NIET = [
  "Een HDMI-bron op een DisplayPort-scherm",
  "USB-C- of Mini DisplayPort-aansluitingen",
]

const DP_HDMI_ADAPTER_COMPACT_60: ProductText = {
  meta: "Compacte DisplayPort naar HDMI-adapter, beeld tot 4K 60Hz. Sluit je eigen HDMI-kabel aan tussen je pc of laptop en een monitor, tv of beamer.",
  specs: [
    { label: "Type", value: "Compacte adapter" },
    { label: "Aansluiting", value: "DisplayPort naar HDMI" },
    { label: "Stekkers", value: "DisplayPort male naar HDMI female" },
    { label: "Beeld tot", value: "4K 60Hz" },
    { label: "Richting", value: "Alleen van DisplayPort naar HDMI" },
    { label: "Geluid", value: "Via HDMI, als beide apparaten dit ondersteunen" },
    { label: "HDMI-kabel", value: "Los nodig" },
    { label: "Installatie", value: "Plug & play, geen driver of software" },
  ],
  suitableFor: DP_ADAPTER_GESCHIKT,
  notFor: DP_ADAPTER_NIET,
  faq: [
    HDMI_KABEL_NODIG_VRAAG("adapter"),
    DP_RICHTING_VRAAG("adapter"),
    hz60Vraag("adapter", true),
    {
      q: "Geeft de adapter ook geluid door?",
      a: "Ja, beeld en geluid gaan samen via HDMI, als je bron en je scherm dat allebei ondersteunen.",
    },
  ],
}

const DP_HDMI_ADAPTERKABEL_30: ProductText = {
  meta: "DisplayPort naar HDMI-adapterkabel, beeld tot 4K 30Hz. Kort en flexibel, dus minder druk op de poort van je pc of laptop. Voor je eigen HDMI-kabel.",
  specs: [
    { label: "Type", value: "Adapterkabel" },
    { label: "Aansluiting", value: "DisplayPort naar HDMI" },
    { label: "Stekkers", value: "DisplayPort male naar HDMI female" },
    { label: "Beeld tot", value: "4K 30Hz" },
    { label: "Richting", value: "Alleen van DisplayPort naar HDMI" },
    { label: "Geluid", value: "Via HDMI, als beide apparaten dit ondersteunen" },
    { label: "HDMI-kabel", value: "Los nodig" },
    { label: "Installatie", value: "Plug & play, geen driver of software" },
  ],
  suitableFor: DP_ADAPTER_GESCHIKT,
  notFor: DP_ADAPTER_NIET,
  faq: [
    HDMI_KABEL_NODIG_VRAAG("adapterkabel"),
    {
      q: "Wat is het verschil met de compacte adapter?",
      a: "De adapterkabel heeft een kort, flexibel stukje kabel tussen de DisplayPort-stekker en de HDMI-aansluiting. Daardoor staat er minder druk op de poort van je pc of laptop. De compacte adapter is één vast blokje.",
    },
    DP_RICHTING_VRAAG("adapterkabel"),
    HZ_30_VRAAG,
  ],
}

const DP_VGA_ADAPTERKABEL: ProductText = {
  meta: "DisplayPort naar VGA-adapterkabel, Full HD bij 60Hz. Sluit een pc of laptop aan op een ouder VGA-scherm of een beamer. VGA-kabel los nodig.",
  specs: [
    { label: "Type", value: "Adapterkabel" },
    { label: "Aansluiting", value: "DisplayPort naar VGA" },
    { label: "Stekkers", value: "DisplayPort male naar VGA female" },
    { label: "Beeld tot", value: "Full HD 1080p, 60Hz" },
    { label: "Lengte", value: "circa 0,15 m" },
    { label: "Kleur", value: "Zwart" },
    { label: "Richting", value: "Alleen van DisplayPort naar VGA" },
    { label: "Geluid", value: "Nee, VGA geeft alleen beeld door" },
    { label: "VGA-kabel", value: "Los nodig, niet meegeleverd" },
    { label: "Installatie", value: "Plug & play, geen driver of software" },
  ],
  suitableFor: [
    "Laptop, desktop of videokaart met DisplayPort-uitgang",
    "Monitor, beamer of scherm met VGA-ingang",
    "Een ouder VGA-scherm opnieuw gebruiken",
    "Presentaties via een VGA-beamer",
  ],
  notFor: [
    "Een VGA-bron op een DisplayPort-scherm",
    "HDMI-, USB-C- of Mini DisplayPort-aansluitingen",
  ],
  faq: [
    {
      q: "Geeft deze adapter ook geluid door?",
      a: "Nee. VGA geeft alleen beeld door, geen geluid. Het geluid loopt via je computer, je laptop of aparte speakers.",
    },
    {
      q: "Zit er een VGA-kabel bij?",
      a: "Nee. De adapter heeft een VGA-aansluiting (female). Je hebt een losse VGA-kabel nodig tussen de adapter en je scherm of beamer.",
    },
    {
      q: "Werkt de adapter ook van VGA naar DisplayPort?",
      a: "Nee. De adapter werkt alleen van een DisplayPort-bron naar een VGA-scherm. De omgekeerde richting wordt niet ondersteund.",
    },
    {
      q: "Welke resolutie haal ik met deze adapter?",
      a: "Tot Full HD 1080p bij 60Hz. Daarvoor moeten je apparaat, je scherm en je VGA-kabel dat ook ondersteunen.",
    },
  ],
}

const MINI_DP_HDMI_ADAPTERKABEL_30: ProductText = {
  meta: "Mini DisplayPort naar HDMI-adapterkabel, beeld tot 4K 30Hz. Sluit je laptop of pc aan op een monitor, tv of beamer met je eigen HDMI-kabel.",
  specs: [
    { label: "Type", value: "Adapterkabel" },
    { label: "Aansluiting", value: "Mini DisplayPort naar HDMI" },
    { label: "Stekkers", value: "Mini DisplayPort male naar HDMI female" },
    { label: "Beeld tot", value: "4K 30Hz" },
    { label: "Richting", value: "Alleen van Mini DisplayPort naar HDMI" },
    { label: "Geluid", value: "Ja, als je apparaat audio via Mini DisplayPort ondersteunt" },
    { label: "HDMI-kabel", value: "Los nodig" },
    { label: "Installatie", value: "Plug & play, geen driver of software" },
  ],
  suitableFor: [
    "Laptop of pc met Mini DisplayPort-uitgang",
    "Monitor, tv of beamer met HDMI-ingang",
    "Je eigen HDMI-kabel",
    "Een extra scherm voor werk, studie of presentaties",
  ],
  notFor: [
    "USB-C-aansluitingen",
    "Een gewone DisplayPort-uitgang",
    "Een HDMI-bron op een Mini DisplayPort-scherm",
  ],
  faq: [
    {
      q: "Hoe weet ik of mijn laptop Mini DisplayPort heeft?",
      a: "Mini DisplayPort is de kleine variant van DisplayPort en iets anders dan USB-C. Controleer de aansluiting op je laptop of pc voordat je bestelt: deze adapterkabel past alleen in een Mini DisplayPort-uitgang.",
    },
    HDMI_KABEL_NODIG_VRAAG("adapterkabel"),
    {
      q: "Geeft de adapterkabel ook geluid door?",
      a: "Ja, de adapterkabel is geschikt voor beeld en geluid, wanneer je apparaat audio via Mini DisplayPort ondersteunt.",
    },
    {
      q: "Werkt de adapterkabel ook van HDMI naar Mini DisplayPort?",
      a: "Nee. De adapterkabel werkt in één richting: van een Mini DisplayPort-bron naar een HDMI-scherm. Andersom werkt het niet.",
    },
  ],
}

// ---------- per product ----------

const CAT8_PLAT = "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-platte-utp-kabel-zwart"

const TEXTS: Record<string, ProductText> = {
  [`${CAT8_PLAT}-0-5-meter`]: cat8Plat("0,5"),
  [`${CAT8_PLAT}-1-meter`]: cat8Plat("1"),
  [`${CAT8_PLAT}-2-meter`]: cat8Plat("2"),
  [`${CAT8_PLAT}-3-meter`]: cat8Plat("3"),
  "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-ronde-utp-kabel-zwart-1-meter": cat8Rond("1"),
  "internetkabel-cat6-ethernet-netwerk-tot-1000mbps-rj45-platte-utp-kabel-zwart-2-meter": cat6Plat("2"),
  "internet-kabel-koppelstuk-1-naar-2-rj45-naar-rj45-verlengstuk-2-stuks": KOPPELSTUK_1_NAAR_2,
  "displayport-naar-hdmi-kabel-4k-30hz-3-meter-dp-male-naar-hdmi-male": dpHdmiKabel("4K 30Hz", "3"),
  "displayport-naar-hdmi-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male": dpHdmiKabel("4K 60Hz", "1,8"),
  "displayport-naar-hdmi-kabel-4k-60hz-3-meter-dp-male-naar-hdmi-male": dpHdmiKabel("4K 60Hz", "3"),
  "displayport-naar-hdmi-adapter-4k-60hz-dp-male-naar-hdmi-female-compact": DP_HDMI_ADAPTER_COMPACT_60,
  "displayport-naar-hdmi-adapter-kabel-4k-30hz-dp-male-naar-hdmi-female": DP_HDMI_ADAPTERKABEL_30,
  "displayport-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female": DP_VGA_ADAPTERKABEL,
  "mini-displayport-naar-hdmi-adapter-kabel-4k-30hz-mini-dp-male-naar-hdmi-female":
    MINI_DP_HDMI_ADAPTERKABEL_30,
}

/** Tekst voor een product, of null als er (nog) geen is. */
export function productText(handle: string | undefined | null): ProductText | null {
  if (!handle) return null
  return TEXTS[handle] ?? null
}

export const PRODUCT_TEXT_HANDLES = Object.keys(TEXTS)
