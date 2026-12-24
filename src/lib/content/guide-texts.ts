// Koopgidsen 4 t/m 10 (plan: docs/seo/zichtbaarheid-plan.md, sectie 5).
// Zelfde regels als guides.ts: eigen tekst, specificaties alleen uit onze
// productdata in Medusa (nagelezen tegen de data op 22-12-2026), geen prijzen of voorraad.
// Gepubliceerd op 22-12-2026 (akkoord R), behalve gids 7 (laptop aansluiten).
import { CAT6_10G_ONZE_KABELS, LENGTES } from "./category-texts"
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

  // Herschreven 24-12-2026: alleen kabels en adapters die te bestellen zijn (DisplayPort en
  // Mini DisplayPort naar HDMI, DisplayPort naar VGA). Bron: product-texts.ts en de productdata.
  "laptop-aansluiten-op-tv-of-monitor": {
    concept: false,
    categories: ["displayport", "mini-displayport"],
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
}
