// Koopgidsen 4 t/m 10 (plan: docs/seo/zichtbaarheid-plan.md, sectie 5).
// Zelfde regels als guides.ts: eigen tekst, specificaties alleen uit onze
// productdata in Medusa (nagelezen tegen de data op 22-12-2026), geen prijzen of voorraad.
// Gepubliceerd op 22-12-2026 (akkoord R), behalve gids 7 (laptop aansluiten).
import { LENGTES } from "./category-texts"
import type { Guide } from "./guides"

export const EXTRA_GUIDES: Record<string, Guide> = {
  "platte-of-ronde-netwerkkabel": {
    concept: false,
    categories: ["platte-netwerkkabels", "cat8", "netwerkkabels"],
    keyword: "platte netwerkkabel",
    title: "Platte of ronde netwerkkabel: wat kies je?",
    description:
      "Plat of rond: voor de snelheid maakt het bij ons niet uit. Lees wanneer je een platte netwerkkabel kiest, wanneer een ronde, en hoe je hem netjes wegwerkt.",
    blocks: [
      {
        type: "p",
        text: "Een netwerkkabel is er in twee vormen: plat en rond. Voor de snelheid maakt dat bij onze kabels geen verschil. De keuze hangt af van de plek waar de kabel komt te liggen.",
      },
      { type: "h", text: "Wat is het verschil?" },
      {
        type: "ul",
        items: [
          "Plat: dun en buigzaam. De kabel ligt vlak tegen een plint of muur en volgt hoeken makkelijk.",
          "Rond: de klassieke uitvoering, voor een vaste plek bij je bureau, router, switch of andere netwerkapparatuur.",
        ],
      },
      {
        type: "p",
        text: "De stekker is bij beide gelijk: RJ45. Een platte en een ronde kabel passen dus op dezelfde modems, routers, switches, pc's, laptops, smart-tv's, spelcomputers en access points.",
      },
      { type: "h", text: "Is een platte kabel even snel als een ronde?" },
      {
        type: "p",
        text: "Bij ons wel. De categorie bepaalt de maximale snelheid, niet de vorm. Onze platte en onze ronde CAT8-kabel ondersteunen allebei tot 40 Gbps. Die snelheid haal je alleen als je modem, router, switch en het aangesloten apparaat die ook ondersteunen.",
      },
      { type: "h", text: "Wanneer kies je plat?" },
      {
        type: "ul",
        items: [
          "Je wilt de kabel wegwerken langs een plint of muur.",
          "De kabel loopt achter een bureau of meubel, of door een kabelgoot.",
          "Je wilt een witte kabel langs een witte plint of deurpost: de platte CAT6-kabel is er in wit en in zwart.",
          "Je wilt kiezen uit CAT6, CAT7 en CAT8: alle drie zijn er als platte kabel.",
        ],
      },
      { type: "h", text: "Wanneer kies je rond?" },
      {
        type: "ul",
        items: [
          "De kabel krijgt een vaste plek bij je bureau, router of switch.",
          "Je verbindt netwerkapparatuur die bij elkaar staat, zoals een router met een switch of een access point.",
          "Je wilt CAT8: de ronde kabel is er in CAT8, in het zwart.",
        ],
      },
      { type: "h", text: "Welke categorieën en kleuren zijn er?" },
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
        text: `Alle uitvoeringen zijn er in ${LENGTES}.`,
      },
      { type: "h", text: "Zo werk je de kabel netjes weg" },
      {
        type: "ul",
        items: [
          "Meet de route die de kabel echt aflegt, dus langs de plint en om de hoek, en neem de eerstvolgende lengte die langer is.",
          "Vermijd scherpe knikken en zorg dat de kabel nergens bekneld raakt.",
          "Leg de kabel niet langdurig onder een deur of onder zware meubels.",
          "Zorg dat er geen spanning op de stekkers staat.",
          "De kabels zijn bedoeld voor gebruik binnen.",
        ],
      },
      { type: "link", text: "Bekijk de platte netwerkkabels", href: "/categories/platte-netwerkkabels" },
      { type: "link", text: "CAT8-kabels bekijken", href: "/categories/cat8", variant: "secondary" },
    ],
  },

  "displayport-naar-hdmi-kabel-of-adapter": {
    concept: false,
    categories: ["displayport-naar-hdmi", "displayport"],
    keyword: "displayport naar hdmi",
    title: "DisplayPort naar HDMI: kabel of adapter?",
    description:
      "Pc of laptop met DisplayPort, scherm met HDMI: kies je een kabel, een compacte adapter of een adapterkabel? Het verschil, en waar je op let.",
    blocks: [
      {
        type: "p",
        text: "Je pc, laptop of videokaart heeft een DisplayPort-uitgang en je monitor, tv of beamer heeft HDMI. Je kunt dat op drie manieren verbinden: met een kabel, met een compacte adapter of met een adapterkabel. Alle drie zijn plug & play: software installeren is meestal niet nodig.",
      },
      { type: "h", text: "De drie mogelijkheden" },
      {
        type: "ul",
        items: [
          "Kabel: DisplayPort male naar HDMI male. Eén kabel van je pc naar je scherm.",
          "Compacte adapter: DisplayPort male naar HDMI female. Een klein tussenstuk waar je je eigen HDMI-kabel in steekt.",
          "Adapterkabel: dezelfde aansluitingen als de adapter, met een kort, flexibel stukje kabel ertussen.",
        ],
      },
      { type: "h", text: "Wanneer kies je een kabel?" },
      {
        type: "p",
        text: "Kies een kabel als je nog geen HDMI-kabel hebt, of als je het liefst één kabel zonder losse tussenstukken gebruikt. De DisplayPort-kant gaat in je pc of laptop, de HDMI-kant in het scherm. De kabels zijn er in 1, 1,8, 2 en 3 meter.",
      },
      { type: "h", text: "Wanneer kies je een adapter?" },
      {
        type: "p",
        text: "Kies een adapter als je al een HDMI-kabel hebt, bijvoorbeeld een kabel die al naar je tv of beamer loopt. Bij een adapter heb je altijd een losse HDMI-kabel nodig.",
      },
      {
        type: "ul",
        items: [
          "De compacte adapter is één klein blokje.",
          "De adapterkabel is flexibel. Daardoor staat er minder druk op de poort van je pc of laptop.",
        ],
      },
      { type: "h", text: "Let op de richting" },
      {
        type: "p",
        text: "Een DisplayPort naar HDMI-kabel of -adapter werkt in één richting: van een DisplayPort-bron naar een HDMI-scherm. Wil je het omgekeerde, een HDMI-bron op een DisplayPort-scherm, dan heb je een HDMI naar DisplayPort-kabel of een actieve adapter nodig. De actieve kabel en adapterkabel krijgen voeding via USB.",
      },
      { type: "h", text: "Resolutie en hertz" },
      {
        type: "p",
        text: "Bij elk product staat het maximale beeld. De kabels zijn er voor 4K 30Hz, 4K 60Hz, 4K 120Hz en 8K 60Hz. De compacte adapter is er voor 4K 30Hz en 4K 60Hz, de adapterkabel voor 4K 30Hz, 4K 60Hz en 8K 60Hz.",
      },
      {
        type: "p",
        text: "Je haalt de resolutie alleen als je bron, je scherm en de instellingen die ondersteunen. Bij een adapter moet ook je HDMI-kabel het aankunnen.",
      },
      { type: "h", text: "Beeld en geluid" },
      {
        type: "p",
        text: "Via HDMI gaan beeld en geluid samen naar je scherm, als beide apparaten dat ondersteunen.",
      },
      { type: "h", text: "Past het op jouw pc of laptop?" },
      {
        type: "p",
        text: "Deze kabels en adapters hebben een gewone DisplayPort-stekker. Die past niet in een USB-C- of Mini DisplayPort-aansluiting. Heeft je laptop Mini DisplayPort, de kleine variant, dan zijn daar aparte kabels en adapters voor.",
      },
      { type: "link", text: "Bekijk DisplayPort naar HDMI", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "Mini DisplayPort bekijken",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "4k-30hz-of-60hz-displayport-naar-hdmi": {
    concept: false,
    categories: ["displayport-naar-hdmi", "displayport"],
    keyword: "displayport naar hdmi 4k 60hz",
    title: "4K op 30Hz of 60Hz: welke DisplayPort naar HDMI-kabel?",
    description:
      "4K 30Hz en 4K 60Hz hebben dezelfde resolutie, maar een ander aantal beelden per seconde. Wat je ervan merkt en welke kabel of adapter je kiest.",
    blocks: [
      {
        type: "p",
        text: "Op een DisplayPort naar HDMI-kabel staat bijvoorbeeld 4K 30Hz of 4K 60Hz. De resolutie is gelijk: 4K. Het verschil zit in het aantal hertz.",
      },
      { type: "h", text: "Wat betekent hertz?" },
      {
        type: "p",
        text: "Hertz (Hz) is het aantal beelden per seconde dat je scherm laat zien. Bij 30Hz zijn dat er 30, bij 60Hz zijn het er 60. Hoe meer beelden per seconde, hoe vloeiender bewegend beeld eruitziet.",
      },
      { type: "h", text: "Wat merk je van het verschil?" },
      {
        type: "p",
        text: "Met 60Hz bewegen de muis, sport en games vloeiender dan met 30Hz. Bij stilstaand beeld, zoals een dia in een presentatie, zie je het verschil niet: het beeld is even scherp.",
      },
      { type: "h", text: "Wanneer kies je 60Hz?" },
      {
        type: "ul",
        items: [
          "Je werkt de hele dag op het scherm met muis en toetsenbord.",
          "Je kijkt sport of speelt games.",
          "Je scherm en je pc of laptop ondersteunen 4K 60Hz en je wilt dat ook gebruiken.",
        ],
      },
      { type: "h", text: "De hele keten telt" },
      {
        type: "p",
        text: "Je haalt 4K 60Hz alleen als je bron, de kabel of adapter, het scherm en de instellingen het allemaal ondersteunen. Gebruik je een adapter met een losse HDMI-kabel, dan moet ook die HDMI-kabel het aankunnen.",
      },
      {
        type: "p",
        text: "De zwakste schakel bepaalt het beeld. Een 4K 30Hz-kabel beperkt een 4K 60Hz-scherm tot 30 beelden per seconde. Een kabel voor een hogere resolutie werkt ook op een scherm met een lagere resolutie.",
      },
      { type: "h", text: "Welke uitvoeringen zijn er?" },
      {
        type: "ul",
        items: [
          "Kabel 4K 30Hz: 1,8 en 3 meter.",
          "Kabel 4K 60Hz: 1,8 en 3 meter.",
          "Kabel 4K 120Hz en 8K 60Hz: 1, 2 en 3 meter, met een sterke, flexibele nylon mantel.",
          "Compacte adapter: 4K 30Hz of 4K 60Hz.",
          "Adapterkabel: 4K 30Hz, 4K 60Hz of 8K 60Hz.",
        ],
      },
      { type: "h", text: "Twijfel je?" },
      {
        type: "p",
        text: "Kijk in de specificaties van je scherm en van je pc of laptop welk beeld ze ondersteunen. Weet je het niet zeker, dan is 4K 60Hz de ruimere keuze: die kabel werkt ook op een scherm dat minder aankan.",
      },
      { type: "h", text: "En de richting?" },
      {
        type: "p",
        text: "Alle uitvoeringen werken van een DisplayPort-bron naar een HDMI-scherm, niet andersom. Voor een HDMI-bron op een DisplayPort-scherm is er een actieve HDMI naar DisplayPort-kabel of -adapterkabel met USB-voeding, tot 4K 60Hz.",
      },
      { type: "link", text: "Bekijk DisplayPort naar HDMI", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "Alle DisplayPort-kabels",
        href: "/categories/displayport",
        variant: "secondary",
      },
    ],
  },

  "laptop-aansluiten-op-tv-of-monitor": {
    concept: true,
    categories: ["displayport", "mini-displayport"],
    keyword: "laptop aansluiten op tv",
    title: "Laptop of pc aansluiten op een tv of monitor",
    description:
      "In drie stappen je laptop of pc op een tv, monitor of beamer: kijk welke uitgang je hebt, welke ingang je scherm heeft en kies de kabel die past.",
    blocks: [
      {
        type: "p",
        text: "Een tweede scherm, een presentatie via de beamer of een film op de tv: je sluit je laptop of pc aan met één kabel of adapter. Welke je nodig hebt, hangt af van twee aansluitingen: de uitgang van je laptop of pc en de ingang van je scherm.",
      },
      { type: "h", text: "Stap 1: welke uitgang heeft je laptop of pc?" },
      {
        type: "ul",
        items: [
          "DisplayPort: zit op pc's, videokaarten, docking stations en een deel van de laptops.",
          "Mini DisplayPort: de kleine variant van DisplayPort. Een gewone DisplayPort-stekker past er niet in.",
        ],
      },
      {
        type: "p",
        text: "Mini DisplayPort is ook iets anders dan USB-C. Controleer de aansluiting goed voordat je bestelt. Heeft je laptop of pc alleen een HDMI- of USB-C-uitgang, dan heb je een andere kabel nodig dan in deze gids staat.",
      },
      { type: "h", text: "Stap 2: welke ingang heeft je scherm?" },
      {
        type: "ul",
        items: [
          "HDMI: de aansluiting op tv's en op veel monitoren en beamers.",
          "DisplayPort: zit op veel monitoren.",
          "VGA: zit op oudere monitoren en beamers.",
        ],
      },
      { type: "h", text: "Stap 3: kies de kabel of adapter" },
      {
        type: "ul",
        items: [
          "Van DisplayPort naar HDMI: een DisplayPort naar HDMI-kabel, of een adapter voor je eigen HDMI-kabel.",
          "Van DisplayPort naar DisplayPort: een DisplayPort-kabel van 1, 2 of 3 meter.",
          "Van DisplayPort naar VGA: een adapterkabel voor Full HD bij 60Hz. Je hebt er een losse VGA-kabel bij nodig.",
          "Van Mini DisplayPort naar HDMI: een kabel van 1,8 of 3 meter, of een adapterkabel voor je eigen HDMI-kabel.",
          "Van Mini DisplayPort naar DisplayPort: een kabel van 1, 2 of 3 meter.",
        ],
      },
      { type: "h", text: "Zo sluit je het aan" },
      {
        type: "ul",
        items: [
          "Steek de kabel of adapter in de uitgang van je laptop of pc.",
          "Sluit de andere kant aan op je scherm. Bij een adapter doe je dat met je eigen HDMI- of VGA-kabel.",
          "Kies op het scherm de ingang waar je de kabel in hebt gestoken.",
        ],
      },
      {
        type: "p",
        text: "De kabels en adapters zijn plug & play: software of drivers installeren is meestal niet nodig.",
      },
      { type: "h", text: "Krijg je ook geluid?" },
      {
        type: "p",
        text: "Via HDMI gaan beeld en geluid samen naar het scherm, als beide apparaten dat ondersteunen. VGA geeft alleen beeld door. Het geluid komt dan uit je laptop, je pc of aparte speakers.",
      },
      { type: "h", text: "Let op de richting en de resolutie" },
      {
        type: "p",
        text: "De kabels en adapters naar HDMI en VGA werken in één richting: van je laptop of pc naar het scherm. Bij elk product staat de maximale resolutie en het aantal hertz, bijvoorbeeld 4K 30Hz of 4K 60Hz. Je haalt dat alleen als je laptop of pc en je scherm het ook ondersteunen.",
      },
      { type: "link", text: "Bekijk de DisplayPort-kabels", href: "/categories/displayport" },
      {
        type: "link",
        text: "Mini DisplayPort bekijken",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "mini-displayport-naar-hdmi-waar-op-letten": {
    concept: false,
    categories: ["mini-displayport"],
    keyword: "mini displayport naar hdmi",
    title: "Mini DisplayPort naar HDMI: waar moet je op letten?",
    description:
      "Mini DisplayPort naar HDMI: controleer eerst je aansluiting, kies tussen een kabel en een adapterkabel en let op 4K 30Hz of 4K 60Hz.",
    blocks: [
      {
        type: "p",
        text: "Met een Mini DisplayPort naar HDMI-kabel of -adapterkabel sluit je een laptop, pc of Mac met Mini DisplayPort aan op een monitor, tv of beamer met HDMI. Vijf dingen om op te letten voordat je bestelt.",
      },
      { type: "h", text: "1. Heb je echt Mini DisplayPort?" },
      {
        type: "p",
        text: "Mini DisplayPort is de kleine variant van DisplayPort. De stekker past niet in een gewone DisplayPort-poort, en andersom ook niet. Het is ook geen USB-C. Controleer dus welke uitgang je laptop of pc heeft.",
      },
      { type: "h", text: "2. Kabel of adapterkabel?" },
      {
        type: "ul",
        items: [
          "Kabel: je gaat in één keer van je laptop naar het scherm. De kabels zijn er in 1,8 en 3 meter.",
          "Adapterkabel: met een HDMI-aansluiting (Mini DisplayPort male naar HDMI female). Je steekt er een losse HDMI-kabel in. Handig als je al een HDMI-kabel hebt.",
        ],
      },
      { type: "h", text: "3. 4K 30Hz of 4K 60Hz?" },
      {
        type: "p",
        text: "De resolutie is bij beide 4K. Het verschil is het aantal beelden per seconde: 30 of 60. Met 60Hz bewegen muis, sport en games vloeiender. De adapterkabel voor 4K 60Hz heeft een sterke, flexibele nylon mantel.",
      },
      {
        type: "p",
        text: "Je haalt 4K 30Hz of 4K 60Hz alleen als je apparaat, je scherm en je HDMI-kabel het ondersteunen.",
      },
      { type: "h", text: "4. Het werkt in één richting" },
      {
        type: "p",
        text: "Het signaal gaat van Mini DisplayPort naar HDMI, niet andersom. Je kunt er dus geen HDMI-bron mee aansluiten op een scherm met Mini DisplayPort.",
      },
      { type: "h", text: "5. Beeld en geluid" },
      {
        type: "p",
        text: "De kabels en adapters zijn geschikt voor beeld en geluid, wanneer je apparaat audio via Mini DisplayPort ondersteunt.",
      },
      { type: "h", text: "Zo sluit je het aan" },
      {
        type: "ul",
        items: [
          "Steek de Mini DisplayPort-stekker in je laptop of pc.",
          "Sluit de HDMI-kant aan op je scherm. Bij de adapterkabel doe je dat met een losse HDMI-kabel.",
          "Kies op het scherm de juiste HDMI-ingang.",
        ],
      },
      {
        type: "p",
        text: "Je hebt geen driver of software nodig.",
      },
      { type: "h", text: "Scherm met DisplayPort?" },
      {
        type: "p",
        text: "Heeft je monitor een DisplayPort-ingang, dan is er een Mini DisplayPort naar DisplayPort-kabel van 1, 2 of 3 meter.",
      },
      { type: "link", text: "Bekijk Mini DisplayPort", href: "/categories/mini-displayport" },
      {
        type: "link",
        text: "Alle DisplayPort-kabels",
        href: "/categories/displayport",
        variant: "secondary",
      },
    ],
  },

  "displayport-naar-vga-oude-monitor-of-beamer": {
    concept: false,
    categories: ["displayport"],
    keyword: "displayport naar vga",
    title: "Oude monitor of beamer aansluiten: DisplayPort naar VGA",
    description:
      "Een oudere monitor of beamer met VGA aansluiten op een pc of laptop met DisplayPort. Wat je nodig hebt, hoe je het aansluit en wat VGA niet doet.",
    blocks: [
      {
        type: "p",
        text: "Je hebt een oudere monitor of een beamer met alleen een VGA-aansluiting, en een pc, laptop of videokaart met DisplayPort. Met een DisplayPort naar VGA-adapterkabel blijf je dat scherm gebruiken, zonder een nieuw scherm te kopen.",
      },
      { type: "h", text: "Wat heb je nodig?" },
      {
        type: "ul",
        items: [
          "Een DisplayPort naar VGA-adapterkabel: DisplayPort male naar VGA female, circa 0,15 meter lang.",
          "Een losse VGA-kabel tussen de adapter en het scherm. Die wordt niet meegeleverd.",
        ],
      },
      {
        type: "p",
        text: "De adapterkabel is compact en zwart, en is er ook met een sterke, flexibele nylon mantel. Aan de ene kant zit de DisplayPort-stekker voor je pc of laptop, aan de andere kant de VGA-aansluiting waar je de VGA-kabel van je scherm in steekt. De afstand naar het scherm overbrug je dus met je eigen VGA-kabel.",
      },
      { type: "h", text: "Zo sluit je het aan" },
      {
        type: "ul",
        items: [
          "Steek de DisplayPort-stekker in je pc, laptop of videokaart.",
          "Sluit de VGA-kabel van je monitor of beamer aan op de adapter.",
          "Kies op het scherm de VGA-ingang.",
        ],
      },
      {
        type: "p",
        text: "De adapter is plug & play: je hebt geen software of driver nodig.",
      },
      { type: "h", text: "Welke beeldkwaliteit krijg je?" },
      {
        type: "p",
        text: "De adapter ondersteunt Full HD 1080p bij 60Hz. Je haalt dat als je apparaat, je scherm en je VGA-kabel het ook ondersteunen.",
      },
      { type: "h", text: "En het geluid?" },
      {
        type: "p",
        text: "VGA geeft alleen beeld door, geen geluid. Het geluid loopt via je computer, je laptop of aparte speakers. Houd daar rekening mee bij een presentatie met video.",
      },
      { type: "h", text: "Let op de richting" },
      {
        type: "p",
        text: "De adapter werkt alleen van DisplayPort naar VGA. Een VGA-bron aansluiten op een DisplayPort-scherm kan er niet mee. Het is ook geen HDMI-, USB-C- of Mini DisplayPort-adapter.",
      },
      { type: "h", text: "Wanneer is dit handig?" },
      {
        type: "ul",
        items: [
          "Een oude VGA-monitor als extra scherm op je werkplek.",
          "Een presentatie via een VGA-beamer.",
          "Een scherm dat je nog hebt staan, opnieuw gebruiken met een moderne pc of videokaart.",
        ],
      },
      { type: "h", text: "Heeft je scherm ook HDMI?" },
      {
        type: "p",
        text: "Dan is DisplayPort naar HDMI de betere keuze: via HDMI gaan beeld en geluid samen naar het scherm, als beide apparaten dat ondersteunen. De DisplayPort naar HDMI-kabels en -adapters zijn er vanaf 4K 30Hz.",
      },
      { type: "link", text: "Bekijk de DisplayPort-kabels", href: "/categories/displayport" },
      {
        type: "link",
        text: "DisplayPort naar HDMI bekijken",
        href: "/categories/displayport-naar-hdmi",
        variant: "secondary",
      },
    ],
  },

  "wifi-of-kabel": {
    concept: false,
    categories: ["netwerkkabels", "platte-netwerkkabels"],
    keyword: "internetkabel of wifi",
    title: "Wifi of kabel voor gamen, streamen en thuiswerken?",
    description:
      "Wifi is makkelijk, een netwerkkabel is vast en stabiel. Lees voor welke apparaten een kabel de moeite waard is en welke kabel je dan kiest.",
    blocks: [
      {
        type: "p",
        text: "Wifi is makkelijk: geen kabels en je kunt overal zitten. Een netwerkkabel geeft één apparaat een vaste, stabiele verbinding. Voor welke apparaten is een kabel de moeite waard?",
      },
      { type: "h", text: "Wat is het verschil?" },
      {
        type: "ul",
        items: [
          "Wifi: draadloos. Handig voor apparaten die je meeneemt, zoals je telefoon, tablet en laptop.",
          "Kabel: een rechtstreekse verbinding tussen je modem of router en één apparaat. Dat apparaat is dan niet meer afhankelijk van wifi.",
        ],
      },
      { type: "h", text: "Gamen" },
      {
        type: "p",
        text: "Een spelcomputer of game-pc staat meestal op een vaste plek. Heeft hij een netwerkpoort, dan sluit je hem met een kabel rechtstreeks aan op het modem of de router.",
      },
      { type: "h", text: "Streamen" },
      {
        type: "p",
        text: "Een smart-tv of mediaspeler staat ook vast, vaak in de buurt van het modem. Met een netwerkkabel sluit je hem rechtstreeks aan. Een platte kabel werk je weg langs de plint of achter het tv-meubel.",
      },
      { type: "h", text: "Thuiswerken" },
      {
        type: "p",
        text: "Werk je thuis aan een vast bureau, dan kun je je pc of laptop met een netwerkkabel aansluiten. Voorwaarde is dat het apparaat een RJ45-netwerkpoort heeft.",
      },
      { type: "h", text: "Wanneer is wifi prima?" },
      {
        type: "ul",
        items: [
          "Voor telefoons en tablets: die hebben meestal geen netwerkpoort.",
          "Voor apparaten die je door het huis verplaatst.",
          "Op plekken waar je geen kabel kunt of wilt leggen.",
        ],
      },
      {
        type: "p",
        text: "Je hoeft niet te kiezen. Je kunt ze naast elkaar gebruiken: een kabel voor de apparaten die vaststaan en wifi voor de rest.",
      },
      { type: "h", text: "Welke kabel kies je?" },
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
        text: `Meet de route die de kabel aflegt en neem de eerstvolgende lengte die langer is. De kabels zijn er in ${LENGTES}.`,
      },
      { type: "h", text: "Wordt je internet sneller met een kabel?" },
      {
        type: "p",
        text: "Een kabel maakt je internetabonnement niet sneller. De snelheid die je haalt, hangt af van je abonnement, je modem of router en het apparaat dat je aansluit. De kabel zorgt voor een vaste verbinding en is, met de juiste categorie, niet de zwakste schakel.",
      },
      { type: "link", text: "Bekijk alle netwerkkabels", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "Platte netwerkkabels bekijken",
        href: "/categories/platte-netwerkkabels",
        variant: "secondary",
      },
    ],
  },
}
