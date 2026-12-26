// Koopgidsen 4 t/m 16 (plan: docs/seo/zichtbaarheid-plan.md, sectie 5).
// Zelfde regels als guides.ts: eigen tekst, specificaties alleen uit onze
// productdata in Medusa (nagelezen tegen de data op 22-12-2026), geen prijzen of voorraad.
// Gepubliceerd op 22-12-2026 (akkoord R), behalve gids 7 (laptop aansluiten).
import { CAT6_10G_ONZE_KABELS, CAT6_10G_STANDAARD, LENGTES } from "./category-texts"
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
    categories: ["displayport-naar-hdmi", "displayport", "audio-video"],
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

  // Herschreven 24-12-2026: alleen kabels en adapters die te bestellen zijn (DisplayPort en
  // Mini DisplayPort naar HDMI, DisplayPort naar VGA). Bron: product-texts.ts en de productdata.
  "laptop-aansluiten-op-tv-of-monitor": {
    concept: false,
    categories: ["displayport", "mini-displayport", "audio-video"],
    keyword: "laptop met displayport aansluiten op tv",
    title: "Laptop of pc met DisplayPort aansluiten op een tv of monitor",
    description:
      "Heeft je laptop of pc een DisplayPort- of Mini DisplayPort-uitgang? Zo kies je de kabel of adapter naar een tv, monitor of beamer met HDMI of VGA.",
    blocks: [
      {
        type: "p",
        text: "Een tweede scherm, een presentatie via de beamer of een film op de tv: met één kabel of adapter sluit je je laptop of pc aan. Deze gids is voor laptops en pc's met een DisplayPort- of Mini DisplayPort-uitgang. Heeft die van jou alleen een HDMI- of USB-C-uitgang, dan heb je een andere kabel nodig.",
      },
      { type: "h", text: "Stap 1: welke uitgang heeft je laptop of pc?" },
      {
        type: "ul",
        items: [
          "DisplayPort: zit op veel pc's en grafische kaarten, op docking stations en op een deel van de laptops.",
          "Mini DisplayPort: de kleine variant van DisplayPort. Een gewone DisplayPort-stekker past er niet in.",
        ],
      },
      {
        type: "p",
        text: "Let op: Mini DisplayPort is iets anders dan USB-C. Kijk goed naar de aansluiting voordat je bestelt. De kabels en adapters in deze gids passen niet in een USB-C-poort.",
      },
      { type: "h", text: "Stap 2: welke ingang heeft je scherm?" },
      {
        type: "ul",
        items: [
          "HDMI: de aansluiting op tv's en op veel monitoren en beamers.",
          "VGA: zit op oudere monitoren en beamers.",
        ],
      },
      { type: "h", text: "Stap 3: kies de kabel of adapter" },
      {
        type: "ul",
        items: [
          "DisplayPort naar HDMI, zonder losse onderdelen: een kabel met aan de ene kant DisplayPort en aan de andere kant HDMI. Voor 4K 60Hz kies je 1,8 of 3 meter, voor 4K 30Hz is er een kabel van 3 meter.",
          "DisplayPort naar HDMI met je eigen HDMI-kabel: een compacte adapter voor 4K 60Hz, of een adapterkabel voor 4K 30Hz.",
          "DisplayPort naar VGA: een adapterkabel voor Full HD bij 60Hz. Je hebt er een losse VGA-kabel bij nodig.",
          "Mini DisplayPort naar HDMI: een adapterkabel voor 4K 30Hz. Je gebruikt er je eigen HDMI-kabel bij.",
        ],
      },
      { type: "h", text: "Kabel of adapter: wat is handiger?" },
      {
        type: "p",
        text: "Met een kabel ben je in één keer klaar: DisplayPort in je laptop of pc, HDMI in het scherm. Een adapter is handig als je al een HDMI-kabel hebt liggen, of als er een vaste HDMI-kabel uit de beamer of het bureau komt. De adapterkabel heeft een kort, flexibel stukje kabel. Daardoor staat er minder druk op de poort van je laptop dan bij een vast blokje.",
      },
      { type: "h", text: "4K 30Hz of 4K 60Hz?" },
      {
        type: "p",
        text: "Bij 60Hz krijgt je scherm twee keer zoveel beelden per seconde als bij 30Hz. Muis, sport en games bewegen dan vloeiender. Je haalt 4K 60Hz alleen als je laptop of pc, je scherm en de instellingen dat ook ondersteunen. Gebruik je een adapter, dan geldt dat ook voor je HDMI-kabel.",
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
        text: "Via HDMI kan het geluid mee naar het scherm, als beide apparaten dat ondersteunen. VGA geeft alleen beeld door. Het geluid komt dan uit je laptop, je pc of aparte speakers.",
      },
      { type: "h", text: "Let op de richting" },
      {
        type: "p",
        text: "Al deze kabels en adapters werken in één richting: van je laptop of pc naar het scherm. Een spelcomputer of laptop met HDMI-uitgang sluit je er niet mee aan op een monitor met alleen DisplayPort.",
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
    categories: ["mini-displayport", "audio-video"],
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
    categories: ["displayport", "audio-video"],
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

  // Gids 11 en 12: gepubliceerd op 25-12-2026 (opdracht R), nagelezen tegen de productdata.
  // Algemene grenswaarden komen uit de ethernet-standaard (openbare bronnen in #159).
  "displayport-naar-hdmi-geen-beeld": {
    concept: false,
    categories: ["displayport-naar-hdmi"],
    keyword: "displayport naar hdmi geen beeld",
    title: "DisplayPort naar HDMI: geen beeld?",
    description:
      "Zwart scherm of 'geen signaal' met een DisplayPort naar HDMI-kabel of adapter? Loop deze zeven punten na, van snel te checken tot instellingen.",
    blocks: [
      {
        type: "p",
        text: "Je hebt je pc of laptop met DisplayPort aangesloten op een HDMI-scherm, maar het blijft zwart of je leest 'geen signaal'. Vaak zit het in iets kleins. Loop de punten hieronder in deze volgorde na en kijk na elke stap of er beeld is.",
      },
      { type: "h", text: "1. Staat het scherm op de juiste ingang?" },
      {
        type: "p",
        text: "Een tv of monitor heeft vaak meer HDMI-ingangen. Kies met de afstandsbediening of de menuknop precies de ingang waar de kabel in zit, bijvoorbeeld HDMI 2.",
      },
      { type: "h", text: "2. Klopt de richting?" },
      {
        type: "p",
        text: "Onze DisplayPort naar HDMI-kabels en -adapters werken in één richting: van een DisplayPort-bron naar een HDMI-scherm. Sluit je een HDMI-bron aan op een DisplayPort-scherm, dan krijg je geen beeld. Daarvoor heb je een HDMI naar DisplayPort-kabel of een actieve adapter nodig.",
      },
      { type: "h", text: "3. Gebruik je de goede uitgang van je pc?" },
      {
        type: "p",
        text: "Een pc met een losse videokaart heeft soms ook beeldaansluitingen op het moederbord. Die staan dan vaak uit. Sluit de kabel aan op de videokaart zelf: dat zijn meestal de aansluitingen die lager en dwars op de achterkant zitten.",
      },
      { type: "h", text: "4. Zitten beide stekkers goed vast?" },
      {
        type: "ul",
        items: [
          "Haal beide kanten los en steek ze opnieuw stevig in.",
          "Gebruik je een adapter? Controleer dan ook je eigen HDMI-kabel. Probeer een andere HDMI-kabel als je die hebt.",
          "Probeer een andere HDMI-ingang op het scherm.",
        ],
      },
      { type: "h", text: "5. Stuurt je computer wel beeld naar dit scherm?" },
      {
        type: "p",
        text: "Druk in Windows op de Windows-toets en P. Kies 'Dupliceren' om hetzelfde beeld op beide schermen te zien, of 'Uitbreiden' voor een extra scherm. Staat er 'Alleen pc-scherm', dan blijft het tweede scherm zwart.",
      },
      { type: "h", text: "6. Is de resolutie of het aantal hertz te hoog?" },
      {
        type: "p",
        text: "Valt het beeld weg of knippert het, zet dan de resolutie of de verversing lager in de beeldinstellingen, bijvoorbeeld van 60Hz naar 30Hz. Je pc, het scherm en de kabel moeten de instelling alle drie aankunnen. Een kabel voor 4K 30Hz haalt geen 4K 60Hz. Bij elk product staat het maximale beeld.",
      },
      { type: "h", text: "7. Zoek uit welk onderdeel het is" },
      {
        type: "ul",
        items: [
          "Start je computer opnieuw op met de kabel aangesloten.",
          "Sluit een ander scherm aan op dezelfde kabel.",
          "Sluit een andere computer aan op dezelfde kabel.",
          "Werk de software van je videokaart bij via de site van de maker.",
        ],
      },
      {
        type: "p",
        text: "Werkt de kabel op een andere computer wel, dan zit het in de eerste computer of de instellingen. Werkt hij nergens, dan is de kabel of adapter waarschijnlijk het probleem. Heb je hem bij ons gekocht, neem dan contact met ons op.",
      },
      { type: "h", text: "Past de stekker niet?" },
      {
        type: "p",
        text: "Dan heeft je laptop misschien geen gewone DisplayPort. Mini DisplayPort is kleiner en USB-C is een andere aansluiting. Voor Mini DisplayPort hebben we aparte kabels en adapters.",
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

  "maximale-lengte-netwerkkabel": {
    concept: false,
    categories: ["netwerkkabels"],
    keyword: "maximale lengte netwerkkabel",
    title: "Hoe lang mag een netwerkkabel zijn?",
    description:
      "Een netwerkverbinding mag volgens de standaard 100 meter lang zijn. Bij hoge snelheden is dat korter. Per categorie, met tips voor langere afstanden.",
    blocks: [
      {
        type: "p",
        text: "Een netwerkverbinding met een koperen kabel mag volgens de standaard maximaal 100 meter lang zijn. Dat geldt voor de hele route tussen twee apparaten, dus van router tot pc, met alle tussenstukken erbij. In een gewoon huis kom je daar bijna nooit aan.",
      },
      { type: "h", text: "Hoe sneller, hoe korter" },
      {
        type: "p",
        text: "Bij 1 Gbps mag je de volle 100 meter gebruiken. Wil je hogere snelheden, dan hangt de afstand af van de categorie. Dit zegt de standaard:",
      },
      {
        type: "ul",
        items: [
          "CAT6: 1 Gbps tot 100 meter. 10 Gbps tot ongeveer 55 meter, en korter als er veel kabels strak naast elkaar liggen.",
          "CAT7: 10 Gbps tot 100 meter.",
          "CAT8: 40 Gbps tot 30 meter. Daarboven werkt de verbinding op een lagere snelheid.",
        ],
      },
      { type: "p", text: CAT6_10G_ONZE_KABELS },
      { type: "h", text: "Wordt je internet trager door een langere kabel?" },
      {
        type: "p",
        text: "Niet merkbaar, zolang je onder de maximale lengte blijft. Een kabel van 20 meter geeft dezelfde snelheid als een kabel van 2 meter. Ga je over de grens, dan kan de verbinding terugvallen naar een lagere snelheid of wegvallen.",
      },
      { type: "h", text: "Welke lengte heb je nodig?" },
      {
        type: "ul",
        items: [
          "Meet de route die de kabel echt aflegt: langs de plint, om de hoek en omhoog naar het apparaat.",
          "Neem daarna de eerstvolgende lengte die langer is, zodat er geen spanning op de stekkers staat.",
          "Neem niet veel meer dan nodig. Een grote rol overtollige kabel ligt vooral in de weg.",
        ],
      },
      {
        type: "p",
        text: `Onze netwerkkabels zijn er in ${LENGTES}. Ze blijven dus allemaal ruim binnen de 100 meter.`,
      },
      { type: "h", text: "Twee kabels aan elkaar" },
      {
        type: "p",
        text: "Met een RJ45-koppelstuk maak je van twee kabels één langere. Tel de lengtes dan bij elkaar op: samen mogen ze niet langer zijn dan de maximale lengte hierboven. De verbinding werkt op de snelheid van de langzaamste kabel.",
      },
      { type: "h", text: "Verder dan 100 meter?" },
      {
        type: "p",
        text: "Zet dan een netwerkswitch halverwege. Die geeft het signaal opnieuw door, zodat je daarna weer maximaal 100 meter kunt. Een koppelstuk doet dat niet: dat verbindt alleen de kabels. Voor lange afstanden buiten of tussen gebouwen is glasvezel meestal de betere keuze. Onze netwerkkabels zijn bedoeld voor gebruik binnen.",
      },
      { type: "link", text: "Bekijk alle netwerkkabels", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "Bekijk de koppelstukken",
        href: "/categories/rj45-koppelstukken",
        variant: "secondary",
      },
    ],
  },

  // Gids 13 t/m 16: gepubliceerd op 25-12-2026 (opdracht R), getoetst aan de productdata.
  // Algemene uitleg over netwerken, geluid en instellingen komt niet uit de productdata.
  "netwerkkabel-splitsen": {
    concept: false,
    categories: ["rj45-koppelstukken"],
    keyword: "netwerkkabel splitsen",
    title: "Netwerkkabel splitsen: kan dat met een koppelstuk?",
    description:
      "Twee apparaten op één internetkabel? Een koppelstuk 1 naar 2 geeft geen twee verbindingen. Lees wat het wel doet en wanneer je een switch nodig hebt.",
    blocks: [
      {
        type: "p",
        text: "Je hebt één internetkabel in de kamer liggen, maar je wilt er een tv en een spelcomputer op aansluiten. Een splitter lijkt dan logisch. Toch werkt een netwerkkabel anders dan een stekkerdoos: je kunt één verbinding niet zomaar in tweeën delen.",
      },
      { type: "h", text: "Het korte antwoord" },
      {
        type: "p",
        text: "Met een koppelstuk 1 naar 2 kun je niet twee apparaten tegelijk laten internetten via één poort. Wil je dat wel, dan heb je een netwerkswitch nodig.",
      },
      { type: "h", text: "Waarom werkt splitsen niet?" },
      {
        type: "p",
        text: "Een netwerkpoort praat met één apparaat aan de andere kant van de kabel. Een koppelstuk verbindt alleen de draadjes en regelt geen verkeer. Sluit je twee apparaten tegelijk aan, dan zitten ze elkaar in de weg en krijg je geen betrouwbare verbinding.",
      },
      { type: "h", text: "Wat doet een koppelstuk 1 naar 2 dan wel?" },
      {
        type: "p",
        text: "Het is bedoeld om kabels netjes te laten zitten. Je hebt bijvoorbeeld een laptop en een spelcomputer op dezelfde plek, en je gebruikt ze nooit tegelijk aan de kabel. Je hoeft dan niet steeds achter het meubel te kruipen. Het koppelstuk heeft geen voeding of software nodig.",
      },
      { type: "h", text: "Welke oplossing past bij jou?" },
      {
        type: "ul",
        items: [
          "Je router staat dichtbij en heeft nog een vrije poort: leg een tweede netwerkkabel. Dat is de eenvoudigste oplossing.",
          "Je wilt twee of meer apparaten tegelijk online op één kabel: gebruik een netwerkswitch.",
          "Je kabel is te kort: gebruik een koppelstuk 1 naar 1 en een tweede kabel.",
          "Je wilt kabels netjes laten zitten en gebruikt één apparaat tegelijk: dan past een koppelstuk 1 naar 2.",
        ],
      },
      { type: "h", text: "Zo sluit je een switch aan" },
      {
        type: "ul",
        items: [
          "Steek de kabel die van je router komt in een poort van de switch.",
          "Sluit elk apparaat met een eigen netwerkkabel aan op een andere poort.",
          "Geef de switch stroom. Een eenvoudige switch voor thuis werkt meestal zonder instellingen.",
        ],
      },
      {
        type: "p",
        text: "De apparaten delen samen de snelheid van die ene kabel naar je router. Voor internetten, streamen en gamen thuis is dat meestal geen probleem. Een switch zit niet in ons assortiment; de netwerkkabels om hem aan te sluiten wel.",
      },
      { type: "h", text: "Let op bij het kopen" },
      {
        type: "p",
        text: "Koppelstukken worden vaak splitter genoemd. Dat woord zegt niet of je twee verbindingen krijgt. Lees daarom altijd de omschrijving. Bij ons staat het erbij: het koppelstuk 1 naar 2 is geen netwerkswitch. Je krijgt het per 2 stuks, in het zwart.",
      },
      { type: "link", text: "Bekijk de koppelstukken", href: "/categories/rj45-koppelstukken" },
      { type: "link", text: "Bekijk alle netwerkkabels", href: "/categories/netwerkkabels", variant: "secondary" },
    ],
  },

  "cat6-snelheid": {
    concept: false,
    categories: ["cat6"],
    keyword: "cat6 snelheid",
    title: "Hoe snel is een CAT6-kabel?",
    description:
      "Onze CAT6-kabels gaan tot 1000 Mbps. Wat betekent dat in de praktijk, waarom haal je soms minder en wanneer kies je een snellere kabel?",
    blocks: [
      {
        type: "p",
        text: "Onze CAT6-kabels ondersteunen snelheden tot 1000 Mbps. Dat is hetzelfde als 1 Gbps. Voor internet, streamen, gamen en thuiswerken is dat in de meeste huizen ruim genoeg.",
      },
      { type: "h", text: "Wat is 1000 Mbps in de praktijk?" },
      {
        type: "p",
        text: "Mbps staat voor megabit per seconde. Bestanden meet je in megabyte, en één byte is acht bits. 1000 Mbps is dus op papier 125 megabyte per seconde. In de praktijk ligt het iets lager, omdat een deel van de verbinding nodig is om het verkeer te regelen.",
      },
      { type: "h", text: "Kan CAT6 ook sneller?" },
      { type: "p", text: CAT6_10G_STANDAARD },
      { type: "p", text: CAT6_10G_ONZE_KABELS },
      { type: "h", text: "Waarom haal je soms minder?" },
      {
        type: "ul",
        items: [
          "Je internetabonnement is lager dan 1000 Mbps. De kabel maakt je abonnement niet sneller.",
          "Een poort op je modem, router, switch of apparaat kan minder aan. Sommige tv's hebben bijvoorbeeld een poort tot 100 Mbps.",
          "De server waar je van downloadt, is de rem.",
          "Er zit ergens een oudere of beschadigde kabel tussen.",
        ],
      },
      { type: "h", text: "Blijft je verbinding steken op 100 Mbps?" },
      {
        type: "p",
        text: "Dan werkt een van de schakels niet op volle snelheid. In een netwerkkabel zitten acht aders. Voor 1 Gbps zijn ze allemaal nodig, voor 100 Mbps maar de helft. Maakt één ader geen goed contact, dan valt de verbinding vaak terug. Klik beide stekkers opnieuw vast en probeer daarna een andere kabel en een andere poort.",
      },
      { type: "h", text: "Zo controleer je de snelheid" },
      {
        type: "p",
        text: "Open in Windows de instellingen, kies netwerk en internet en daarna ethernet. Daar staat de snelheid van de verbinding tussen je pc en je router. Dat is iets anders dan een snelheidstest op internet: die meet ook je abonnement en de rest van de route.",
      },
      { type: "h", text: "Wanneer kies je een snellere kabel?" },
      {
        type: "p",
        text: "Heb je een router, switch en pc met poorten die sneller zijn dan 1 Gbps, dan wordt CAT6 bij ons de beperking. Kies dan CAT8: die kabels gaan tot 40 Gbps, als al je apparatuur dat ondersteunt. Heb je die apparatuur niet, dan merk je van een snellere kabel niets.",
      },
      { type: "link", text: "CAT6-kabels bekijken", href: "/categories/cat6" },
      { type: "link", text: "CAT8-kabels bekijken", href: "/categories/cat8", variant: "secondary" },
    ],
  },

  "netwerkkabel-wegwerken": {
    concept: false,
    categories: ["platte-netwerkkabels"],
    keyword: "netwerkkabel wegwerken",
    title: "Netwerkkabel netjes wegwerken: zo doe je dat",
    description:
      "Een internetkabel door de kamer zonder dat het rommelig wordt. Zo kies je de route, de lengte en de kleur, en zo voorkom je schade aan de kabel.",
    blocks: [
      {
        type: "p",
        text: "Een vaste verbinding is fijn, een kabel dwars door de kamer niet. Met een goede route en een platte kabel zie je er weinig van. Dit is de volgorde die het beste werkt: eerst de route, dan de lengte en pas daarna de kabel.",
      },
      { type: "h", text: "Stap 1: kies de route" },
      {
        type: "ul",
        items: [
          "Volg de randen van de kamer: langs de plint, achter kasten en achter het tv-meubel.",
          "Loop liever een stuk om dan recht over een looppad.",
          "Houd de stekkers bereikbaar, zodat je later een apparaat kunt wisselen.",
        ],
      },
      { type: "h", text: "Stap 2: meet en kies de lengte" },
      {
        type: "p",
        text: `Meet de hele route, met de hoeken en het stuk omhoog naar je apparaat erbij. Neem daarna de eerstvolgende lengte die langer is. Onze platte kabels zijn er in ${LENGTES}. Een kabel die strak staat, trekt aan de stekkers.`,
      },
      { type: "h", text: "Stap 3: kies de kabel" },
      {
        type: "p",
        text: "Een platte kabel is dun en buigzaam en ligt dicht tegen de plint. Voor een witte plint is er CAT6 in het wit, tot 1000 Mbps. In het zwart zijn er CAT6, CAT7 en CAT8. Zwart valt minder op achter een donker meubel of een tv.",
      },
      { type: "h", text: "Stap 4: leg de kabel vast" },
      {
        type: "ul",
        items: [
          "In een kabelgoot: het netst en de kabel is meteen beschermd.",
          "Met kabelclips die passen bij een platte kabel. Druk ze niet zo strak dat de kabel vervormt.",
          "Sla nooit een spijker of nietje door de kabel zelf.",
          "Test de verbinding voordat je alles vastzet.",
        ],
      },
      { type: "h", text: "Wat moet je niet doen?" },
      {
        type: "ul",
        items: [
          "Scherpe knikken maken. Neem een hoek met een ruime bocht.",
          "De kabel klem zetten tussen een deur of onder een zwaar meubel.",
          "De kabel buiten leggen. Onze netwerkkabels zijn bedoeld voor gebruik binnen.",
        ],
      },
      { type: "h", text: "Kabel over of kabel te kort?" },
      {
        type: "p",
        text: "Heb je kabel over, leg die dan in een ruime lus achter een kast en maak er geen strak pakketje van. Kom je net tekort, dan verbind je met een RJ45-koppelstuk 1 naar 1 een tweede kabel. Leg het koppelstuk op een plek waar je erbij kunt.",
      },
      { type: "link", text: "Bekijk de platte netwerkkabels", href: "/categories/platte-netwerkkabels" },
      { type: "link", text: "Bekijk de koppelstukken", href: "/categories/rj45-koppelstukken", variant: "secondary" },
    ],
  },

  "displayport-naar-hdmi-geen-geluid": {
    concept: false,
    categories: ["displayport-naar-hdmi"],
    keyword: "displayport naar hdmi geen geluid",
    title: "DisplayPort naar HDMI: geen geluid?",
    description:
      "Wel beeld, maar geen geluid via DisplayPort naar HDMI? Meestal staat het geluid op de verkeerde uitgang. Loop deze zes punten na.",
    blocks: [
      {
        type: "p",
        text: "Je scherm doet het, maar je hoort niets. Het goede nieuws: als er beeld is, is de kabel goed aangesloten. Onze DisplayPort naar HDMI-kabels en -adapters geven ook geluid door, als beide apparaten dat ondersteunen. Meestal ligt het aan een instelling.",
      },
      { type: "h", text: "1. Kies het scherm als geluidsuitgang" },
      {
        type: "p",
        text: "Dit is vaak de oorzaak. Je computer stuurt het geluid dan nog naar de eigen speakers. Klik in Windows op het luidsprekertje rechtsonder en open de lijst met uitgangen. Kies daar de naam van je tv of monitor. Op een Mac vind je dit in de systeeminstellingen bij geluid.",
      },
      { type: "h", text: "2. Heeft je scherm wel speakers?" },
      {
        type: "p",
        text: "Een tv heeft bijna altijd speakers, een monitor vaak niet. Kijk in de handleiding. Heeft je monitor alleen een aansluiting voor een koptelefoon, sluit daar dan speakers of een koptelefoon op aan.",
      },
      { type: "h", text: "3. Staat het volume goed?" },
      {
        type: "ul",
        items: [
          "Zet het volume van de tv of monitor zelf hoger.",
          "Controleer of het geluid niet op stil staat, op het scherm en op de computer.",
          "Kijk ook in het programma zelf. Een videospeler of vergaderapp kan een eigen geluidsuitgang hebben.",
        ],
      },
      { type: "h", text: "4. Staat het scherm er niet tussen?" },
      {
        type: "p",
        text: "Haal de kabel los, wacht even en sluit hem opnieuw aan terwijl het scherm aan staat. Start daarna de computer opnieuw op. Zie je het scherm nog steeds niet bij de geluidsuitgangen, werk dan de software van je videokaart bij via de site van de maker.",
      },
      { type: "h", text: "5. Geeft je computer geluid door via DisplayPort?" },
      {
        type: "p",
        text: "De meeste computers doen dat, maar niet allemaal. Dit staat in de handleiding van je computer of videokaart. Kan het niet, gebruik dan de geluidsuitgang van je computer voor losse speakers.",
      },
      { type: "h", text: "6. Sluit de kabel uit" },
      {
        type: "p",
        text: "Test het scherm met een ander apparaat, of test de kabel op een ander scherm met speakers. Zo weet je welk onderdeel het is. Gebruik je een adapter, probeer dan ook een andere HDMI-kabel. Heb je de kabel of adapter bij ons gekocht en werkt hij nergens met geluid, neem dan contact met ons op.",
      },
      { type: "h", text: "Gebruik je DisplayPort naar VGA?" },
      {
        type: "p",
        text: "Dan is het normaal dat je niets hoort. VGA geeft alleen beeld door. Het geluid loopt dan via je computer of via losse speakers.",
      },
      { type: "link", text: "Bekijk DisplayPort naar HDMI", href: "/categories/displayport-naar-hdmi" },
      { type: "link", text: "Alle DisplayPort-kabels bekijken", href: "/categories/displayport", variant: "secondary" },
    ],
  },
  "netwerkbekabeling-in-huis": {
    concept: false,
    categories: ["netwerkkabels", "rj45-koppelstukken"],
    keyword: "netwerkbekabeling",
    title: "Netwerkbekabeling in huis: wat heb je nodig?",
    description:
      "Zo plan je netwerkkabels in huis: welke apparaten sluit je aan, waar loopt de kabel, welke categorie en lengte kies je en wanneer heb je een switch nodig?",
    blocks: [
      {
        type: "p",
        text: "Met een paar netwerkkabels geef je de apparaten die vaststaan een eigen, stabiele verbinding. Je hoeft daarvoor geen muren open te breken. Met een goed plan en kabels met vaste stekkers kom je in de meeste huizen al ver.",
      },
      { type: "h", text: "1. Maak een lijst van apparaten" },
      {
        type: "p",
        text: "Loop door je huis en schrijf op welke apparaten op een vaste plek staan en een netwerkpoort (RJ45) hebben. Denk aan:",
      },
      {
        type: "ul",
        items: [
          "Smart-tv, mediaspeler en spelcomputer.",
          "Vaste pc, docking station en netwerkprinter.",
          "Een extra wifi-punt (access point) op een andere verdieping.",
        ],
      },
      {
        type: "p",
        text: "Telefoons en tablets laat je op wifi: die hebben meestal geen netwerkpoort.",
      },
      { type: "h", text: "2. Tel de poorten op je router" },
      {
        type: "p",
        text: "Elk apparaat heeft een eigen poort nodig. Heb je meer apparaten dan vrije poorten, zet er dan een netwerkswitch bij. Dat is ook handig in de woonkamer: één kabel van de router naar de switch, en vanaf daar korte kabels naar de tv en de spelcomputer. Een switch zit niet in ons assortiment.",
      },
      { type: "h", text: "3. Kies de route" },
      {
        type: "ul",
        items: [
          "Langs de plint of achter meubels: daar valt een platte kabel het minst op.",
          "Naar een andere verdieping: vaak kan dat via de meterkast, een bestaande buis of een kabelgoot langs de trap.",
          "Vermijd scherpe knikken en plekken waar je over de kabel loopt.",
        ],
      },
      {
        type: "p",
        text: "Onze netwerkkabels hebben aan beide kanten een vaste RJ45-stekker en zijn bedoeld voor gebruik binnen. Meet dus ook of de stekker door de opening past waar de kabel doorheen moet.",
      },
      { type: "h", text: "4. Meet de lengte" },
      {
        type: "p",
        text: `Meet de weg die de kabel echt aflegt, ook omhoog en om de hoeken. Neem daarna de eerstvolgende lengte die langer is. Onze kabels zijn er in ${LENGTES}.`,
      },
      { type: "h", text: "5. Kies de categorie" },
      {
        type: "ul",
        items: [
          "CAT6: tot 1000 Mbps. Genoeg voor internet, streamen, gamen en thuiswerken in de meeste huizen.",
          "CAT8: tot 40 Gbps. Alleen zinvol als je router, switch en apparaten ook sneller zijn dan 1 Gbps, of als je alvast ruimte wilt voor later.",
        ],
      },
      {
        type: "p",
        text: "De verbinding werkt altijd op de snelheid van het langzaamste onderdeel. Een snelle kabel achter een langzame switch levert dus niets op.",
      },
      { type: "h", text: "6. Test voordat je alles vastzet" },
      {
        type: "p",
        text: "Leg de kabel eerst los neer, sluit beide kanten aan en controleer of het apparaat verbinding heeft. Werk hem daarna pas weg. Een label aan beide uiteinden helpt je later om de juiste kabel terug te vinden.",
      },
      { type: "link", text: "Bekijk alle netwerkkabels", href: "/categories/netwerkkabels" },
      { type: "link", text: "Bekijk de koppelstukken", href: "/categories/rj45-koppelstukken", variant: "secondary" },
    ],
  },
  "internetkabel-werkt-niet": {
    concept: false,
    categories: ["netwerkkabels", "cat6", "rj45-koppelstukken"],
    keyword: "internetkabel werkt niet",
    title: "Internetkabel werkt niet? Loop deze 7 punten na",
    description:
      "Geen internet via de kabel, of een trage verbinding? Met deze zeven punten vind je snel of het aan de kabel, de poort, je router of de instellingen ligt.",
    blocks: [
      {
        type: "p",
        text: "Je hebt een internetkabel aangesloten, maar je pc, tv of spelcomputer vindt geen verbinding. Loop de punten hieronder in deze volgorde na. De meeste oorzaken heb je binnen een paar minuten gevonden.",
      },
      { type: "h", text: "1. Zitten beide stekkers goed vast?" },
      {
        type: "p",
        text: "Een RJ45-stekker hoort hoorbaar vast te klikken. Haal beide kanten los en steek ze opnieuw in. Schiet de stekker er zo weer uit, dan is het lipje waarschijnlijk afgebroken.",
      },
      { type: "h", text: "2. Brandt er een lampje bij de poort?" },
      {
        type: "p",
        text: "Veel routers, switches en computers hebben een lampje bij de netwerkpoort. Brandt of knippert het, dan zien de twee apparaten elkaar. Blijft het uit, dan zit het probleem in de kabel, de poort of het apparaat aan de andere kant.",
      },
      { type: "h", text: "3. Zit de kabel in de goede poort?" },
      {
        type: "p",
        text: "Sluit je apparaat aan op een gewone netwerkpoort van je router, vaak aangeduid met LAN. De poort met WAN of internet is bedoeld voor de verbinding met je modem of provider.",
      },
      { type: "h", text: "4. Probeer een andere poort en een andere kabel" },
      {
        type: "p",
        text: "Zo weet je snel welk onderdeel het is. Werkt het met een andere kabel wel, dan is de eerste kabel het probleem. Werkt geen enkele kabel in die poort, dan ligt het aan de poort of het apparaat.",
      },
      { type: "h", text: "5. Staat het apparaat op bekabeld?" },
      {
        type: "ul",
        items: [
          "Tv of spelcomputer: kies in de netwerkinstellingen voor bekabeld of LAN in plaats van wifi.",
          "Windows: open de instellingen, kies netwerk en internet en daarna ethernet. Daar zie je of er verbinding is.",
          "Laptop zonder netwerkpoort: dan heb je een adapter nodig, bijvoorbeeld van USB naar ethernet.",
        ],
      },
      { type: "h", text: "6. Start je router en je apparaat opnieuw op" },
      {
        type: "p",
        text: "Haal de router een halve minuut van de stroom en wacht daarna tot alle lampjes weer normaal branden. Heeft ook wifi geen internet, dan ligt het niet aan je kabel. Kijk dan of je provider een storing meldt.",
      },
      { type: "h", text: "7. Gebruik je een koppelstuk of splitter?" },
      {
        type: "p",
        text: "Sluit het apparaat voor de test rechtstreeks aan, zonder tussenstuk. Een koppelstuk 1 naar 2 geeft geen twee verbindingen: gebruik je er twee apparaten tegelijk op, dan storen ze elkaar.",
      },
      { type: "h", text: "Wel verbinding, maar traag?" },
      {
        type: "p",
        text: "Blijft de verbinding steken op 100 Mbps, dan maakt vaak één van de acht aders in de kabel geen goed contact. Controleer de stekkers en probeer een andere kabel. Kijk ook of de poorten aan beide kanten sneller zijn dan 100 Mbps.",
      },
      {
        type: "p",
        text: "Is een kabel die je bij ons hebt gekocht het probleem? Neem dan contact met ons op.",
      },
      { type: "link", text: "Bekijk alle netwerkkabels", href: "/categories/netwerkkabels" },
      { type: "link", text: "CAT6-kabels bekijken", href: "/categories/cat6", variant: "secondary" },
    ],
  },
  "displayport-of-hdmi": {
    concept: false,
    categories: ["displayport", "displayport-naar-hdmi", "audio-video"],
    keyword: "displayport of hdmi",
    title: "DisplayPort of HDMI: welke aansluiting gebruik je?",
    description:
      "DisplayPort en HDMI geven allebei beeld en geluid door. Lees wat het verschil is, welke je kiest voor een monitor of tv en wat je doet als ze niet passen.",
    blocks: [
      {
        type: "p",
        text: "Op je pc of monitor zitten vaak twee aansluitingen die op elkaar lijken: DisplayPort en HDMI. Ze doen in de basis hetzelfde: digitaal beeld en geluid doorgeven. Welke je gebruikt, hangt vooral af van je scherm.",
      },
      { type: "h", text: "Hoe herken je ze?" },
      {
        type: "ul",
        items: [
          "HDMI: plat, aan de onderkant aan beide zijden schuin toelopend.",
          "DisplayPort: bijna rechthoekig, met één schuine hoek.",
          "Mini DisplayPort: een kleinere, bijna vierkante uitvoering van DisplayPort.",
        ],
      },
      {
        type: "p",
        text: "De stekkers passen niet in elkaars poort. Een USB-C-poort is weer iets anders, ook als er beeld uit kan komen.",
      },
      { type: "h", text: "Wanneer kies je HDMI?" },
      {
        type: "p",
        text: "Voor een tv is HDMI de logische keuze: vrijwel elke tv heeft het. Ook spelcomputers, mediaspelers en veel beamers gebruiken HDMI. Je kunt er via je tv ook functies mee gebruiken zoals het geluid terugsturen naar een soundbar, als beide apparaten dat ondersteunen.",
      },
      { type: "h", text: "Wanneer kies je DisplayPort?" },
      {
        type: "p",
        text: "Voor een pc met een monitor is DisplayPort vaak een goede keuze. Veel videokaarten hebben meer DisplayPort- dan HDMI-uitgangen. Bij sommige monitoren kun je via DisplayPort een tweede monitor doorkoppelen, als de monitor en de videokaart dat ondersteunen.",
      },
      { type: "h", text: "Is de ene beter dan de andere?" },
      {
        type: "p",
        text: "Niet in het algemeen. Het gaat om de versie van de poorten, je scherm en de kabel. Kijk welke resolutie en hoeveel hertz je scherm via elke ingang aankan: dat staat in de handleiding. Kunnen beide ingangen hetzelfde, dan zie je geen verschil.",
      },
      { type: "h", text: "Je pc heeft DisplayPort en je scherm HDMI" },
      {
        type: "p",
        text: "Dan gebruik je een DisplayPort naar HDMI-kabel, of een adapter met je eigen HDMI-kabel. Let op twee dingen:",
      },
      {
        type: "ul",
        items: [
          "De richting: deze kabels en adapters werken alleen van een DisplayPort-bron naar een HDMI-scherm.",
          "Het beeld: bij elk product staat het maximum, bijvoorbeeld 4K 30Hz of 4K 60Hz. Je pc en je scherm moeten dat ook aankunnen.",
        ],
      },
      { type: "h", text: "Je scherm heeft alleen VGA" },
      {
        type: "p",
        text: "Voor een oudere monitor of beamer is er een DisplayPort naar VGA-adapterkabel, voor Full HD bij 60Hz. VGA geeft alleen beeld door, geen geluid.",
      },
      { type: "link", text: "Bekijk DisplayPort naar HDMI", href: "/categories/displayport-naar-hdmi" },
      { type: "link", text: "Bekijk alles met DisplayPort", href: "/categories/displayport", variant: "secondary" },
    ],
  },
}
