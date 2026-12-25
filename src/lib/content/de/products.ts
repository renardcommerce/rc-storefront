// CONCEPT: Duitse productteksten, nog niet nagelezen door een moedertaalspreker. Sleutel = handle in Medusa.
// Zelfde regels als product-texts.ts: elke waarde komt uit onze eigen productdata; geen prijzen,
// voorraad of levertijd. In Medusa zelf wijzigt er niets: titel en omschrijving staan hier.
import type { CategoryFaq } from "../categories"
import type { LocalProductText } from "../fr/products"
import type { ProductSpecRow } from "../product-texts"

const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`
const html = (intro: string, voordelen: string[], letOp: string[]) =>
  `<p>${intro}</p><p><strong>Vorteile</strong></p>${ul(voordelen)}<p><strong>Gut zu wissen</strong></p>${ul(letOp)}`

// ---------- netwerkkabels ----------

const NETWERK_GESCHIKT = [
  "Modem, Router und Switch",
  "PC und Laptop",
  "Smart-TV, Spielkonsole und Mediaplayer",
  "Access Point",
  "Zu Hause und im Büro, in Innenräumen",
]
const NETWERK_NIET = ["Geräte ohne RJ45-Netzwerkanschluss", "Verwendung im Freien"]

const RJ45_VRAAG: CategoryFaq = {
  q: "Passt dieses Kabel an mein Modem, meinen Fernseher oder meine Spielkonsole?",
  a: "Ja, wenn das Gerät einen RJ45-Netzwerkanschluss hat. Das Kabel funktioniert mit Modems, Routern, Switches, PCs, Laptops, Spielkonsolen, Smart-TVs und Access Points. Einfach an zwei Netzwerkanschlüsse anschließen, und es funktioniert.",
}
const BINNEN_VRAAG: CategoryFaq = {
  q: "Kann ich dieses Kabel im Freien oder unter einer Tür verlegen?",
  a: "Das Kabel ist für Innenräume vorgesehen. Vermeiden Sie scharfe Knicke und Quetschungen und lassen Sie es nicht über längere Zeit unter einer Tür oder schweren Möbeln liegen.",
}
const CAT8_SNELHEID_VRAAG: CategoryFaq = {
  q: "Erreiche ich mit diesem Kabel 40 Gbps?",
  a: "Nur wenn Modem, Router, Switch und das angeschlossene Gerät diese Geschwindigkeit ebenfalls unterstützen. Ihre Internetgeschwindigkeit hängt weiterhin von Ihrem Tarif und Anbieter ab. Das Kabel ist dann nicht der begrenzende Faktor.",
}

const LENGTE_TIP =
  "Messen Sie den Weg, den das Kabel tatsächlich nimmt, und achten Sie darauf, dass kein Zug auf den Steckern ist."
const LENGTE_GEBRUIK: Record<string, string> = {
  "0,5": "Für Geräte, die direkt neben- oder übereinander stehen, zum Beispiel Modem, Router und Switch an einem Platz.",
  "1": "Für Geräte, die nah beieinander stehen, zum Beispiel vom Router zum Switch oder zu einem PC auf demselben Schreibtisch.",
  "2": "Für einen PC, Laptop, Fernseher oder eine Spielkonsole in kurzer Entfernung zum Modem oder Router, zum Beispiel im selben Möbelstück.",
  "3": "Für ein Gerät im selben Raum wie das Modem oder der Router, wenn das Kabel ein Stück an der Fußleiste oder hinter einem Möbelstück entlangläuft.",
}

type Netwerk = {
  cat: "CAT6" | "CAT8"
  snelheid: string
  vorm: "Flach" | "Rund"
  lengte: "0,5" | "1" | "2" | "3"
}

const netwerkMeta = (n: Netwerk): string => {
  const begin = `${n.vorm}es schwarzes ${n.cat}-Netzwerkkabel, ${n.lengte} Meter, bis ${n.snelheid}`
  if (n.cat === "CAT6") return `${begin}. Für Internet, Streaming, Gaming und Arbeit. Leicht an der Fußleiste zu verlegen.`
  return n.vorm === "Flach"
    ? `${begin}. Unauffällig an Fußleiste oder Schreibtisch. Für Modem, Router, PC, Fernseher und Konsole.`
    : `${begin}, mit RJ45-Steckern. Für einen festen Platz an Schreibtisch, Router, Switch oder Access Point.`
}

const netwerk = (n: Netwerk): LocalProductText => {
  const plat = n.vorm === "Flach"
  const specs: ProductSpecRow[] = [
    { label: "Typ", value: "Netzwerkkabel (Internetkabel)" },
    { label: "Kategorie", value: n.cat },
    { label: "Geschwindigkeit", value: `bis ${n.snelheid}` },
    { label: "Ausführung", value: n.vorm },
    { label: "Kabeltyp", value: "UTP" },
    { label: "Anschluss", value: "RJ45 auf RJ45" },
    { label: "Länge", value: `${n.lengte} m` },
    { label: "Farbe", value: "Schwarz" },
    { label: "Verwendung", value: "Innenräume" },
  ]
  const lengteVraag: CategoryFaq = {
    q: `Wofür eignet sich ein Netzwerkkabel mit ${n.lengte} Meter Länge?`,
    a: `${LENGTE_GEBRUIK[n.lengte]} ${LENGTE_TIP}`,
  }
  return {
    title: `${n.cat} Netzwerkkabel - Ethernet bis ${n.snelheid} - ${n.vorm}es RJ45-UTP-Kabel - Schwarz - ${n.lengte} Meter`,
    meta: netwerkMeta(n),
    description: html(
      `Mit diesem ${n.cat}-Netzwerkkabel von RC Choice verbinden Sie Ihre Geräte stabil per Kabel und sind weniger auf WLAN angewiesen. ${
        plat
          ? "Das flache schwarze Kabel lässt sich leicht an der Fußleiste, hinter dem Schreibtisch oder im Kabelkanal verlegen."
          : "Das runde schwarze Kabel eignet sich für einen festen Platz an Schreibtisch, Router oder Switch."
      }`,
      [
        `Unterstützt Geschwindigkeiten bis ${n.snelheid}, wenn Modem, Router, Switch und Gerät dafür geeignet sind.`,
        "Ein RJ45-Stecker an jedem Ende: einstecken und fertig, keine Installation nötig.",
        "Für Modem, Router, Switch, PC, Laptop, Smart-TV, Spielkonsole und Access Point.",
      ],
      [
        "Nur für Geräte mit RJ45-Netzwerkanschluss geeignet.",
        "Ihre Internetgeschwindigkeit hängt auch von Ihrem Tarif und Anbieter ab.",
        "Für Innenräume vorgesehen. Vermeiden Sie scharfe Knicke, Quetschungen und längere Belastung unter Möbeln oder einer Tür.",
        "Wählen Sie ein ausreichend langes Kabel, damit kein Zug auf den Steckern ist.",
      ]
    ),
    specs,
    suitableFor: [
      ...NETWERK_GESCHIKT,
      plat
        ? "Unauffälliges Verlegen an Fußleiste, Wand, Schreibtisch oder im Kabelkanal"
        : "Einen festen Platz an Schreibtisch, Router oder Switch",
    ],
    notFor: NETWERK_NIET,
    faq:
      n.cat === "CAT6"
        ? [
            {
              q: "Ist dieses CAT6-Kabel schnell genug für mein Internet?",
              a: "Das Kabel unterstützt Geschwindigkeiten bis 1000 Mbps. Es ist für Internet, Streaming, Gaming und Arbeit vorgesehen. Welche Geschwindigkeit Sie erreichen, hängt auch von Modem, Router, Switch, Gerät und Internettarif ab.",
            },
            lengteVraag,
            RJ45_VRAAG,
            BINNEN_VRAAG,
          ]
        : plat
          ? [lengteVraag, CAT8_SNELHEID_VRAAG, RJ45_VRAAG, BINNEN_VRAAG]
          : [
              {
                q: "Wann wählt man das runde statt des flachen CAT8-Kabels?",
                a: "Die Geschwindigkeit ist gleich: Beide unterstützen bis zu 40 Gbps. Rund ist die Ausführung für einen festen Platz an Schreibtisch, Router, Switch oder anderen Netzwerkgeräten. Flach ist dünner und lässt sich leichter an einer Fußleiste verlegen.",
              },
              CAT8_SNELHEID_VRAAG,
              lengteVraag,
              RJ45_VRAAG,
            ],
  }
}

const cat8 = (vorm: Netwerk["vorm"], lengte: Netwerk["lengte"]) => netwerk({ cat: "CAT8", snelheid: "40 Gbps", vorm, lengte })

// ---------- koppelstuk ----------

const KOPPELSTUK_1_NAAR_2: LocalProductText = {
  title: "RJ45-Kupplung für RJ45-Netzwerkkabel - 1 auf 2 - 2 Stück",
  meta: "Schwarze RJ45-Kupplung 1 auf 2, Set mit 2 Stück. Netzwerkkabel ordentlich einrasten lassen, ohne Strom oder Software. Achtung: kein Netzwerk-Switch.",
  description: html(
    "Mit dieser kompakten RJ45-Kupplung 1 auf 2 von RC Choice schließen Sie Ihre Netzwerkkabel an. Praktisch, um Ihre Kabel ordentlich an ihrem Platz zu halten. Wichtig: Diese Kupplung ist kein Netzwerk-Switch und macht aus einem Internetanschluss keine zwei gleichzeitigen Verbindungen.",
    [
      "RJ45-auf-RJ45-Verbindung für Standard-Netzwerkkabel.",
      "Kompakt und schwarz, leicht hinter Möbeln, Schreibtisch oder Router zu platzieren.",
      "Kein Strom und keine Software nötig: Stecker einrasten lassen und fertig.",
      "Lieferung als Set mit 2 Stück.",
    ],
    [
      "Dieses Produkt ist kein Switch, Router oder Verstärker.",
      "Um zwei Geräte gleichzeitig mit dem Internet zu verbinden, verwenden Sie einen Netzwerk-Switch.",
      "Die tatsächliche Geschwindigkeit hängt von Ihren Kabeln, Geräten und Ihrem Tarif ab.",
      "Prüfen Sie, ob die RJ45-Stecker fest eingerastet sind.",
    ]
  ),
  specs: [
    { label: "Typ", value: "RJ45-Kupplung" },
    { label: "Ausführung", value: "1 auf 2" },
    { label: "Anschluss", value: "RJ45 auf RJ45" },
    { label: "Anzahl", value: "2 Stück" },
    { label: "Farbe", value: "Schwarz" },
    { label: "Länge", value: "ca. 0,04 m" },
    { label: "Stromversorgung", value: "Nicht nötig" },
    { label: "Installation", value: "Plug & Play, keine Software" },
  ],
  suitableFor: [
    "Standard-RJ45-Netzwerkkabel",
    "Kabelmanagement im Homeoffice oder im Büro",
    "Modemschrank oder Router-Ecke",
    "Hinter Fernseher, Mediabox, Computer oder Spielkonsole",
  ],
  notFor: [
    "Zwei Geräte gleichzeitig über einen Anschluss mit dem Internet verbinden: Dafür brauchen Sie einen Netzwerk-Switch",
  ],
  faq: [
    {
      q: "Kann ich damit zwei Geräte gleichzeitig über einen Anschluss mit dem Internet verbinden?",
      a: "Nein. Diese Kupplung ist kein Netzwerk-Switch, Router oder Verstärker. Sie macht aus einem Internetanschluss keine zwei gleichzeitigen Internetverbindungen. Möchten Sie zwei Geräte gleichzeitig per Kabel anschließen, verwenden Sie einen Netzwerk-Switch.",
    },
    {
      q: "Wofür verwendet man eine Kupplung 1 auf 2 dann?",
      a: "Fürs Kabelmanagement: Sie ist eine kompakte RJ45-Verbindung, in der Ihre Netzwerkkabel einrasten. So bleiben sie ordentlich angeschlossen und Sie müssen sie nicht ständig herausziehen.",
    },
    {
      q: "Braucht die Kupplung Strom oder Software?",
      a: "Nein. Lassen Sie die RJ45-Stecker fest einrasten, und die Kupplung ist einsatzbereit, ohne Netzteil, Stromkabel oder Installationsprogramm.",
    },
    {
      q: "Wie viele Kupplungen sind in der Verpackung?",
      a: "Zwei. Die Kupplung wird als Set mit 2 Stück geliefert, in einer kompakten schwarzen Ausführung.",
    },
  ],
}

// ---------- DisplayPort ----------

/** Naamvallen: "dieser/diesen/diesem Adapter", "dieses/dieses/diesem Kabel". */
type Wat = { der: string; dieser: string; diesen: string; diesem: string }
const KABEL: Wat = { der: "Das Kabel", dieser: "dieses Kabel", diesen: "dieses Kabel", diesem: "diesem Kabel" }
const ADAPTER: Wat = { der: "Der Adapter", dieser: "dieser Adapter", diesen: "diesen Adapter", diesem: "diesem Adapter" }
const ADAPTERKABEL: Wat = {
  der: "Das Adapterkabel",
  dieser: "dieses Adapterkabel",
  diesen: "dieses Adapterkabel",
  diesem: "diesem Adapterkabel",
}

const richtingVraag = (wat: Wat): CategoryFaq => ({
  q: `Kann ich ${wat.diesen} auch von HDMI auf DisplayPort verwenden?`,
  a: "Nein. Das Signal läuft nur in eine Richtung: von einer DisplayPort-Quelle zu einem HDMI-Monitor. Um eine HDMI-Quelle an einen DisplayPort-Monitor anzuschließen, brauchen Sie ein HDMI-auf-DisplayPort-Kabel oder einen aktiven Adapter.",
})
const anderePoortVraag = (wat: Wat): CategoryFaq => ({
  q: `Passt ${wat.dieser} an einen Laptop mit USB-C oder Mini DisplayPort?`,
  a: "Nein. Der Stecker ist ein normaler DisplayPort-Stecker. Er passt nicht in einen USB-C- oder Mini-DisplayPort-Anschluss. Prüfen Sie vor der Bestellung, welchen Ausgang Ihr PC oder Laptop hat.",
})
const HZ_30_VRAAG: CategoryFaq = {
  q: "Was bedeutet 4K 30Hz?",
  a: "Ihr Monitor erhält ein 4K-Bild mit 30 Bildern pro Sekunde. Bei der Ausführung mit 4K 60Hz sind es 60, dadurch wirken Mausbewegungen, Sport und Spiele flüssiger. 4K 30Hz erreichen Sie nur, wenn Quelle und Monitor es unterstützen.",
}
const hz60Vraag = (wat: Wat, metKabel: boolean): CategoryFaq => ({
  q: `Erreiche ich mit ${wat.diesem} immer 4K 60Hz?`,
  a: `Nur wenn Quelle, Monitor${metKabel ? ", HDMI-Kabel" : ""} und Einstellungen 4K 60Hz unterstützen. Die maximale Auflösung und die Bildwiederholrate hängen also auch von Ihren Geräten ab.`,
})
const hdmiKabelVraag = (wat: Wat): CategoryFaq => ({
  q: `Brauche ich für ${wat.diesen} noch ein HDMI-Kabel?`,
  a: `Ja. ${wat.der} hat einen HDMI-Anschluss (Buchse). Dort stecken Sie ein separates HDMI-Kabel ein und schließen es an Ihren Monitor, Fernseher oder Beamer an.`,
})

const RICHTING_DP = "Funktioniert nur in eine Richtung: von DisplayPort auf HDMI, nicht umgekehrt."
const GEEN_USBC = "Nicht geeignet für USB-C- oder Mini-DisplayPort-Anschlüsse."

const dpHdmiKabel = (beeld: "4K 30Hz" | "4K 60Hz", lengte: "1,8" | "3"): LocalProductText => ({
  title: `DisplayPort-auf-HDMI-Kabel - ${beeld} - ${lengte} Meter - DP-Stecker auf HDMI-Stecker`,
  meta: `DisplayPort-auf-HDMI-Kabel, ${lengte} Meter, Bild bis ${beeld}. Direkt vom PC oder Laptop mit DisplayPort zu Fernseher, Monitor oder Beamer mit HDMI.`,
  description: html(
    "Mit diesem DisplayPort-auf-HDMI-Kabel von RC Choice verbinden Sie einen PC, einen Laptop oder eine Grafikkarte mit DisplayPort mit einem Fernseher, Monitor oder Beamer mit HDMI. Praktisch für einen zweiten Monitor, eine Präsentation, das Homeoffice, Filme oder Spiele.",
    [
      `Bild bis ${beeld}, wenn Quelle, Monitor und Einstellungen es unterstützen.`,
      "Ein Kabel, Stecker auf Stecker: kein Adapter und kein separates HDMI-Kabel nötig.",
      "Kann auch Ton übertragen, wenn beide Geräte dies unterstützen.",
      "Plug & Play.",
    ],
    [RICHTING_DP, GEEN_USBC, "Die maximale Auflösung und die Bildwiederholrate hängen auch von Ihren Geräten ab."]
  ),
  specs: [
    { label: "Typ", value: "Kabel" },
    { label: "Anschluss", value: "DisplayPort auf HDMI" },
    { label: "Stecker", value: "DisplayPort-Stecker auf HDMI-Stecker" },
    { label: "Bild bis", value: beeld },
    { label: "Länge", value: `${lengte} m` },
    { label: "Richtung", value: "Nur von DisplayPort auf HDMI" },
    { label: "Ton", value: "Über HDMI möglich, wenn beide Geräte dies unterstützen" },
    { label: "Installation", value: "Plug & Play" },
  ],
  suitableFor: [
    "PC, Laptop oder Grafikkarte mit DisplayPort-Ausgang",
    "Fernseher, Monitor oder Beamer mit HDMI-Eingang",
    "Einen zweiten Monitor im Homeoffice oder Büro",
    "Präsentationen, Filme, Serien und Spiele auf einem größeren Bildschirm",
  ],
  notFor: ["Eine HDMI-Quelle an einem DisplayPort-Monitor", "USB-C- oder Mini-DisplayPort-Anschlüsse"],
  faq: [
    {
      q: "Brauche ich noch einen Adapter oder ein separates HDMI-Kabel?",
      a: "Nein. Dies ist ein einzelnes Kabel mit einem DisplayPort-Stecker auf der einen und einem HDMI-Stecker auf der anderen Seite. Die DisplayPort-Seite kommt in Ihren PC oder Laptop, die HDMI-Seite in den Monitor.",
    },
    richtingVraag(KABEL),
    beeld === "4K 30Hz" ? HZ_30_VRAAG : hz60Vraag(KABEL, false),
    anderePoortVraag(KABEL),
  ],
})

const ADAPTER_GESCHIKT = [
  "PC, Laptop, Dockingstation oder Workstation mit DisplayPort-Ausgang",
  "Monitor, Fernseher oder Beamer mit HDMI-Eingang",
  "Ihr eigenes HDMI-Kabel",
  "Einen zweiten Monitor, das Homeoffice oder eine Präsentation",
]
const ADAPTER_NIET = ["Eine HDMI-Quelle an einem DisplayPort-Monitor", "USB-C- oder Mini-DisplayPort-Anschlüsse"]

const adapterSpecs = (type: string, beeld: string): ProductSpecRow[] => [
  { label: "Typ", value: type },
  { label: "Anschluss", value: "DisplayPort auf HDMI" },
  { label: "Stecker", value: "DisplayPort-Stecker auf HDMI-Buchse" },
  { label: "Bild bis", value: beeld },
  { label: "Richtung", value: "Nur von DisplayPort auf HDMI" },
  { label: "Ton", value: "Über HDMI, wenn beide Geräte dies unterstützen" },
  { label: "HDMI-Kabel", value: "Separat erforderlich" },
  { label: "Installation", value: "Plug & Play, kein Treiber und keine Software" },
]

const ADAPTER_COMPACT_60: LocalProductText = {
  title: "DisplayPort-auf-HDMI-Adapter - 4K 60Hz - DP-Stecker auf HDMI-Buchse - Kompakt",
  meta: "Kompakter DisplayPort-auf-HDMI-Adapter, Bild bis 4K 60Hz. Verbindet PC oder Laptop über Ihr eigenes HDMI-Kabel mit Monitor, Fernseher oder Beamer.",
  description: html(
    "Mit diesem kompakten Adapter von RC Choice verbinden Sie den DisplayPort-Ausgang Ihres PCs oder Laptops über Ihr eigenes HDMI-Kabel mit einem Monitor, Fernseher oder Beamer mit HDMI.",
    [
      "Bild bis 4K 60Hz, wenn Quelle, Monitor und HDMI-Kabel es unterstützen.",
      "Kompakte Bauform aus einem Stück.",
      "Bild und Ton über HDMI, wenn beide Geräte dies unterstützen.",
      "Plug & Play, kein Treiber und keine Software.",
    ],
    ["Sie brauchen ein separates HDMI-Kabel.", RICHTING_DP, GEEN_USBC]
  ),
  specs: adapterSpecs("Kompakter Adapter", "4K 60Hz"),
  suitableFor: ADAPTER_GESCHIKT,
  notFor: ADAPTER_NIET,
  faq: [
    hdmiKabelVraag(ADAPTER),
    richtingVraag(ADAPTER),
    hz60Vraag(ADAPTER, true),
    {
      q: "Überträgt der Adapter auch Ton?",
      a: "Ja, Bild und Ton laufen zusammen über HDMI, wenn sowohl Ihre Quelle als auch Ihr Monitor dies unterstützen.",
    },
  ],
}

const ADAPTERKABEL_30: LocalProductText = {
  title: "DisplayPort-auf-HDMI-Adapterkabel - 4K 30Hz - DP-Stecker auf HDMI-Buchse",
  meta: "DisplayPort-auf-HDMI-Adapterkabel, Bild bis 4K 30Hz. Kurz und flexibel, daher weniger Druck auf den Anschluss Ihres Geräts. Für Ihr eigenes HDMI-Kabel.",
  description: html(
    "Mit diesem Adapterkabel von RC Choice verbinden Sie den DisplayPort-Ausgang Ihres PCs oder Laptops über Ihr eigenes HDMI-Kabel mit einem Monitor, Fernseher oder Beamer mit HDMI. Das kurze, flexible Kabel verringert den Druck auf den Anschluss Ihres Geräts.",
    [
      "Bild bis 4K 30Hz, wenn Quelle, Monitor und HDMI-Kabel es unterstützen.",
      "Kurzes, flexibles Kabel zwischen DisplayPort-Stecker und HDMI-Buchse.",
      "Bild und Ton über HDMI, wenn beide Geräte dies unterstützen.",
      "Plug & Play, kein Treiber und keine Software.",
    ],
    ["Sie brauchen ein separates HDMI-Kabel.", RICHTING_DP, GEEN_USBC]
  ),
  specs: adapterSpecs("Adapterkabel", "4K 30Hz"),
  suitableFor: ADAPTER_GESCHIKT,
  notFor: ADAPTER_NIET,
  faq: [
    hdmiKabelVraag(ADAPTERKABEL),
    {
      q: "Was ist der Unterschied zum kompakten Adapter?",
      a: "Das Adapterkabel hat ein kurzes, flexibles Kabelstück zwischen dem DisplayPort-Stecker und der HDMI-Buchse. Dadurch lastet weniger Druck auf dem Anschluss Ihres PCs oder Laptops. Der kompakte Adapter ist ein einziges festes Stück.",
    },
    richtingVraag(ADAPTERKABEL),
    HZ_30_VRAAG,
  ],
}

const ADAPTERKABEL_VGA: LocalProductText = {
  title: "DisplayPort-auf-VGA-Adapterkabel - Full HD 60Hz - DP-Stecker auf VGA-Buchse",
  meta: "DisplayPort-auf-VGA-Adapterkabel, Full HD bei 60Hz. PC oder Laptop an einen älteren VGA-Monitor oder Beamer anschließen. VGA-Kabel separat erforderlich.",
  description: html(
    "Mit diesem Adapterkabel von RC Choice verbinden Sie einen PC oder Laptop mit DisplayPort mit einem VGA-Monitor oder VGA-Beamer. So können Sie einen älteren Monitor weiter verwenden.",
    [
      "Bild bis Full HD 1080p bei 60Hz, wenn Gerät, Monitor und VGA-Kabel es unterstützen.",
      "VGA-Buchse für Ihr eigenes VGA-Kabel.",
      "Plug & Play, keine Software.",
    ],
    [
      "VGA überträgt nur das Bild, keinen Ton.",
      "Funktioniert nur in eine Richtung: von DisplayPort auf VGA, nicht umgekehrt.",
      "Sie brauchen ein separates VGA-Kabel.",
    ]
  ),
  specs: [
    { label: "Typ", value: "Adapterkabel" },
    { label: "Anschluss", value: "DisplayPort auf VGA" },
    { label: "Stecker", value: "DisplayPort-Stecker auf VGA-Buchse" },
    { label: "Bild bis", value: "Full HD 1080p, 60Hz" },
    { label: "Länge", value: "ca. 0,15 m" },
    { label: "Farbe", value: "Schwarz" },
    { label: "Richtung", value: "Nur von DisplayPort auf VGA" },
    { label: "Ton", value: "Nein, VGA überträgt nur das Bild" },
    { label: "VGA-Kabel", value: "Separat erforderlich, nicht im Lieferumfang" },
    { label: "Installation", value: "Plug & Play, kein Treiber und keine Software" },
  ],
  suitableFor: [
    "Laptop, Desktop-PC oder Grafikkarte mit DisplayPort-Ausgang",
    "Monitor, Beamer oder Bildschirm mit VGA-Eingang",
    "Die Weiterverwendung eines älteren VGA-Monitors",
    "Präsentationen mit einem VGA-Beamer",
  ],
  notFor: ["Eine VGA-Quelle an einem DisplayPort-Monitor", "HDMI-, USB-C- oder Mini-DisplayPort-Anschlüsse"],
  faq: [
    {
      q: "Überträgt dieser Adapter auch Ton?",
      a: "Nein. VGA überträgt nur das Bild, keinen Ton. Der Ton läuft über Ihren Computer, Ihren Laptop oder separate Lautsprecher.",
    },
    {
      q: "Ist ein VGA-Kabel dabei?",
      a: "Nein. Der Adapter hat einen VGA-Anschluss (Buchse). Sie brauchen ein separates VGA-Kabel zwischen dem Adapter und Ihrem Monitor oder Beamer.",
    },
    {
      q: "Funktioniert der Adapter auch von VGA auf DisplayPort?",
      a: "Nein. Der Adapter funktioniert nur von einer DisplayPort-Quelle zu einem VGA-Monitor. Die umgekehrte Richtung wird nicht unterstützt.",
    },
    {
      q: "Welche Auflösung erreiche ich mit diesem Adapter?",
      a: "Bis Full HD 1080p bei 60Hz. Dafür müssen Ihr Gerät, Ihr Monitor und Ihr VGA-Kabel dies ebenfalls unterstützen.",
    },
  ],
}

const ADAPTERKABEL_MINI: LocalProductText = {
  title: "Mini-DisplayPort-auf-HDMI-Adapterkabel - 4K 30Hz - Mini-DP-Stecker auf HDMI-Buchse",
  meta: "Mini-DisplayPort-auf-HDMI-Adapterkabel, Bild bis 4K 30Hz. Laptop oder PC über Ihr eigenes HDMI-Kabel mit Monitor, Fernseher oder Beamer verbinden.",
  description: html(
    "Mit diesem Adapterkabel von RC Choice verbinden Sie einen Laptop oder PC mit Mini DisplayPort über Ihr eigenes HDMI-Kabel mit einem Monitor, Fernseher oder Beamer mit HDMI.",
    [
      "Bild bis 4K 30Hz, wenn Gerät, Monitor und HDMI-Kabel es unterstützen.",
      "Bild und Ton, wenn Ihr Gerät Audio über Mini DisplayPort unterstützt.",
      "Plug & Play, kein Treiber und keine Software.",
    ],
    [
      "Funktioniert nur in eine Richtung: von Mini DisplayPort auf HDMI, nicht umgekehrt.",
      "Dies ist kein USB-C-Adapter. Prüfen Sie, ob Ihr Gerät wirklich Mini DisplayPort hat.",
      "Sie brauchen ein separates HDMI-Kabel.",
    ]
  ),
  specs: [
    { label: "Typ", value: "Adapterkabel" },
    { label: "Anschluss", value: "Mini DisplayPort auf HDMI" },
    { label: "Stecker", value: "Mini-DisplayPort-Stecker auf HDMI-Buchse" },
    { label: "Bild bis", value: "4K 30Hz" },
    { label: "Richtung", value: "Nur von Mini DisplayPort auf HDMI" },
    { label: "Ton", value: "Ja, wenn Ihr Gerät Audio über Mini DisplayPort unterstützt" },
    { label: "HDMI-Kabel", value: "Separat erforderlich" },
    { label: "Installation", value: "Plug & Play, kein Treiber und keine Software" },
  ],
  suitableFor: [
    "Laptop oder PC mit Mini-DisplayPort-Ausgang",
    "Monitor, Fernseher oder Beamer mit HDMI-Eingang",
    "Ihr eigenes HDMI-Kabel",
    "Einen zusätzlichen Monitor für Arbeit, Studium oder Präsentationen",
  ],
  notFor: [
    "USB-C-Anschlüsse",
    "Einen normalen DisplayPort-Ausgang",
    "Eine HDMI-Quelle an einem Mini-DisplayPort-Monitor",
  ],
  faq: [
    {
      q: "Woran erkenne ich, ob mein Laptop Mini DisplayPort hat?",
      a: "Mini DisplayPort ist die kleine Variante von DisplayPort und nicht dasselbe wie USB-C. Prüfen Sie vor der Bestellung den Anschluss an Ihrem Laptop oder PC: Dieses Adapterkabel passt nur in einen Mini-DisplayPort-Ausgang.",
    },
    hdmiKabelVraag(ADAPTERKABEL),
    {
      q: "Überträgt das Adapterkabel auch Ton?",
      a: "Ja, das Adapterkabel ist für Bild und Ton geeignet, wenn Ihr Gerät Audio über Mini DisplayPort unterstützt.",
    },
    {
      q: "Funktioniert das Adapterkabel auch von HDMI auf Mini DisplayPort?",
      a: "Nein. Das Adapterkabel funktioniert nur in eine Richtung: von einer Mini-DisplayPort-Quelle zu einem HDMI-Monitor. Umgekehrt funktioniert es nicht.",
    },
  ],
}

// ---------- per product ----------

const CAT8_PLAT = "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-platte-utp-kabel-zwart"

export const deProducts: Record<string, LocalProductText> = {
  [`${CAT8_PLAT}-0-5-meter`]: cat8("Flach", "0,5"),
  [`${CAT8_PLAT}-1-meter`]: cat8("Flach", "1"),
  [`${CAT8_PLAT}-2-meter`]: cat8("Flach", "2"),
  [`${CAT8_PLAT}-3-meter`]: cat8("Flach", "3"),
  "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-ronde-utp-kabel-zwart-1-meter": cat8("Rund", "1"),
  "internetkabel-cat6-ethernet-netwerk-tot-1000mbps-rj45-platte-utp-kabel-zwart-2-meter": netwerk({ cat: "CAT6", snelheid: "1000 Mbps", vorm: "Flach", lengte: "2" }),
  "internet-kabel-koppelstuk-1-naar-2-rj45-naar-rj45-verlengstuk-2-stuks": KOPPELSTUK_1_NAAR_2,
  "displayport-naar-hdmi-kabel-4k-30hz-3-meter-dp-male-naar-hdmi-male": dpHdmiKabel("4K 30Hz", "3"),
  "displayport-naar-hdmi-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male": dpHdmiKabel("4K 60Hz", "1,8"),
  "displayport-naar-hdmi-kabel-4k-60hz-3-meter-dp-male-naar-hdmi-male": dpHdmiKabel("4K 60Hz", "3"),
  "displayport-naar-hdmi-adapter-4k-60hz-dp-male-naar-hdmi-female-compact": ADAPTER_COMPACT_60,
  "displayport-naar-hdmi-adapter-kabel-4k-30hz-dp-male-naar-hdmi-female": ADAPTERKABEL_30,
  "displayport-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female": ADAPTERKABEL_VGA,
  "mini-displayport-naar-hdmi-adapter-kabel-4k-30hz-mini-dp-male-naar-hdmi-female": ADAPTERKABEL_MINI,
}
