// CONCEPT: Duitse categorieteksten, nog niet nagelezen door een moedertaalspreker.
// Zelfde sleutels (handle in Medusa), opbouw en feiten als ../categories.ts en ../category-texts.ts.
import { levertijdTekst } from "../../util/levering"
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from "../../util/shipping"
import type { CategoryContent, CategoryFaq } from "../categories"

const versandFrage = (was: string): CategoryFaq => ({
  q: `Was kostet der Versand und wie schnell habe ich ${was}?`,
  a: `Der Versand in die Niederlande und nach Belgien kostet ${SHIPPING_COST.toFixed(2).replace(".", ",")} € und ist ab ${FREE_SHIPPING_THRESHOLD} € kostenlos. Die Lieferzeit beträgt ${levertijdTekst(undefined, "de")}. Sie haben 14 Tage Widerrufsfrist.`,
})

const CAT6_10G =
  "CAT6 schafft 1 Gbps. Auf kurzen Strecken, bis etwa 55 Meter, sind mit dem CAT6-Standard auch bis zu 10 Gbps möglich, wenn die Geräte an beiden Enden das unterstützen. Unsere CAT6-Kabel sind bis 1000 Mbps spezifiziert: Gehen Sie bei Ihrer Wahl von diesem Wert aus."

const LAENGEN = "0,5, 1, 1,5, 2, 3, 5, 10, 15, 20, 25 und 30 Metern"
const LAENGEN_TIPP =
  "Messen Sie den Weg, den das Kabel wirklich nimmt, also an der Fußleiste entlang und um die Ecke, und nehmen Sie die nächstgrößere Länge."

const RJ45_FRAGE: CategoryFaq = {
  q: "Passt dieses Kabel an mein Modem, meinen Fernseher oder meine Spielkonsole?",
  a: "Ja, wenn das Gerät einen Netzwerkanschluss (RJ45) hat. Das ist der Standardanschluss an Modems, Routern, Switches, PCs, Laptops, Smart-TVs, Spielkonsolen und Access Points.",
}
const HERTZ_FRAGE: CategoryFaq = {
  q: "Was ist der Unterschied zwischen 4K 30Hz und 4K 60Hz?",
  a: "Die Auflösung ist gleich (4K). Der Unterschied liegt in der Anzahl der Bilder pro Sekunde: 30 oder 60. Mit 60Hz wirken Mausbewegungen, Sport und Spiele flüssiger. Das erreichen Sie nur, wenn Ihre Bildquelle und Ihr Monitor es auch unterstützen.",
}
const TREIBER_FRAGE: CategoryFaq = {
  q: "Brauche ich Software oder Treiber?",
  a: "Nein. Die Kabel und Adapter sind Plug & Play: anschließen, am Monitor den richtigen Eingang wählen, fertig.",
}
const RICHTUNG_FRAGE: CategoryFaq = {
  q: "Kann ich ein DisplayPort-auf-HDMI-Kabel auch umgekehrt verwenden?",
  a: "Nein. Das Kabel funktioniert von einer DisplayPort-Quelle zu einem HDMI-Monitor. Für eine HDMI-Quelle an einem DisplayPort-Monitor brauchen Sie einen HDMI-auf-DisplayPort-Adapter; dieser ist aktiv und wird über USB mit Strom versorgt.",
}
const KUPPLUNG_1_2_FRAGE: CategoryFaq = {
  q: "Macht eine 1-auf-2-Kupplung aus einem Internetanschluss zwei Verbindungen?",
  a: "Nein. Eine 1-auf-2-Kupplung ist kein Netzwerk-Switch: Sie können damit nicht zwei Geräte gleichzeitig über einen Anschluss ins Internet bringen. Dafür brauchen Sie einen Switch.",
}
const CAT6_10G_FRAGE: CategoryFaq = {
  q: "Schafft ein CAT6-Kabel auch 10 Gbps?",
  a: CAT6_10G,
}

export const deCategories: Record<string, CategoryContent> = {
  netwerkkabels: {
    intro:
      "Netzwerkkabel mit RJ45-Stecker für eine stabile, feste Verbindung: CAT6, CAT7 und CAT8, flach oder rund, 0,5 bis 30 Meter. Plus Kupplungen zum Verlängern.",
    sections: [
      {
        heading: "Welches Netzwerkkabel brauchen Sie?",
        paragraphs: [
          "Ein Netzwerkkabel (auch Internetkabel, Ethernet-Kabel oder UTP-Kabel genannt) verbindet Ihr Modem oder Ihren Router direkt mit einem PC, Laptop, Smart-TV, einer Spielkonsole oder einem Access Point. So sind Sie nicht auf WLAN angewiesen.",
          "Wählen Sie zuerst die Kategorie: Sie bestimmt, welche Geschwindigkeit das Kabel maximal schafft. Wählen Sie danach die Ausführung (flach oder rund) und die Länge. Alle Kabel haben an beiden Enden einen RJ45-Stecker und funktionieren ohne Installation: einstecken, fertig.",
        ],
      },
      {
        heading: "Flach oder rund?",
        items: [
          "Flaches Kabel: dünn und biegsam, lässt sich ordentlich an einer Fußleiste, in einem Kabelkanal oder hinter einem Schreibtisch verlegen.",
          "Rundes Kabel: die klassische Ausführung, geeignet für einen festen Platz an Ihrem Router, Switch oder Schreibtisch.",
        ],
      },
      {
        heading: "Die richtige Länge wählen",
        paragraphs: [
          "Messen Sie den Weg, den das Kabel nehmen wird, also an der Fußleiste entlang und um die Ecke, nicht die gerade Linie. Nehmen Sie dann die nächstgrößere Länge: Ein straff gespanntes Kabel zieht an den Steckern.",
          "Ist ein Kabel etwas zu kurz? Mit einer 1-auf-1-Kupplung verbinden Sie zwei Netzwerkkabel miteinander.",
        ],
      },
    ],
    table: {
      caption: "Unsere Netzwerkkabel nach Kategorie",
      head: ["Kategorie", "Geschwindigkeit bis", "Ausführung", "Längen"],
      rows: [
        ["CAT6", "1000 Mbps", "Flach, schwarz oder weiß", "0,5 bis 30 Meter"],
        ["CAT7", "10 Gbps", "Flach, schwarz", "0,5 bis 30 Meter"],
        ["CAT8", "40 Gbps", "Flach oder rund, schwarz", "0,5 bis 30 Meter"],
      ],
    },
    faq: [
      {
        q: "Was ist der Unterschied zwischen CAT6, CAT7 und CAT8?",
        a: "Die Kategorie gibt an, welche Geschwindigkeit das Kabel maximal unterstützt. Unsere CAT6-Kabel schaffen bis zu 1000 Mbps, CAT7 bis zu 10 Gbps und CAT8 bis zu 40 Gbps. Der Stecker ist bei allen dreien derselbe: RJ45.",
      },
      {
        q: "Wird mein Internet mit einem CAT8-Kabel schneller?",
        a: "Nur wenn auch der Rest Ihres Netzwerks diese Geschwindigkeit schafft. Welche Geschwindigkeit Sie erreichen, hängt von Ihrem Internettarif, Ihrem Modem oder Router und dem angeschlossenen Gerät ab. Das Kabel ist dann nicht mehr der begrenzende Faktor.",
      },
      CAT6_10G_FRAGE,
      {
        q: "Passt ein Netzwerkkabel an mein Modem, meinen Fernseher oder meine Spielkonsole?",
        a: RJ45_FRAGE.a,
      },
      {
        q: "Kann ich zwei Netzwerkkabel miteinander verbinden?",
        a: "Ja, mit einer RJ45-Kupplung 1 auf 1 verbinden Sie zwei Kabel miteinander. Sie brauchen weder Stromversorgung noch Software. Die Kupplungen werden im Set mit 2 Stück geliefert.",
      },
      KUPPLUNG_1_2_FRAGE,
      versandFrage("mein Kabel"),
    ],
    links: [
      { label: "CAT6-Kabel", href: "/categories/cat6" },
      { label: "CAT7-Kabel", href: "/categories/cat7" },
      { label: "CAT8-Kabel", href: "/categories/cat8" },
      { label: "Flache Netzwerkkabel", href: "/categories/platte-netwerkkabels" },
      { label: "Kupplungen & Verteiler", href: "/categories/rj45-koppelstukken" },
      { label: "Versand & Lieferung", href: "/content/verzending" },
    ],
  },

  cat8: {
    intro:
      "CAT8-Netzwerkkabel mit RJ45-Stecker, bis 40 Gbps. Flach oder rund, schwarz, 0,5 bis 30 Meter. Feste Verbindung für PC, Konsole, TV oder Access Point.",
    sections: [
      {
        heading: "Wann wählen Sie CAT8?",
        paragraphs: [
          "CAT8 ist die schnellste Kategorie in unserem Sortiment: Die Kabel unterstützen Geschwindigkeiten bis 40 Gbps. Wählen Sie CAT8, wenn das Kabel nicht das schwächste Glied sein darf, zum Beispiel zwischen Modem und Router, zu einem Gaming-PC oder zu einem Access Point.",
          "Diese Geschwindigkeit erreichen Sie nur, wenn Ihr Modem, Router, Switch und das angeschlossene Gerät sie auch unterstützen. Ist das nicht der Fall, arbeitet das Kabel einfach mit der Geschwindigkeit Ihres übrigen Netzwerks.",
        ],
      },
      {
        heading: "Flach oder rund?",
        items: [
          "Flach: dünn und biegsam, lässt sich ordentlich an Wänden, Fußleisten, Schreibtischen und in Kabelkanälen verlegen.",
          "Rund: die klassische Ausführung, für einen festen Platz an Ihrem Schreibtisch, Router, Switch oder anderen Netzwerkgeräten.",
        ],
      },
      {
        heading: "Längen",
        paragraphs: [`Beide Ausführungen gibt es in Längen von ${LAENGEN}. ${LAENGEN_TIPP}`],
      },
    ],
    table: {
      caption: "Unsere CAT8-Kabel",
      head: ["Ausführung", "Farbe", "Geschwindigkeit bis", "Längen"],
      rows: [
        ["Flach", "Schwarz", "40 Gbps", "0,5 bis 30 Meter"],
        ["Rund", "Schwarz", "40 Gbps", "0,5 bis 30 Meter"],
      ],
    },
    faq: [
      {
        q: "Ist CAT8 für zu Hause sinnvoll?",
        a: "Für viele Heimnetzwerke ist CAT6 (bis 1000 Mbps) schnell genug. CAT8 wählen Sie, wenn Sie Spielraum für höhere Geschwindigkeiten möchten oder wenn Sie das Kabel verdeckt verlegen und später nicht austauschen wollen. Schneller, als Ihr Internettarif und Ihre Geräte es zulassen, wird es nicht.",
      },
      {
        q: "Funktioniert ein CAT8-Kabel an einem älteren Router oder Modem?",
        a: "Ja. Der Stecker ist RJ45, derselbe wie bei CAT6 und CAT7. Das Kabel arbeitet dann mit der Geschwindigkeit, die Ihr Router oder Modem schafft.",
      },
      {
        q: "Was ist der Unterschied zwischen dem flachen und dem runden CAT8-Kabel?",
        a: "Beide unterstützen bis zu 40 Gbps und haben RJ45-Stecker. Das flache Kabel ist dünner und lässt sich leichter verstecken; das runde ist die klassische Ausführung für einen festen Platz.",
      },
      {
        q: "Kann ich ein CAT8-Kabel verlängern?",
        a: "Ja, mit einer RJ45-Kupplung 1 auf 1 verbinden Sie zwei Kabel miteinander. Sie brauchen weder Stromversorgung noch Software.",
      },
      versandFrage("mein Kabel"),
    ],
    links: [
      { label: "Alle Netzwerkkabel", href: "/categories/netwerkkabels" },
      { label: "Flache Netzwerkkabel", href: "/categories/platte-netwerkkabels" },
      { label: "CAT6-Kabel", href: "/categories/cat6" },
      { label: "Kupplungen & Verteiler", href: "/categories/rj45-koppelstukken" },
      { label: "Versand & Lieferung", href: "/content/verzending" },
    ],
  },

  cat6: {
    intro:
      "CAT6-Netzwerkkabel mit RJ45-Stecker, bis 1000 Mbps. Flach, in Schwarz oder Weiß, 0,5 bis 30 Meter. Für Internet, Streaming, Gaming und Homeoffice.",
    sections: [
      {
        heading: "Wann reicht CAT6?",
        paragraphs: [
          "Unsere CAT6-Kabel unterstützen Geschwindigkeiten bis 1000 Mbps (1 Gbps). Für Internet, Streaming, Gaming, Videoanrufe und Homeoffice ist das eine naheliegende Wahl.",
          "Welche Geschwindigkeit Sie tatsächlich erreichen, hängt von Ihren Geräten und Ihrem Internettarif ab. Möchten Sie mehr Spielraum als 1 Gbps, dann sehen Sie sich CAT7 oder CAT8 an.",
        ],
      },
      {
        heading: "CAT6 und 10 Gbps",
        paragraphs: [
          CAT6_10G,
          "Möchten Sie mit Sicherheit mehr als 1 Gbps, wählen Sie CAT7 (bis 10 Gbps) oder CAT8 (bis 40 Gbps).",
        ],
      },
      {
        heading: "Schwarz oder weiß?",
        paragraphs: [
          "Alle CAT6-Kabel sind flach und lassen sich deshalb ordentlich an Wänden, Fußleisten und Schreibtischen verlegen. Sie haben die Wahl zwischen Schwarz und Weiß: Weiß fällt an einer weißen Fußleiste oder einem weißen Türrahmen kaum auf, Schwarz hinter einem TV-Möbel oder Schreibtisch.",
        ],
      },
      {
        heading: "Längen",
        paragraphs: [`Beide Farben gibt es in Längen von ${LAENGEN}. ${LAENGEN_TIPP}`],
      },
    ],
    table: {
      caption: "Unsere CAT6-Kabel",
      head: ["Farbe", "Ausführung", "Geschwindigkeit bis", "Längen"],
      rows: [
        ["Schwarz", "Flach", "1000 Mbps", "0,5 bis 30 Meter"],
        ["Weiß", "Flach", "1000 Mbps", "0,5 bis 30 Meter"],
      ],
    },
    faq: [
      {
        q: "Ist CAT6 schnell genug für meinen Internettarif?",
        a: "CAT6 unterstützt bis zu 1000 Mbps. Haben Sie einen Tarif bis 1 Gbit/s, dann ist das Kabel nicht der begrenzende Faktor. Für schnellere Tarife oder Geräte wählen Sie CAT7 (bis 10 Gbps) oder CAT8 (bis 40 Gbps).",
      },
      CAT6_10G_FRAGE,
      {
        q: "Was ist der Unterschied zwischen CAT6 und CAT8?",
        a: "Die maximale Geschwindigkeit: CAT6 bis 1000 Mbps, CAT8 bis 40 Gbps. Der Stecker (RJ45) ist gleich, daher passen beide an dieselben Geräte.",
      },
      {
        q: "Wie verlege ich ein flaches Netzwerkkabel unauffällig?",
        a: "Verlegen Sie das Kabel an der Fußleiste, an der Wand, hinter Ihrem Schreibtisch oder in einem Kabelkanal. Weil es flach und biegsam ist, lässt es sich leicht um Ecken führen. Wählen Sie Weiß oder Schwarz, passend zum Untergrund.",
      },
      RJ45_FRAGE,
      versandFrage("mein Kabel"),
    ],
    links: [
      { label: "Alle Netzwerkkabel", href: "/categories/netwerkkabels" },
      { label: "Flache Netzwerkkabel", href: "/categories/platte-netwerkkabels" },
      { label: "CAT8-Kabel", href: "/categories/cat8" },
      { label: "Kupplungen & Verteiler", href: "/categories/rj45-koppelstukken" },
      { label: "Versand & Lieferung", href: "/content/verzending" },
    ],
  },

  "platte-netwerkkabels": {
    intro:
      "Flache Netzwerkkabel in CAT6, CAT7 und CAT8, schwarz oder weiß, 0,5 bis 30 Meter. Dünn und biegsam: unauffällig an Fußleiste, Wand oder Schreibtisch.",
    sections: [
      {
        heading: "Warum ein flaches Netzwerkkabel?",
        paragraphs: [
          "Ein flaches Netzwerkkabel ist dünn und biegsam. Sie verlegen es an einer Fußleiste, an einer Wand, hinter einem Schreibtisch oder in einem Kabelkanal, und es lässt sich leicht um Ecken führen. So bekommen Sie eine feste Verbindung, ohne dass ein dickes Kabel sichtbar herumliegt.",
          "An beiden Enden sitzt ein normaler RJ45-Stecker. Das Kabel funktioniert also an denselben Geräten wie ein rundes Netzwerkkabel: einstecken, fertig.",
        ],
      },
      {
        heading: "Welche Kategorie wählen Sie?",
        items: [
          "CAT6: bis 1000 Mbps, in Schwarz oder Weiß.",
          "CAT7: bis 10 Gbps, in Schwarz.",
          "CAT8: bis 40 Gbps, in Schwarz.",
        ],
      },
      {
        heading: "Die richtige Länge",
        paragraphs: [`Alle flachen Kabel gibt es in Längen von ${LAENGEN}. ${LAENGEN_TIPP}`],
      },
    ],
    table: {
      caption: "Unsere flachen Netzwerkkabel",
      head: ["Kategorie", "Geschwindigkeit bis", "Farbe", "Längen"],
      rows: [
        ["CAT6", "1000 Mbps", "Schwarz oder Weiß", "0,5 bis 30 Meter"],
        ["CAT7", "10 Gbps", "Schwarz", "0,5 bis 30 Meter"],
        ["CAT8", "40 Gbps", "Schwarz", "0,5 bis 30 Meter"],
      ],
    },
    faq: [
      {
        q: "Ist ein flaches Netzwerkkabel genauso schnell wie ein rundes?",
        a: "Bei uns ja: Das flache und das runde CAT8-Kabel unterstützen beide bis zu 40 Gbps. Die Kategorie bestimmt die maximale Geschwindigkeit, nicht die Form.",
      },
      {
        q: "Welches flache Netzwerkkabel gibt es in Weiß?",
        a: "Das flache CAT6-Kabel gibt es in Weiß und in Schwarz. CAT7 und CAT8 sind schwarz.",
      },
      {
        q: "Wie verlege ich ein flaches Netzwerkkabel unauffällig?",
        a: "Verlegen Sie das Kabel an der Fußleiste, an der Wand, hinter Ihrem Schreibtisch oder in einem Kabelkanal. Weil es flach und biegsam ist, lässt es sich leicht um Ecken führen.",
      },
      RJ45_FRAGE,
      {
        q: "Was mache ich, wenn das Kabel etwas zu kurz ist?",
        a: "Mit einer RJ45-Kupplung 1 auf 1 verbinden Sie zwei Netzwerkkabel miteinander. Sie brauchen weder Stromversorgung noch Software.",
      },
      versandFrage("mein Kabel"),
    ],
    links: [
      { label: "Alle Netzwerkkabel", href: "/categories/netwerkkabels" },
      { label: "CAT6-Kabel", href: "/categories/cat6" },
      { label: "CAT7-Kabel", href: "/categories/cat7" },
      { label: "CAT8-Kabel", href: "/categories/cat8" },
      { label: "Kupplungen & Verteiler", href: "/categories/rj45-koppelstukken" },
    ],
  },

  "rj45-koppelstukken": {
    intro:
      "RJ45-Kupplungen zum Verlängern oder Verbinden von Netzwerkkabeln. 1 auf 1 und 1 auf 2, schwarz, im Set mit 2 Stück. Ohne Stromversorgung und Software.",
    sections: [
      {
        heading: "Was macht eine Kupplung?",
        paragraphs: [
          "Eine Kupplung hat RJ45-Anschlüsse, in die Sie Ihre Netzwerkkabel einrasten lassen. Sie brauchen weder Werkzeug noch Stromversorgung noch Software. Die Kupplung ist kompakt und schwarz und lässt sich leicht hinter einem Schreibtisch, TV-Möbel oder Router verstecken.",
        ],
      },
      {
        heading: "1 auf 1 oder 1 auf 2?",
        items: [
          "1 auf 1: verbindet zwei Netzwerkkabel zu einem längeren Kabel. Praktisch, wenn ein Netzwerkkabel etwas zu kurz ist.",
          "1 auf 2: ein kompakter RJ45-Anschluss für das Kabelmanagement. Bitte beachten: Dies ist kein Netzwerk-Switch und macht aus einem Internetanschluss keine zwei gleichzeitigen Internetverbindungen.",
        ],
      },
      {
        heading: "Wo verwenden Sie sie?",
        items: [
          "Im Homeoffice oder am Büroarbeitsplatz.",
          "Im Modemschrank oder in der Routerecke.",
          "Hinter dem TV-Möbel, bei einem Smart-TV oder einer Spielkonsole.",
        ],
      },
    ],
    table: {
      caption: "Unsere Kupplungen",
      head: ["Typ", "Wofür", "Anschluss", "Pro Packung"],
      rows: [
        ["1 auf 1", "Zwei Netzwerkkabel verlängern", "RJ45 auf RJ45", "2 Stück"],
        ["1 auf 2", "Kabelmanagement, kein Netzwerk-Switch", "RJ45 auf RJ45", "2 Stück"],
      ],
    },
    faq: [
      {
        q: "Wie verlängere ich ein Netzwerkkabel?",
        a: "Stecken Sie das vorhandene Kabel in die eine Seite einer 1-auf-1-Kupplung und ein zweites Kabel in die andere Seite, bis beide einrasten. Danach funktioniert das Ganze wie ein längeres Kabel, ohne Stromversorgung oder Software.",
      },
      KUPPLUNG_1_2_FRAGE,
      {
        q: "Braucht eine Kupplung Strom?",
        a: "Nein. Sie verwenden sie direkt, ohne Netzteil, Stromkabel oder Installation.",
      },
      {
        q: "Funktioniert eine Kupplung mit CAT6-, CAT7- und CAT8-Kabeln?",
        a: "Die Kupplungen sind für Standard-Netzwerkkabel mit RJ45 gemacht. Alle unsere CAT6-, CAT7- und CAT8-Kabel haben RJ45-Stecker und passen also hinein.",
      },
      {
        q: "Wie viele Kupplungen sind in einer Packung?",
        a: "Zwei. Sowohl die 1-auf-1-Kupplung als auch die 1-auf-2-Kupplung wird als Set mit 2 Stück geliefert, praktisch für mehrere Stellen oder als Reserve.",
      },
      versandFrage("meine Kupplung"),
    ],
    links: [
      { label: "Alle Netzwerkkabel", href: "/categories/netwerkkabels" },
      { label: "Flache Netzwerkkabel", href: "/categories/platte-netwerkkabels" },
      { label: "CAT8-Kabel", href: "/categories/cat8" },
      { label: "Versand & Lieferung", href: "/content/verzending" },
    ],
  },

  displayport: {
    intro:
      "DisplayPort-Kabel und -Adapter: von DisplayPort auf HDMI, VGA oder DisplayPort. Für PC oder Laptop an Monitor, Fernseher oder Beamer. Plug & Play.",
    sections: [
      {
        heading: "Welches DisplayPort-Kabel brauchen Sie?",
        paragraphs: [
          "Sehen Sie zuerst nach, welchen Anschluss Ihr Monitor hat. Ihr PC, Laptop, Ihre Dockingstation oder Grafikkarte hat den DisplayPort-Ausgang; das Kabel oder der Adapter bestimmt, woran Sie anschließen können.",
        ],
        items: [
          "Monitor mit HDMI: DisplayPort auf HDMI, als Kabel oder als Adapter.",
          "Monitor mit DisplayPort: ein DisplayPort-auf-DisplayPort-Kabel.",
          "Älterer Monitor oder Beamer mit VGA: ein DisplayPort-auf-VGA-Adapterkabel (Full HD, 60Hz).",
        ],
      },
      {
        heading: "Kabel oder Adapter?",
        items: [
          "Kabel (Stecker auf Stecker): ein Kabel von der Bildquelle zum Monitor, ohne lose Zwischenstücke.",
          "Adapter oder Adapterkabel (Stecker auf Buchse): Sie verwenden das HDMI- oder VGA-Kabel, das Sie bereits haben.",
        ],
      },
      {
        heading: "Achten Sie auf die Richtung",
        paragraphs: [
          "Ein DisplayPort-auf-HDMI-Kabel funktioniert von einer DisplayPort-Quelle zu einem HDMI-Monitor. Möchten Sie das Umgekehrte, also eine HDMI-Quelle an einem DisplayPort-Monitor, dann brauchen Sie einen HDMI-auf-DisplayPort-Adapter. Dieser ist aktiv und wird über USB mit Strom versorgt.",
        ],
      },
      {
        heading: "Auflösung und Hertz",
        paragraphs: [
          "Bei jedem Produkt stehen die maximale Auflösung und die Hertzzahl (Hz), zum Beispiel 4K 30Hz oder 4K 60Hz. Je höher die Hertzzahl, desto flüssiger wirken bewegte Bilder. Das erreichen Sie nur, wenn Ihre Bildquelle und Ihr Monitor es auch unterstützen.",
        ],
      },
    ],
    table: {
      caption: "Unsere DisplayPort-Kabel und -Adapter",
      head: ["Verbindung", "Bild bis", "Ausführung"],
      rows: [
        ["DisplayPort auf HDMI", "4K 30Hz, 4K 60Hz, 4K 120Hz oder 8K 60Hz", "Kabel von 1 bis 3 Metern, Adapter oder Adapterkabel"],
        ["DisplayPort auf DisplayPort", "16K 120Hz", "Kabel mit 1, 2 oder 3 Metern"],
        ["DisplayPort auf VGA", "Full HD 60Hz", "Adapterkabel"],
        ["HDMI auf DisplayPort", "4K 60Hz", "Aktiver Adapter oder Kabel mit USB-Stromversorgung"],
      ],
    },
    faq: [
      {
        q: "Überträgt DisplayPort auf HDMI auch Ton?",
        a: "Ja. Bild und Ton laufen zusammen über HDMI, wenn beide Geräte das unterstützen.",
      },
      RICHTUNG_FRAGE,
      HERTZ_FRAGE,
      TREIBER_FRAGE,
      {
        q: "Mein Laptop hat einen kleineren Anschluss. Was nun?",
        a: "Dann hat Ihr Laptop möglicherweise Mini DisplayPort. Ein normaler DisplayPort-Stecker passt dort nicht hinein. Dafür haben wir eigene Mini-DisplayPort-Kabel und -Adapter.",
      },
      versandFrage("mein Kabel oder meinen Adapter"),
    ],
    links: [
      { label: "DisplayPort auf HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Audio & Video", href: "/categories/audio-video" },
      { label: "Versand & Lieferung", href: "/content/verzending" },
    ],
  },

  "displayport-naar-hdmi": {
    intro:
      "DisplayPort-auf-HDMI-Kabel und -Adapter. PC oder Laptop mit DisplayPort an Fernseher, Monitor oder Beamer mit HDMI anschließen. 4K und 8K, Plug & Play.",
    sections: [
      {
        heading: "Kabel, Adapter oder Adapterkabel?",
        items: [
          "Kabel (DisplayPort-Stecker auf HDMI-Stecker): alles in einem. Sie brauchen keinen separaten Adapter und kein zusätzliches HDMI-Kabel. Längen: 1, 1,8, 2 und 3 Meter.",
          "Kompakter Adapter (DisplayPort-Stecker auf HDMI-Buchse): ein kleines Zwischenstück, in das Sie Ihr eigenes HDMI-Kabel stecken.",
          "Adapterkabel: ein kurzes Stück Kabel mit einem HDMI-Anschluss, ebenfalls für Ihr eigenes HDMI-Kabel.",
        ],
      },
      {
        heading: "Welche Auflösung wählen Sie?",
        paragraphs: [
          "Unsere DisplayPort-auf-HDMI-Produkte gibt es für 4K 30Hz, 4K 60Hz, 4K 120Hz und 8K 60Hz. Wählen Sie, was Ihr Monitor schafft. Eine höhere Variante funktioniert auch an einem Monitor mit niedrigerer Auflösung; umgekehrt begrenzt ein Kabel mit 4K 30Hz einen Monitor mit 4K 60Hz auf 30 Bilder pro Sekunde.",
        ],
      },
      {
        heading: "Nur von DisplayPort auf HDMI",
        paragraphs: [
          "Das DisplayPort-Ende schließen Sie an die Bildquelle an (PC, Laptop, Dockingstation oder Grafikkarte) und das HDMI-Ende an den Monitor. Umgekehrt funktioniert es nicht: Für eine HDMI-Quelle an einem DisplayPort-Monitor gibt es den HDMI-auf-DisplayPort-Adapter mit USB-Stromversorgung.",
        ],
      },
      {
        heading: "Ausführungen",
        paragraphs: [
          "Neben der Standardausführung gibt es Adapter mit Aluminiumgehäuse und Kabel mit einem robusten, flexiblen Nylonmantel für intensivere Nutzung.",
        ],
      },
    ],
    table: {
      caption: "DisplayPort auf HDMI: unsere Ausführungen",
      head: ["Ausführung", "Bild bis", "Länge"],
      rows: [
        ["Kabel", "4K 30Hz, 4K 60Hz, 4K 120Hz oder 8K 60Hz", "1, 1,8, 2 oder 3 Meter"],
        ["Kompakter Adapter", "4K 30Hz oder 4K 60Hz", "Kein Kabel"],
        ["Adapterkabel", "4K 30Hz, 4K 60Hz oder 8K 60Hz", "Kurzes Kabel"],
      ],
    },
    faq: [
      {
        q: "Überträgt ein DisplayPort-auf-HDMI-Kabel auch Ton?",
        a: "Ja. Bild und Ton laufen zusammen über HDMI, wenn beide Geräte das unterstützen.",
      },
      RICHTUNG_FRAGE,
      HERTZ_FRAGE,
      {
        q: "Kann ich damit meinen PC an einen Fernseher anschließen?",
        a: "Ja. Die Kabel und Adapter eignen sich für Monitore, Fernseher und Beamer mit HDMI-Eingang. Wählen Sie am Fernseher den HDMI-Eingang, in den Sie das Kabel gesteckt haben.",
      },
      TREIBER_FRAGE,
      versandFrage("mein Kabel oder meinen Adapter"),
    ],
    links: [
      { label: "Alle DisplayPort-Kabel", href: "/categories/displayport" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Audio & Video", href: "/categories/audio-video" },
      { label: "Versand & Lieferung", href: "/content/verzending" },
    ],
  },

  "mini-displayport": {
    intro:
      "Mini-DisplayPort-Kabel und -Adapter auf HDMI und DisplayPort. Für Laptop oder PC mit Mini DisplayPort an Monitor, Fernseher oder Beamer.",
    sections: [
      {
        heading: "Haben Sie Mini DisplayPort?",
        paragraphs: [
          "Mini DisplayPort ist die kleine Variante von DisplayPort. Prüfen Sie vor der Bestellung, welchen Ausgang Ihr Laptop oder PC hat: Ein Mini-DisplayPort-Stecker passt nicht in einen normalen DisplayPort-Anschluss und umgekehrt auch nicht.",
        ],
      },
      {
        heading: "Auf HDMI oder auf DisplayPort?",
        items: [
          "Monitor mit HDMI: ein Mini-DisplayPort-auf-HDMI-Kabel mit 1,8 oder 3 Metern oder ein Adapterkabel für Ihr eigenes HDMI-Kabel. In 4K 30Hz und 4K 60Hz.",
          "Monitor mit DisplayPort: ein Mini-DisplayPort-auf-DisplayPort-Kabel mit 1, 2 oder 3 Metern.",
          "Adapter: ein Aluminiumadapter von Mini DisplayPort auf DisplayPort oder von DisplayPort auf Mini DisplayPort (4K 60Hz).",
        ],
      },
      {
        heading: "Kabel oder Adapterkabel?",
        paragraphs: [
          "Mit einem Kabel verbinden Sie Ihren Laptop direkt mit dem Monitor. Ein Adapterkabel ist kurz und hat einen HDMI-Anschluss: Sie verwenden es mit einem HDMI-Monitor oder mit einem separaten HDMI-Kabel, das Sie bereits haben.",
        ],
      },
    ],
    table: {
      caption: "Unsere Mini-DisplayPort-Kabel und -Adapter",
      head: ["Verbindung", "Bild bis", "Ausführung"],
      rows: [
        ["Mini DisplayPort auf HDMI", "4K 30Hz oder 4K 60Hz", "Kabel mit 1,8 oder 3 Metern oder Adapterkabel"],
        ["Mini DisplayPort auf DisplayPort", "16K 60Hz", "Kabel mit 1, 2 oder 3 Metern"],
        ["Mini DisplayPort und DisplayPort, Adapter", "4K 60Hz", "Aluminiumadapter"],
      ],
    },
    faq: [
      {
        q: "Überträgt Mini DisplayPort auf HDMI auch Ton?",
        a: "Ja, die Kabel und Adapter sind für Bild und Ton geeignet, wenn Ihr Gerät Audio über Mini DisplayPort unterstützt.",
      },
      {
        q: "Kann ich das Adapterkabel mit meinem eigenen HDMI-Kabel verwenden?",
        a: "Ja. Das Adapterkabel hat einen HDMI-Anschluss. Sie stecken Ihr eigenes HDMI-Kabel hinein oder schließen es an einen Monitor mit fest verbautem HDMI-Kabel an.",
      },
      HERTZ_FRAGE,
      TREIBER_FRAGE,
      versandFrage("mein Kabel oder meinen Adapter"),
    ],
    links: [
      { label: "Alle DisplayPort-Kabel", href: "/categories/displayport" },
      { label: "DisplayPort auf HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Audio & Video", href: "/categories/audio-video" },
      { label: "Versand & Lieferung", href: "/content/verzending" },
    ],
  },

  "audio-video": {
    intro:
      "Kabel und Adapter, um PC oder Laptop an Monitor, Fernseher oder Beamer anzuschließen. Von DisplayPort oder Mini DisplayPort auf HDMI oder VGA. Plug & Play.",
    sections: [
      {
        heading: "So finden Sie das richtige Kabel",
        paragraphs: [
          "Achten Sie auf zwei Anschlüsse: den Ausgang Ihres Computers und den Eingang Ihres Monitors. Das Kabel oder der Adapter schlägt die Brücke dazwischen.",
        ],
        items: [
          "Ihr Computer hat DisplayPort und Ihr Monitor HDMI: Wählen Sie DisplayPort auf HDMI.",
          "Ihr Computer hat den kleineren Mini-DisplayPort-Anschluss und Ihr Monitor HDMI: Wählen Sie Mini DisplayPort auf HDMI.",
          "Ihr Computer hat DisplayPort und Ihr älterer Monitor oder Beamer VGA: Wählen Sie DisplayPort auf VGA.",
        ],
      },
      {
        heading: "Kabel, Adapter oder Adapterkabel?",
        items: [
          "Kabel: führt direkt von Ihrem Computer zum Monitor.",
          "Adapter: ein kleines Zwischenstück, in das Sie Ihr eigenes HDMI-Kabel stecken.",
          "Adapterkabel: dieselbe Idee, aber mit einem kurzen Stück Kabel. Das belastet den Anschluss Ihres Laptops weniger.",
        ],
      },
      {
        heading: "Achten Sie auf Auflösung, Hertz und Richtung",
        paragraphs: [
          "Bei jedem Produkt steht die höchste Bildqualität, die es schafft, zum Beispiel 4K 30Hz oder 4K 60Hz. Ihr Computer und Ihr Monitor müssen diese ebenfalls unterstützen.",
          "Die Kabel funktionieren in eine Richtung: vom Computer zum Monitor. Prüfen Sie also, welches Ende DisplayPort ist und welches HDMI oder VGA.",
        ],
      },
    ],
    table: {
      caption: "Von Ihrem Computer zu Ihrem Monitor",
      head: ["Verbindung", "Bild bis", "Ton", "Ausführung"],
      rows: [
        ["DisplayPort auf HDMI", "4K 30Hz, 4K 60Hz, 4K 120Hz oder 8K 60Hz", "Ja, wenn Ihre Geräte das unterstützen", "Kabel, Adapter oder Adapterkabel"],
        ["Mini DisplayPort auf HDMI", "4K 30Hz oder 4K 60Hz", "Ja, wenn Ihre Geräte das unterstützen", "Kabel oder Adapterkabel"],
        ["DisplayPort auf VGA", "Full HD 60Hz", "Nein", "Adapterkabel"],
      ],
    },
    faq: [
      {
        q: "Woran erkenne ich, ob ich DisplayPort oder HDMI habe?",
        a: "Ein DisplayPort-Stecker hat eine abgeschrägte Ecke, ein HDMI-Stecker läuft an zwei Seiten schräg zu. Oft steht der Name auch neben dem Anschluss. Mini DisplayPort ist deutlich kleiner und fast quadratisch.",
      },
      {
        q: "Bekomme ich auch Ton auf meinem Fernseher oder Monitor?",
        a: "Über HDMI ja, wenn Ihr Computer und Ihr Monitor das unterstützen. Wählen Sie den Monitor danach an Ihrem Computer als Tonausgabe. VGA überträgt nur das Bild.",
      },
      {
        q: "Kann ich einen alten Monitor oder Beamer mit VGA noch verwenden?",
        a: "Ja, mit einem DisplayPort-auf-VGA-Adapterkabel. Damit ist bis zu Full HD bei 60Hz möglich. Sie brauchen außerdem ein separates VGA-Kabel; dieses ist nicht im Lieferumfang enthalten.",
      },
      HERTZ_FRAGE,
      TREIBER_FRAGE,
      versandFrage("mein Kabel oder meinen Adapter"),
    ],
    links: [
      { label: "DisplayPort", href: "/categories/displayport" },
      { label: "DisplayPort auf HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Versand & Lieferung", href: "/content/verzending" },
    ],
  },
}
