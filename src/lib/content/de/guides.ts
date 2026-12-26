// CONCEPT: Duitse koopgidsen, nog niet nagelezen door een moedertaalspreker.
// Sleutel = slug uit ../guides.ts. Zelfde blokken, volgorde en links als de Nederlandse gidsen.
import type { ContentPage } from "../pages"

const LAENGEN = "0,5, 1, 1,5, 2, 3, 5, 10, 15, 20, 25 und 30 Meter"

// Zie CAT6_10G_STANDAARD en CAT6_10G_ONZE_KABELS in ../category-texts.ts.
const CAT6_10G_STANDARD =
  "CAT6 schafft 1 Gbps. Auf kurzen Strecken, bis etwa 55 Meter, sind nach dem CAT6-Standard auch bis zu 10 Gbps möglich, wenn die Geräte an beiden Enden das unterstützen."
const CAT6_10G_UNSERE_KABEL =
  "Unsere CAT6-Kabel sind mit bis zu 1000 Mbps angegeben: Gehen Sie bei der Auswahl von diesem Wert aus."

export const deGuides: Record<string, ContentPage> = {
  "welke-netwerkkabel-heb-ik-nodig": {
    title: "Welches Netzwerkkabel brauche ich?",
    description:
      "In drei Schritten zum richtigen Netzwerkkabel: Kategorie (CAT6, CAT7 oder CAT8), flach oder rund und die Länge. Mit kurzer Auswahlhilfe.",
    blocks: [
      {
        type: "p",
        text: "Ein Netzwerkkabel wählen Sie in drei Schritten: Kategorie, Ausführung und Länge. Den Stecker müssen Sie nicht auswählen. Alle Netzwerkkabel in unserem Shop haben an beiden Enden einen RJ45-Stecker, den Standardanschluss an Modems, Routern, Switches, PCs, Laptops, Smart-TVs, Spielkonsolen und Access Points.",
      },
      { type: "h", text: "Schritt 1: Kategorie wählen" },
      {
        type: "p",
        text: "Die Kategorie (CAT) gibt an, welche Geschwindigkeit das Kabel maximal unterstützt.",
      },
      {
        type: "ul",
        items: [
          "CAT6: bis 1000 Mbps. Für Internet, Streaming, Gaming und Homeoffice.",
          "CAT7: bis 10 Gbps. Für alle, die mehr Reserve als 1 Gbps möchten.",
          "CAT8: bis 40 Gbps. Das schnellste Kabel in unserem Sortiment.",
        ],
      },
      {
        type: "p",
        text: "Ein schnelleres Kabel macht Ihr Internet nicht automatisch schneller. Welche Geschwindigkeit Sie erreichen, hängt von Ihrem Internettarif, Ihrem Modem oder Router und dem angeschlossenen Gerät ab. Das Kabel darf nur nicht das schwächste Glied sein.",
      },
      { type: "h", text: "Schritt 2: flach oder rund" },
      {
        type: "ul",
        items: [
          "Flach: dünn und biegsam. Lässt sich unauffällig an einer Fußleiste, an einer Wand oder hinter einem Schreibtisch verlegen. Flache Kabel gibt es in CAT6, CAT7 und CAT8.",
          "Rund: die klassische Ausführung, für einen festen Platz an Router, Switch oder Schreibtisch. Rund gibt es in CAT8.",
        ],
      },
      {
        type: "p",
        text: "Für die Geschwindigkeit spielt die Form bei unseren Kabeln keine Rolle: Das flache und das runde CAT8-Kabel unterstützen beide bis zu 40 Gbps.",
      },
      { type: "h", text: "Schritt 3: die Länge" },
      {
        type: "p",
        text: `Messen Sie den Weg, den das Kabel tatsächlich nimmt: an der Fußleiste entlang, um den Türrahmen herum und nach oben zum Gerät. Das ist fast immer länger als die Luftlinie. Nehmen Sie dann die nächstgrößere Länge. Unsere Kabel gibt es in den Längen ${LAENGEN}.`,
      },
      {
        type: "p",
        text: "Ein straff gespanntes Kabel zieht an den Steckern und an den Anschlüssen Ihrer Geräte. Ein halber Meter zu viel ist besser als zehn Zentimeter zu wenig. Die Kabel sind für den Innenbereich bestimmt.",
      },
      { type: "h", text: "Schnell auswählen" },
      {
        type: "ul",
        items: [
          "Fernseher, Spielkonsole oder PC am Modem anschließen: CAT6, flach, in der gemessenen Länge.",
          "Ein Kabel, das Sie für Jahre fest verlegen: CAT7 oder CAT8, damit Reserve vorhanden ist, wenn Ihr Netzwerk später schneller wird.",
          "Ein kurzes Kabel zwischen Modem, Router und Switch: CAT8 mit 0,5 oder 1 Meter Länge.",
          "Weiße Fußleisten oder Türrahmen: CAT6 in Weiß.",
        ],
      },
      { type: "h", text: "Kabel doch zu kurz?" },
      {
        type: "p",
        text: "Mit einer RJ45-Kupplung 1 auf 1 verbinden Sie zwei Netzwerkkabel miteinander. Sie brauchen dafür weder Stromversorgung noch Software.",
      },
      { type: "link", text: "Alle Netzwerkkabel ansehen", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "Kupplungen ansehen",
        href: "/categories/rj45-koppelstukken",
        variant: "secondary",
      },
    ],
  },

  "verschil-cat6-cat7-cat8": {
    title: "CAT6, CAT7 oder CAT8: Was ist der Unterschied?",
    description:
      "CAT6, CAT7 und CAT8 im Vergleich: Geschwindigkeit, Ausführung und wann welches Kabel passt. Gleicher RJ45-Stecker, andere Höchstgeschwindigkeit.",
    blocks: [
      {
        type: "p",
        text: "CAT6, CAT7 und CAT8 sind Kategorien von Netzwerkkabeln. Je höher die Zahl, desto höher die Geschwindigkeit, die das Kabel maximal unterstützt. Der Stecker ist bei allen drei gleich: RJ45. Sie schließen sie also an dieselben Geräte an und können sie gemischt verwenden.",
      },
      { type: "h", text: "Die Unterschiede im Überblick" },
      {
        type: "ul",
        items: [
          "CAT6: bis 1000 Mbps. Flach, in Schwarz oder Weiß.",
          "CAT7: bis 10 Gbps. Flach, in Schwarz.",
          "CAT8: bis 40 Gbps. Flach oder rund, in Schwarz.",
        ],
      },
      {
        type: "p",
        text: "Alle drei gibt es in Längen von 0,5 bis 30 Meter.",
      },
      { type: "h", text: "CAT6 und 10 Gbps" },
      { type: "p", text: CAT6_10G_STANDARD },
      {
        type: "p",
        text: `${CAT6_10G_UNSERE_KABEL} Möchten Sie sicher mehr als 1 Gbps, wählen Sie CAT7 oder CAT8.`,
      },
      { type: "h", text: "Was merken Sie davon?" },
      {
        type: "p",
        text: "Ein Netzwerk ist so schnell wie sein langsamstes Glied. Das ist meist Ihr Internettarif, Ihr Modem oder das Gerät selbst und nicht das Kabel. Haben Sie einen Tarif bis 1 Gbps, ist ein CAT6-Kabel nicht der begrenzende Faktor. Ein CAT8-Kabel ändert daran nichts.",
      },
      {
        type: "p",
        text: "Die höheren Kategorien werden interessant, wenn Ihre Geräte mehr als 1 Gbps schaffen, zum Beispiel ein Router, Switch oder PC mit einem schnelleren Netzwerkanschluss. Auch dann gilt: Die hohe Geschwindigkeit erreichen Sie nur, wenn die Geräte an beiden Enden des Kabels sie unterstützen.",
      },
      { type: "h", text: "Wann wählen Sie welches Kabel?" },
      {
        type: "ul",
        items: [
          "CAT6: Internet, Streaming, Gaming und Homeoffice in einem Netzwerk bis 1 Gbps. Auch die richtige Wahl, wenn Sie ein weißes Kabel möchten.",
          "CAT7: Sie möchten Reserve über 1 Gbps hinaus, oder Sie verlegen das Kabel fest und wollen es lange liegen lassen.",
          "CAT8: Sie möchten das schnellste Kabel oder ein rundes Kabel.",
        ],
      },
      { type: "h", text: "Kann man Kategorien mischen?" },
      {
        type: "p",
        text: "Ja. Weil der Stecker gleich ist, können Sie ein CAT6-Kabel zum Fernseher und ein CAT8-Kabel zum PC verlegen. Jede Verbindung läuft mit der Geschwindigkeit, die das Kabel und die Geräte an beiden Enden schaffen.",
      },
      { type: "h", text: "Ein häufiger Irrtum" },
      {
        type: "p",
        text: "„Mit einem CAT8-Kabel wird mein WLAN schneller.“ Das stimmt nicht. Ein Netzwerkkabel ersetzt das WLAN für das eine Gerät, das Sie damit anschließen. Dieses Gerät bekommt eine feste, stabile Verbindung. Für die Geräte, die im WLAN bleiben, ändert sich nichts.",
      },
      { type: "link", text: "Alle Netzwerkkabel ansehen", href: "/categories/netwerkkabels" },
      { type: "link", text: "CAT6-Kabel ansehen", href: "/categories/cat6", variant: "secondary" },
      {
        type: "link",
        text: "CAT8-Kabel ansehen",
        href: "/categories/cat8",
        variant: "secondary",
      },
    ],
  },

  "netwerkkabel-verlengen": {
    title: "Netzwerkkabel verlängern: So funktioniert eine Kupplung",
    description:
      "Netzwerkkabel zu kurz? Mit einer RJ45-Kupplung verbinden Sie zwei Kabel. So geht es, und das ist der Unterschied zwischen 1 auf 1 und 1 auf 2.",
    blocks: [
      {
        type: "p",
        text: "Ihr Internetkabel ist etwas zu kurz, oder der Fernseher steht jetzt auf der anderen Seite des Zimmers. Dann haben Sie zwei Möglichkeiten: ein längeres Kabel verlegen oder das vorhandene Kabel mit einer Kupplung verlängern. Letzteres ist schnell erledigt: einstecken, einrasten lassen, fertig.",
      },
      { type: "h", text: "So verlängern Sie ein Netzwerkkabel" },
      {
        type: "ul",
        items: [
          "Stecken Sie das vorhandene Kabel in die eine Seite der Kupplung, bis es fest einrastet.",
          "Stecken Sie ein zweites Netzwerkkabel in die andere Seite.",
          "Schließen Sie das freie Ende des zweiten Kabels an Ihr Gerät an.",
        ],
      },
      {
        type: "p",
        text: "Danach haben Sie eine längere Verbindung. Sie brauchen dafür weder Stromversorgung noch Software.",
      },
      { type: "h", text: "Was brauchen Sie?" },
      {
        type: "ul",
        items: [
          "Eine RJ45-Kupplung 1 auf 1.",
          "Ein zweites Netzwerkkabel für das fehlende Stück.",
        ],
      },
      {
        type: "p",
        text: "Unsere Kupplungen sind kompakt und schwarz und werden im Set mit 2 Stück geliefert. Das ist praktisch für eine zweite Stelle im Haus oder als Reserve. Sie sind für Standard-Netzwerkkabel mit RJ45 ausgelegt; alle unsere CAT6-, CAT7- und CAT8-Kabel passen hinein.",
      },
      { type: "h", text: "1 auf 1 oder 1 auf 2?" },
      {
        type: "p",
        text: "Zum Verlängern brauchen Sie die Kupplung 1 auf 1: Sie verbindet zwei Kabel miteinander. Die Kupplung 1 auf 2 ist für das Kabelmanagement gedacht. Sie ist kein Netzwerk-Switch und macht aus einem Internetanschluss keine zwei gleichzeitigen Internetverbindungen. Möchten Sie zwei Geräte gleichzeitig an einem Anschluss betreiben, brauchen Sie einen Netzwerk-Switch.",
      },
      { type: "h", text: "Verlängern oder ein längeres Kabel?" },
      {
        type: "ul",
        items: [
          "Verlängern ist praktisch, wenn das erste Kabel schon fest verlegt ist und nur das letzte Stück fehlt.",
          `Ein neues, längeres Kabel ist die sauberere Lösung, wenn Sie die Strecke ohnehin neu verlegen: ein Kabel, ohne Zwischenstück. Unsere Kabel gibt es in den Längen ${LAENGEN}.`,
        ],
      },
      { type: "h", text: "Drei Tipps" },
      {
        type: "ul",
        items: [
          "Legen Sie die Kupplung an eine gut erreichbare Stelle, zum Beispiel hinter das TV-Möbel oder in den Schrank mit dem Modem.",
          "Nehmen Sie das zweite Kabel etwas länger als nötig, damit kein Zug auf die Stecker kommt.",
          "Verwenden Sie für die Verlängerung möglichst dieselbe Kategorie wie beim ersten Kabel. Die Verbindung läuft mit der Geschwindigkeit des langsamsten Kabels.",
        ],
      },
      { type: "link", text: "Kupplungen ansehen", href: "/categories/rj45-koppelstukken" },
      {
        type: "link",
        text: "Alle Netzwerkkabel",
        href: "/categories/netwerkkabels",
        variant: "secondary",
      },
    ],
  },

  "platte-of-ronde-netwerkkabel": {
    title: "Flaches oder rundes Netzwerkkabel: Was passt zu Ihnen?",
    description:
      "Flach oder rund: Die Geschwindigkeit ist bei unseren Kabeln gleich. Wann ein flaches Netzwerkkabel passt, wann ein rundes und wie Sie es sauber verlegen.",
    blocks: [
      {
        type: "p",
        text: "Netzwerkkabel gibt es in zwei Formen: flach und rund. Für die Geschwindigkeit macht das bei unseren Kabeln keinen Unterschied. Die Wahl hängt davon ab, wo das Kabel liegen soll.",
      },
      { type: "h", text: "Was ist der Unterschied?" },
      {
        type: "ul",
        items: [
          "Flach: dünn und biegsam. Das Kabel liegt eng an Fußleiste oder Wand an und lässt sich leicht um Ecken führen.",
          "Rund: die klassische Ausführung, für einen festen Platz an Schreibtisch, Router, Switch oder anderen Netzwerkgeräten.",
        ],
      },
      {
        type: "p",
        text: "Der Stecker ist bei beiden gleich: RJ45. Flache und runde Kabel passen also an dieselben Modems, Router, Switches, PCs, Laptops, Smart-TVs, Spielkonsolen und Access Points.",
      },
      { type: "h", text: "Ist ein flaches Kabel genauso schnell wie ein rundes?" },
      {
        type: "p",
        text: "Bei unseren Kabeln ja. Die Kategorie bestimmt die Höchstgeschwindigkeit, nicht die Form. Unser flaches und unser rundes CAT8-Kabel unterstützen beide bis zu 40 Gbps. Diese Geschwindigkeit erreichen Sie nur, wenn Modem, Router, Switch und das angeschlossene Gerät sie ebenfalls unterstützen.",
      },
      { type: "h", text: "Wann wählen Sie flach?" },
      {
        type: "ul",
        items: [
          "Sie möchten das Kabel unauffällig an einer Fußleiste oder Wand verlegen.",
          "Das Kabel verläuft hinter einem Schreibtisch oder Möbelstück oder durch einen Kabelkanal.",
          "Sie möchten ein weißes Kabel an einer weißen Fußleiste oder einem weißen Türrahmen: Das flache CAT6-Kabel gibt es in Weiß und in Schwarz.",
          "Sie möchten zwischen CAT6, CAT7 und CAT8 wählen: Alle drei gibt es als flaches Kabel.",
        ],
      },
      { type: "h", text: "Wann wählen Sie rund?" },
      {
        type: "ul",
        items: [
          "Das Kabel bekommt einen festen Platz an Schreibtisch, Router oder Switch.",
          "Sie verbinden Netzwerkgeräte, die nah beieinander stehen, zum Beispiel einen Router mit einem Switch oder einem Access Point.",
          "Sie möchten CAT8: Das runde Kabel gibt es in CAT8, in Schwarz.",
        ],
      },
      { type: "h", text: "Welche Kategorien und Farben gibt es?" },
      {
        type: "ul",
        items: [
          "CAT6: bis 1000 Mbps. Flach, in Schwarz oder Weiß.",
          "CAT7: bis 10 Gbps. Flach, in Schwarz.",
          "CAT8: bis 40 Gbps. Flach oder rund, in Schwarz.",
        ],
      },
      {
        type: "p",
        text: `Alle Ausführungen gibt es in den Längen ${LAENGEN}.`,
      },
      { type: "h", text: "So verlegen Sie das Kabel sauber" },
      {
        type: "ul",
        items: [
          "Messen Sie den Weg, den das Kabel tatsächlich nimmt, also an der Fußleiste entlang und um die Ecke, und nehmen Sie die nächstgrößere Länge.",
          "Vermeiden Sie scharfe Knicke und achten Sie darauf, dass das Kabel nirgends eingeklemmt wird.",
          "Lassen Sie das Kabel nicht dauerhaft unter einer Tür oder unter schweren Möbeln liegen.",
          "Achten Sie darauf, dass kein Zug auf die Stecker kommt.",
          "Die Kabel sind für den Innenbereich bestimmt.",
        ],
      },
      { type: "link", text: "Flache Netzwerkkabel ansehen", href: "/categories/platte-netwerkkabels" },
      { type: "link", text: "CAT8-Kabel ansehen", href: "/categories/cat8", variant: "secondary" },
    ],
  },

  "displayport-naar-hdmi-kabel-of-adapter": {
    title: "DisplayPort auf HDMI: Kabel oder Adapter?",
    description:
      "PC oder Laptop mit DisplayPort, Monitor mit HDMI: Kabel, kompakter Adapter oder Adapterkabel? Die Unterschiede und worauf Sie achten sollten.",
    blocks: [
      {
        type: "p",
        text: "Ihr PC, Ihr Laptop oder Ihre Grafikkarte hat einen DisplayPort-Ausgang, und Ihr Monitor, Fernseher oder Beamer hat HDMI. Die Verbindung ist auf drei Arten möglich: mit einem Kabel, mit einem kompakten Adapter oder mit einem Adapterkabel. Alle drei sind Plug & Play: Sie müssen meist keine Software installieren.",
      },
      { type: "h", text: "Die drei Möglichkeiten" },
      {
        type: "ul",
        items: [
          "Kabel: DisplayPort-Stecker auf HDMI-Stecker. Ein Kabel vom PC zum Monitor.",
          "Kompakter Adapter: DisplayPort-Stecker auf HDMI-Buchse. Ein kleines Zwischenstück, in das Sie Ihr eigenes HDMI-Kabel stecken.",
          "Adapterkabel: dieselben Anschlüsse wie beim Adapter, mit einem kurzen, flexiblen Stück Kabel dazwischen.",
        ],
      },
      { type: "h", text: "Wann wählen Sie ein Kabel?" },
      {
        type: "p",
        text: "Wählen Sie ein Kabel, wenn Sie noch kein HDMI-Kabel haben oder am liebsten ein einziges Kabel ohne lose Zwischenstücke verwenden. Die DisplayPort-Seite kommt in den PC oder Laptop, die HDMI-Seite in den Monitor. Die Kabel gibt es in 1, 1,8, 2 und 3 Metern Länge.",
      },
      { type: "h", text: "Wann wählen Sie einen Adapter?" },
      {
        type: "p",
        text: "Wählen Sie einen Adapter, wenn Sie schon ein HDMI-Kabel haben, zum Beispiel eines, das bereits zum Fernseher oder Beamer führt. Bei einem Adapter brauchen Sie immer ein separates HDMI-Kabel.",
      },
      {
        type: "ul",
        items: [
          "Der kompakte Adapter ist ein einziges kleines Gehäuse.",
          "Das Adapterkabel ist flexibel. Dadurch wird der Anschluss Ihres PCs oder Laptops weniger belastet.",
        ],
      },
      { type: "h", text: "Achten Sie auf die Richtung" },
      {
        type: "p",
        text: "Ein DisplayPort-auf-HDMI-Kabel oder ein entsprechender Adapter funktioniert nur in eine Richtung: von einer DisplayPort-Quelle zu einem HDMI-Monitor. Möchten Sie es umgekehrt, also eine HDMI-Quelle an einem DisplayPort-Monitor, brauchen Sie ein HDMI-auf-DisplayPort-Kabel oder einen aktiven Adapter. Das aktive Kabel und das aktive Adapterkabel werden über USB mit Strom versorgt.",
      },
      { type: "h", text: "Auflösung und Hertz" },
      {
        type: "p",
        text: "Bei jedem Produkt stehen die maximale Auflösung und Bildwiederholrate. Die Kabel gibt es für 4K 30Hz, 4K 60Hz, 4K 120Hz und 8K 60Hz. Den kompakten Adapter gibt es für 4K 30Hz und 4K 60Hz, das Adapterkabel für 4K 30Hz, 4K 60Hz und 8K 60Hz.",
      },
      {
        type: "p",
        text: "Sie erreichen die Auflösung nur, wenn Quelle, Monitor und Einstellungen sie unterstützen. Bei einem Adapter muss auch Ihr HDMI-Kabel dafür geeignet sein.",
      },
      { type: "h", text: "Bild und Ton" },
      {
        type: "p",
        text: "Über HDMI gelangen Bild und Ton zusammen zum Monitor, wenn beide Geräte das unterstützen.",
      },
      { type: "h", text: "Passt es an Ihren PC oder Laptop?" },
      {
        type: "p",
        text: "Diese Kabel und Adapter haben einen normalen DisplayPort-Stecker. Er passt nicht in einen USB-C- oder Mini-DisplayPort-Anschluss. Hat Ihr Laptop Mini DisplayPort, die kleine Variante, gibt es dafür eigene Kabel und Adapter.",
      },
      { type: "link", text: "DisplayPort auf HDMI ansehen", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "Mini DisplayPort ansehen",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "4k-30hz-of-60hz-displayport-naar-hdmi": {
    title: "4K mit 30Hz oder 60Hz: Welches DisplayPort-auf-HDMI-Kabel?",
    description:
      "4K 30Hz und 4K 60Hz haben dieselbe Auflösung, aber unterschiedlich viele Bilder pro Sekunde. Was Sie davon merken und welches Kabel passt.",
    blocks: [
      {
        type: "p",
        text: "Auf einem DisplayPort-auf-HDMI-Kabel steht zum Beispiel 4K 30Hz oder 4K 60Hz. Die Auflösung ist gleich: 4K. Der Unterschied liegt in der Hertzzahl.",
      },
      { type: "h", text: "Was bedeutet Hertz?" },
      {
        type: "p",
        text: "Hertz (Hz) ist die Anzahl der Bilder pro Sekunde, die Ihr Monitor zeigt. Bei 30Hz sind es 30, bei 60Hz sind es 60. Je mehr Bilder pro Sekunde, desto flüssiger wirken bewegte Bilder.",
      },
      { type: "h", text: "Welchen Unterschied merken Sie?" },
      {
        type: "p",
        text: "Mit 60Hz laufen Mausbewegungen, Sport und Spiele flüssiger als mit 30Hz. Bei einem stehenden Bild, etwa einer Folie in einer Präsentation, sehen Sie keinen Unterschied: Das Bild ist genauso scharf.",
      },
      { type: "h", text: "Wann wählen Sie 60Hz?" },
      {
        type: "ul",
        items: [
          "Sie arbeiten den ganzen Tag mit Maus und Tastatur am Monitor.",
          "Sie schauen Sport oder spielen Games.",
          "Ihr Monitor und Ihr PC oder Laptop unterstützen 4K 60Hz, und Sie möchten das auch nutzen.",
        ],
      },
      { type: "h", text: "Die ganze Kette zählt" },
      {
        type: "p",
        text: "4K 60Hz erreichen Sie nur, wenn Quelle, Kabel oder Adapter, Monitor und Einstellungen es alle unterstützen. Verwenden Sie einen Adapter mit separatem HDMI-Kabel, muss auch dieses HDMI-Kabel dafür geeignet sein.",
      },
      {
        type: "p",
        text: "Das schwächste Glied bestimmt das Bild. Ein 4K-30Hz-Kabel begrenzt einen 4K-60Hz-Monitor auf 30 Bilder pro Sekunde. Ein Kabel für eine höhere Auflösung funktioniert auch an einem Monitor mit niedrigerer Auflösung.",
      },
      { type: "h", text: "Welche Ausführungen gibt es?" },
      {
        type: "ul",
        items: [
          "Kabel 4K 30Hz: 1,8 und 3 Meter.",
          "Kabel 4K 60Hz: 1,8 und 3 Meter.",
          "Kabel 4K 120Hz und 8K 60Hz: 1, 2 und 3 Meter, mit robustem, flexiblem Nylonmantel.",
          "Kompakter Adapter: 4K 30Hz oder 4K 60Hz.",
          "Adapterkabel: 4K 30Hz, 4K 60Hz oder 8K 60Hz.",
        ],
      },
      { type: "h", text: "Sie sind unsicher?" },
      {
        type: "p",
        text: "Sehen Sie in den technischen Daten von Monitor und PC oder Laptop nach, welche Auflösung und Bildwiederholrate sie unterstützen. Wenn Sie nicht sicher sind, bietet 4K 60Hz mehr Spielraum: Dieses Kabel funktioniert auch an einem Monitor, der weniger schafft.",
      },
      { type: "h", text: "Und die Richtung?" },
      {
        type: "p",
        text: "Alle Ausführungen funktionieren von einer DisplayPort-Quelle zu einem HDMI-Monitor, nicht umgekehrt. Für eine HDMI-Quelle an einem DisplayPort-Monitor gibt es ein aktives HDMI-auf-DisplayPort-Kabel oder -Adapterkabel mit USB-Stromversorgung, bis 4K 60Hz.",
      },
      { type: "link", text: "DisplayPort auf HDMI ansehen", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "Alle DisplayPort-Kabel",
        href: "/categories/displayport",
        variant: "secondary",
      },
    ],
  },

  "laptop-aansluiten-op-tv-of-monitor": {
    title: "Laptop oder PC mit DisplayPort an Fernseher oder Monitor anschließen",
    description:
      "Laptop oder PC mit DisplayPort oder Mini DisplayPort? So wählen Sie das Kabel oder den Adapter für Fernseher, Monitor oder Beamer mit HDMI oder VGA.",
    blocks: [
      {
        type: "p",
        text: "Ein zweiter Monitor, eine Präsentation über den Beamer oder ein Film auf dem Fernseher: Mit einem Kabel oder Adapter schließen Sie Ihren Laptop oder PC an. Dieser Ratgeber gilt für Laptops und PCs mit DisplayPort- oder Mini-DisplayPort-Ausgang. Hat Ihr Gerät nur einen HDMI- oder USB-C-Ausgang, brauchen Sie ein anderes Kabel.",
      },
      { type: "h", text: "Schritt 1: Welchen Ausgang hat Ihr Laptop oder PC?" },
      {
        type: "ul",
        items: [
          "DisplayPort: an vielen PCs und Grafikkarten, an Dockingstationen und an einem Teil der Laptops.",
          "Mini DisplayPort: die kleine Variante von DisplayPort. Ein normaler DisplayPort-Stecker passt nicht hinein.",
        ],
      },
      {
        type: "p",
        text: "Achtung: Mini DisplayPort ist nicht dasselbe wie USB-C. Sehen Sie sich den Anschluss genau an, bevor Sie bestellen. Die Kabel und Adapter in diesem Ratgeber passen nicht in einen USB-C-Anschluss.",
      },
      { type: "h", text: "Schritt 2: Welchen Eingang hat Ihr Bildschirm?" },
      {
        type: "ul",
        items: [
          "HDMI: der Anschluss an Fernsehern und an vielen Monitoren und Beamern.",
          "VGA: an älteren Monitoren und Beamern.",
        ],
      },
      { type: "h", text: "Schritt 3: Kabel oder Adapter wählen" },
      {
        type: "ul",
        items: [
          "DisplayPort auf HDMI, ohne lose Teile: ein Kabel mit DisplayPort am einen und HDMI am anderen Ende. Für 4K 60Hz wählen Sie 1,8 oder 3 Meter, für 4K 30Hz gibt es ein 3 Meter langes Kabel.",
          "DisplayPort auf HDMI mit Ihrem eigenen HDMI-Kabel: ein kompakter Adapter für 4K 60Hz oder ein Adapterkabel für 4K 30Hz.",
          "DisplayPort auf VGA: ein Adapterkabel für Full HD bei 60Hz. Sie brauchen dazu ein separates VGA-Kabel.",
          "Mini DisplayPort auf HDMI: ein Adapterkabel für 4K 30Hz. Sie verwenden es zusammen mit Ihrem eigenen HDMI-Kabel.",
        ],
      },
      { type: "h", text: "Kabel oder Adapter: Was ist praktischer?" },
      {
        type: "p",
        text: "Mit einem Kabel ist alles in einem Schritt erledigt: DisplayPort in den Laptop oder PC, HDMI in den Bildschirm. Ein Adapter ist praktisch, wenn Sie schon ein HDMI-Kabel haben oder wenn ein fest installiertes HDMI-Kabel vom Beamer oder aus dem Schreibtisch kommt. Das Adapterkabel hat ein kurzes, flexibles Stück Kabel. Dadurch wird der Anschluss Ihres Laptops weniger belastet als bei einem starren Adapter.",
      },
      { type: "h", text: "4K 30Hz oder 4K 60Hz?" },
      {
        type: "p",
        text: "Bei 60Hz bekommt Ihr Bildschirm doppelt so viele Bilder pro Sekunde wie bei 30Hz. Mausbewegungen, Sport und Spiele laufen dann flüssiger. 4K 60Hz erreichen Sie nur, wenn Laptop oder PC, Bildschirm und Einstellungen das ebenfalls unterstützen. Verwenden Sie einen Adapter, gilt das auch für Ihr HDMI-Kabel.",
      },
      { type: "h", text: "So schließen Sie es an" },
      {
        type: "ul",
        items: [
          "Stecken Sie das Kabel oder den Adapter in den Ausgang Ihres Laptops oder PCs.",
          "Schließen Sie das andere Ende an Ihren Bildschirm an. Bei einem Adapter verwenden Sie dafür Ihr eigenes HDMI- oder VGA-Kabel.",
          "Wählen Sie am Bildschirm den Eingang, in dem das Kabel steckt.",
        ],
      },
      {
        type: "p",
        text: "Die Kabel und Adapter sind Plug & Play: Sie müssen meist keine Software oder Treiber installieren.",
      },
      { type: "h", text: "Wird auch der Ton übertragen?" },
      {
        type: "p",
        text: "Über HDMI kann der Ton mit zum Bildschirm übertragen werden, wenn beide Geräte das unterstützen. VGA überträgt nur das Bild. Der Ton kommt dann aus Ihrem Laptop, Ihrem PC oder aus separaten Lautsprechern.",
      },
      { type: "h", text: "Achten Sie auf die Richtung" },
      {
        type: "p",
        text: "Alle diese Kabel und Adapter funktionieren nur in eine Richtung: vom Laptop oder PC zum Bildschirm. Eine Spielkonsole oder einen Laptop mit HDMI-Ausgang können Sie damit nicht an einen Monitor anschließen, der nur DisplayPort hat.",
      },
      { type: "link", text: "DisplayPort-Kabel ansehen", href: "/categories/displayport" },
      {
        type: "link",
        text: "Mini DisplayPort ansehen",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "mini-displayport-naar-hdmi-waar-op-letten": {
    title: "Mini DisplayPort auf HDMI: Worauf sollten Sie achten?",
    description:
      "Mini DisplayPort auf HDMI: Prüfen Sie zuerst Ihren Anschluss, wählen Sie Kabel oder Adapterkabel und achten Sie auf 4K 30Hz oder 4K 60Hz.",
    blocks: [
      {
        type: "p",
        text: "Mit einem Mini-DisplayPort-auf-HDMI-Kabel oder -Adapterkabel schließen Sie einen Laptop, PC oder Mac mit Mini DisplayPort an einen Monitor, Fernseher oder Beamer mit HDMI an. Fünf Punkte, auf die Sie vor der Bestellung achten sollten.",
      },
      { type: "h", text: "1. Haben Sie wirklich Mini DisplayPort?" },
      {
        type: "p",
        text: "Mini DisplayPort ist die kleine Variante von DisplayPort. Der Stecker passt nicht in einen normalen DisplayPort-Anschluss und umgekehrt auch nicht. Es ist auch kein USB-C. Prüfen Sie deshalb, welchen Ausgang Ihr Laptop oder PC hat.",
      },
      { type: "h", text: "2. Kabel oder Adapterkabel?" },
      {
        type: "ul",
        items: [
          "Kabel: direkt vom Laptop zum Bildschirm. Die Kabel gibt es in 1,8 und 3 Metern Länge.",
          "Adapterkabel: mit einem HDMI-Anschluss (Mini-DisplayPort-Stecker auf HDMI-Buchse). Sie stecken ein separates HDMI-Kabel hinein. Praktisch, wenn Sie schon ein HDMI-Kabel haben.",
        ],
      },
      { type: "h", text: "3. 4K 30Hz oder 4K 60Hz?" },
      {
        type: "p",
        text: "Die Auflösung ist bei beiden 4K. Der Unterschied ist die Anzahl der Bilder pro Sekunde: 30 oder 60. Mit 60Hz laufen Mausbewegungen, Sport und Spiele flüssiger. Das Adapterkabel für 4K 60Hz hat einen robusten, flexiblen Nylonmantel.",
      },
      {
        type: "p",
        text: "4K 30Hz oder 4K 60Hz erreichen Sie nur, wenn Ihr Gerät, Ihr Bildschirm und Ihr HDMI-Kabel es unterstützen.",
      },
      { type: "h", text: "4. Es funktioniert nur in eine Richtung" },
      {
        type: "p",
        text: "Das Signal läuft von Mini DisplayPort zu HDMI, nicht umgekehrt. Sie können damit also keine HDMI-Quelle an einen Monitor mit Mini DisplayPort anschließen.",
      },
      { type: "h", text: "5. Bild und Ton" },
      {
        type: "p",
        text: "Die Kabel und Adapter sind für Bild und Ton geeignet, wenn Ihr Gerät Audio über Mini DisplayPort unterstützt.",
      },
      { type: "h", text: "So schließen Sie es an" },
      {
        type: "ul",
        items: [
          "Stecken Sie den Mini-DisplayPort-Stecker in Ihren Laptop oder PC.",
          "Schließen Sie die HDMI-Seite an Ihren Bildschirm an. Beim Adapterkabel verwenden Sie dafür ein separates HDMI-Kabel.",
          "Wählen Sie am Bildschirm den richtigen HDMI-Eingang.",
        ],
      },
      {
        type: "p",
        text: "Sie brauchen keinen Treiber und keine Software.",
      },
      { type: "h", text: "Monitor mit DisplayPort?" },
      {
        type: "p",
        text: "Hat Ihr Monitor einen DisplayPort-Eingang, gibt es dafür ein Mini-DisplayPort-auf-DisplayPort-Kabel mit 1, 2 oder 3 Metern Länge.",
      },
      { type: "link", text: "Mini DisplayPort ansehen", href: "/categories/mini-displayport" },
      {
        type: "link",
        text: "Alle DisplayPort-Kabel",
        href: "/categories/displayport",
        variant: "secondary",
      },
    ],
  },

  "displayport-naar-vga-oude-monitor-of-beamer": {
    title: "Alten Monitor oder Beamer anschließen: DisplayPort auf VGA",
    description:
      "Älteren Monitor oder Beamer mit VGA an PC oder Laptop mit DisplayPort anschließen: was Sie brauchen, wie es geht und was VGA nicht kann.",
    blocks: [
      {
        type: "p",
        text: "Sie haben einen älteren Monitor oder einen Beamer, der nur einen VGA-Anschluss hat, und einen PC, Laptop oder eine Grafikkarte mit DisplayPort. Mit einem DisplayPort-auf-VGA-Adapterkabel können Sie das Gerät weiter nutzen, ohne ein neues zu kaufen.",
      },
      { type: "h", text: "Was brauchen Sie?" },
      {
        type: "ul",
        items: [
          "Ein DisplayPort-auf-VGA-Adapterkabel: DisplayPort-Stecker auf VGA-Buchse, ca. 0,15 Meter lang.",
          "Ein separates VGA-Kabel zwischen Adapter und Monitor oder Beamer. Es wird nicht mitgeliefert.",
        ],
      },
      {
        type: "p",
        text: "Das Adapterkabel ist kompakt und schwarz und auch mit robustem, flexiblem Nylonmantel erhältlich. An einem Ende sitzt der DisplayPort-Stecker für Ihren PC oder Laptop, am anderen Ende der VGA-Anschluss, in den Sie das VGA-Kabel Ihres Monitors stecken. Die Entfernung zum Monitor überbrücken Sie also mit Ihrem eigenen VGA-Kabel.",
      },
      { type: "h", text: "So schließen Sie es an" },
      {
        type: "ul",
        items: [
          "Stecken Sie den DisplayPort-Stecker in PC, Laptop oder Grafikkarte.",
          "Schließen Sie das VGA-Kabel Ihres Monitors oder Beamers an den Adapter an.",
          "Wählen Sie am Monitor oder Beamer den VGA-Eingang.",
        ],
      },
      {
        type: "p",
        text: "Der Adapter ist Plug & Play: Sie brauchen weder Software noch Treiber.",
      },
      { type: "h", text: "Welche Bildqualität bekommen Sie?" },
      {
        type: "p",
        text: "Der Adapter unterstützt Full HD 1080p bei 60Hz. Das erreichen Sie, wenn Ihr Gerät, Ihr Monitor und Ihr VGA-Kabel es ebenfalls unterstützen.",
      },
      { type: "h", text: "Und der Ton?" },
      {
        type: "p",
        text: "VGA überträgt nur das Bild, keinen Ton. Der Ton kommt aus Ihrem Computer, Ihrem Laptop oder aus separaten Lautsprechern. Denken Sie daran, wenn Sie eine Präsentation mit Video zeigen.",
      },
      { type: "h", text: "Achten Sie auf die Richtung" },
      {
        type: "p",
        text: "Der Adapter funktioniert nur von DisplayPort zu VGA. Eine VGA-Quelle können Sie damit nicht an einen DisplayPort-Monitor anschließen. Es ist auch kein HDMI-, USB-C- oder Mini-DisplayPort-Adapter.",
      },
      { type: "h", text: "Wann ist das praktisch?" },
      {
        type: "ul",
        items: [
          "Ein alter VGA-Monitor als zusätzlicher Monitor am Arbeitsplatz.",
          "Eine Präsentation über einen VGA-Beamer.",
          "Ein Monitor, den Sie noch haben und mit einem modernen PC oder einer modernen Grafikkarte weiterverwenden möchten.",
        ],
      },
      { type: "h", text: "Hat Ihr Monitor auch HDMI?" },
      {
        type: "p",
        text: "Dann ist DisplayPort auf HDMI die bessere Wahl: Über HDMI gelangen Bild und Ton zusammen zum Monitor, wenn beide Geräte das unterstützen. Die DisplayPort-auf-HDMI-Kabel und -Adapter gibt es ab 4K 30Hz.",
      },
      { type: "link", text: "DisplayPort-Kabel ansehen", href: "/categories/displayport" },
      {
        type: "link",
        text: "DisplayPort auf HDMI ansehen",
        href: "/categories/displayport-naar-hdmi",
        variant: "secondary",
      },
    ],
  },

  "wifi-of-kabel": {
    title: "WLAN oder Kabel für Gaming, Streaming und Homeoffice?",
    description:
      "WLAN ist bequem, ein Netzwerkkabel fest und stabil. Lesen Sie, für welche Geräte sich ein Kabel lohnt und welches Kabel Sie dann wählen.",
    blocks: [
      {
        type: "p",
        text: "WLAN ist bequem: keine Kabel, und Sie können überall sitzen. Ein Netzwerkkabel gibt einem einzelnen Gerät eine feste, stabile Verbindung. Für welche Geräte lohnt sich ein Kabel?",
      },
      { type: "h", text: "Was ist der Unterschied?" },
      {
        type: "ul",
        items: [
          "WLAN: kabellos. Praktisch für Geräte, die Sie mitnehmen, wie Smartphone, Tablet und Laptop.",
          "Kabel: eine direkte Verbindung zwischen Ihrem Modem oder Router und einem einzelnen Gerät. Dieses Gerät ist dann nicht mehr auf das WLAN angewiesen.",
        ],
      },
      { type: "h", text: "Gaming" },
      {
        type: "p",
        text: "Eine Spielkonsole oder ein Gaming-PC hat meist einen festen Platz. Ist ein Netzwerkanschluss vorhanden, schließen Sie das Gerät mit einem Kabel direkt an das Modem oder den Router an.",
      },
      { type: "h", text: "Streaming" },
      {
        type: "p",
        text: "Auch ein Smart-TV oder Mediaplayer hat einen festen Platz, oft in der Nähe des Modems. Mit einem Netzwerkkabel schließen Sie das Gerät direkt an. Ein flaches Kabel verlegen Sie unauffällig an der Fußleiste oder hinter dem TV-Möbel.",
      },
      { type: "h", text: "Homeoffice" },
      {
        type: "p",
        text: "Arbeiten Sie zu Hause an einem festen Schreibtisch, können Sie Ihren PC oder Laptop mit einem Netzwerkkabel anschließen. Voraussetzung ist, dass das Gerät einen RJ45-Netzwerkanschluss hat.",
      },
      { type: "h", text: "Wann reicht WLAN völlig aus?" },
      {
        type: "ul",
        items: [
          "Für Smartphones und Tablets: Sie haben meist keinen Netzwerkanschluss.",
          "Für Geräte, die Sie im Haus an wechselnden Orten nutzen.",
          "An Stellen, an denen Sie kein Kabel verlegen können oder möchten.",
        ],
      },
      {
        type: "p",
        text: "Sie müssen sich nicht entscheiden. Beides funktioniert nebeneinander: ein Kabel für die Geräte mit festem Platz und WLAN für den Rest.",
      },
      { type: "h", text: "Welches Kabel wählen Sie?" },
      {
        type: "ul",
        items: [
          "CAT6: bis 1000 Mbps. Für Internet, Streaming, Gaming und Homeoffice.",
          "CAT7: bis 10 Gbps. Für alle, die mehr Reserve als 1 Gbps möchten.",
          "CAT8: bis 40 Gbps. Das schnellste Kabel in unserem Sortiment.",
        ],
      },
      {
        type: "p",
        text: `Messen Sie den Weg, den das Kabel nimmt, und nehmen Sie die nächstgrößere Länge. Die Kabel gibt es in den Längen ${LAENGEN}.`,
      },
      { type: "h", text: "Wird Ihr Internet mit einem Kabel schneller?" },
      {
        type: "p",
        text: "Ein Kabel macht Ihren Internettarif nicht schneller. Welche Geschwindigkeit Sie erreichen, hängt von Ihrem Tarif, Ihrem Modem oder Router und dem angeschlossenen Gerät ab. Das Kabel sorgt für eine feste Verbindung und ist mit der richtigen Kategorie nicht das schwächste Glied.",
      },
      { type: "link", text: "Alle Netzwerkkabel ansehen", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "Flache Netzwerkkabel ansehen",
        href: "/categories/platte-netwerkkabels",
        variant: "secondary",
      },
    ],
  },

  "displayport-naar-hdmi-geen-beeld": {
    title: "DisplayPort auf HDMI: kein Bild?",
    description:
      "Schwarzer Bildschirm oder „Kein Signal“ mit DisplayPort-auf-HDMI-Kabel oder Adapter? Sieben Punkte zum Prüfen, vom schnellen Check bis zu den Einstellungen.",
    blocks: [
      {
        type: "p",
        text: "Sie haben Ihren PC oder Laptop mit DisplayPort an einen HDMI-Monitor angeschlossen, aber er bleibt schwarz oder zeigt „Kein Signal“. Oft ist es nur eine Kleinigkeit. Gehen Sie die folgenden Punkte in dieser Reihenfolge durch und prüfen Sie nach jedem Schritt, ob ein Bild erscheint.",
      },
      { type: "h", text: "1. Ist am Monitor der richtige Eingang gewählt?" },
      {
        type: "p",
        text: "Ein Fernseher oder Monitor hat oft mehrere HDMI-Eingänge. Wählen Sie mit der Fernbedienung oder der Menütaste genau den Eingang, in dem das Kabel steckt, zum Beispiel HDMI 2.",
      },
      { type: "h", text: "2. Stimmt die Richtung?" },
      {
        type: "p",
        text: "Unsere DisplayPort-auf-HDMI-Kabel und -Adapter funktionieren nur in eine Richtung: von einer DisplayPort-Quelle zu einem HDMI-Monitor. Schließen Sie eine HDMI-Quelle an einen DisplayPort-Monitor an, bekommen Sie kein Bild. Dafür brauchen Sie ein HDMI-auf-DisplayPort-Kabel oder einen aktiven Adapter.",
      },
      { type: "h", text: "3. Verwenden Sie den richtigen Ausgang am PC?" },
      {
        type: "p",
        text: "Ein PC mit separater Grafikkarte hat manchmal auch Bildausgänge am Mainboard. Diese sind dann oft deaktiviert. Schließen Sie das Kabel direkt an die Grafikkarte an: Das sind meist die Anschlüsse, die an der Rückseite weiter unten und quer angeordnet sind.",
      },
      { type: "h", text: "4. Sitzen beide Stecker fest?" },
      {
        type: "ul",
        items: [
          "Ziehen Sie beide Enden ab und stecken Sie sie wieder fest ein.",
          "Verwenden Sie einen Adapter? Dann prüfen Sie auch Ihr eigenes HDMI-Kabel. Probieren Sie ein anderes HDMI-Kabel, falls Sie eines haben.",
          "Probieren Sie einen anderen HDMI-Eingang am Monitor.",
        ],
      },
      { type: "h", text: "5. Sendet Ihr Computer überhaupt ein Bild an diesen Monitor?" },
      {
        type: "p",
        text: "Drücken Sie in Windows die Windows-Taste und P. Wählen Sie „Duplizieren“, um dasselbe Bild auf beiden Monitoren zu sehen, oder „Erweitern“ für einen zusätzlichen Monitor. Ist „Nur PC-Bildschirm“ ausgewählt, bleibt der zweite Monitor schwarz.",
      },
      { type: "h", text: "6. Ist die Auflösung oder die Hertzzahl zu hoch?" },
      {
        type: "p",
        text: "Fällt das Bild aus oder flackert es, stellen Sie in den Anzeigeeinstellungen die Auflösung oder die Bildwiederholrate niedriger ein, zum Beispiel von 60Hz auf 30Hz. PC, Monitor und Kabel müssen die Einstellung alle drei unterstützen. Ein Kabel für 4K 30Hz schafft kein 4K 60Hz. Bei jedem Produkt stehen die maximale Auflösung und Bildwiederholrate.",
      },
      { type: "h", text: "7. Finden Sie heraus, an welchem Teil es liegt" },
      {
        type: "ul",
        items: [
          "Starten Sie Ihren Computer mit angeschlossenem Kabel neu.",
          "Schließen Sie einen anderen Monitor an dasselbe Kabel an.",
          "Schließen Sie einen anderen Computer an dasselbe Kabel an.",
          "Aktualisieren Sie die Software Ihrer Grafikkarte über die Website des Herstellers.",
        ],
      },
      {
        type: "p",
        text: "Funktioniert das Kabel an einem anderen Computer, liegt es am ersten Computer oder an den Einstellungen. Funktioniert es nirgends, ist wahrscheinlich das Kabel oder der Adapter das Problem. Haben Sie das Produkt bei uns gekauft, nehmen Sie bitte Kontakt mit uns auf.",
      },
      { type: "h", text: "Der Stecker passt nicht?" },
      {
        type: "p",
        text: "Dann hat Ihr Laptop vielleicht keinen normalen DisplayPort. Mini DisplayPort ist kleiner, und USB-C ist ein anderer Anschluss. Für Mini DisplayPort haben wir eigene Kabel und Adapter.",
      },
      { type: "link", text: "DisplayPort auf HDMI ansehen", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "Mini DisplayPort ansehen",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "maximale-lengte-netwerkkabel": {
    title: "Wie lang darf ein Netzwerkkabel sein?",
    description:
      "Laut Standard darf eine Netzwerkverbindung 100 Meter lang sein, bei hohen Geschwindigkeiten weniger. Je Kategorie, mit Tipps für längere Strecken.",
    blocks: [
      {
        type: "p",
        text: "Eine Netzwerkverbindung über Kupferkabel darf laut Standard maximal 100 Meter lang sein. Das gilt für die gesamte Strecke zwischen zwei Geräten, also vom Router bis zum PC, einschließlich aller Zwischenstücke. In einem normalen Haus erreichen Sie das fast nie.",
      },
      { type: "h", text: "Je schneller, desto kürzer" },
      {
        type: "p",
        text: "Bei 1 Gbps können Sie die vollen 100 Meter nutzen. Möchten Sie höhere Geschwindigkeiten, hängt die Entfernung von der Kategorie ab. Das sagt der Standard:",
      },
      {
        type: "ul",
        items: [
          "CAT6: 1 Gbps bis 100 Meter. 10 Gbps bis etwa 55 Meter, und weniger, wenn viele Kabel dicht nebeneinander liegen.",
          "CAT7: 10 Gbps bis 100 Meter.",
          "CAT8: 40 Gbps bis 30 Meter. Darüber läuft die Verbindung mit einer niedrigeren Geschwindigkeit.",
        ],
      },
      { type: "p", text: CAT6_10G_UNSERE_KABEL },
      { type: "h", text: "Wird Ihr Internet durch ein längeres Kabel langsamer?" },
      {
        type: "p",
        text: "Nicht spürbar, solange Sie unter der maximalen Länge bleiben. Ein 20 Meter langes Kabel bietet dieselbe Geschwindigkeit wie ein 2 Meter langes. Überschreiten Sie die Grenze, kann die Verbindung auf eine niedrigere Geschwindigkeit zurückfallen oder abbrechen.",
      },
      { type: "h", text: "Welche Länge brauchen Sie?" },
      {
        type: "ul",
        items: [
          "Messen Sie den Weg, den das Kabel tatsächlich nimmt: an der Fußleiste entlang, um die Ecke und nach oben zum Gerät.",
          "Nehmen Sie dann die nächstgrößere Länge, damit kein Zug auf die Stecker kommt.",
          "Nehmen Sie nicht viel mehr als nötig. Eine große Rolle überschüssiges Kabel ist vor allem im Weg.",
        ],
      },
      {
        type: "p",
        text: `Unsere Netzwerkkabel gibt es in den Längen ${LAENGEN}. Sie bleiben also alle deutlich unter den 100 Metern.`,
      },
      { type: "h", text: "Zwei Kabel verbinden" },
      {
        type: "p",
        text: "Mit einer RJ45-Kupplung machen Sie aus zwei Kabeln ein längeres. Zählen Sie die Längen dann zusammen: Gemeinsam dürfen sie die oben genannte maximale Länge nicht überschreiten. Die Verbindung läuft mit der Geschwindigkeit des langsamsten Kabels.",
      },
      { type: "h", text: "Weiter als 100 Meter?" },
      {
        type: "p",
        text: "Dann setzen Sie auf halber Strecke einen Netzwerk-Switch ein. Er gibt das Signal neu aus, sodass danach wieder maximal 100 Meter möglich sind. Eine Kupplung kann das nicht: Sie verbindet nur die Kabel. Für lange Strecken im Freien oder zwischen Gebäuden ist Glasfaser meist die bessere Wahl. Unsere Netzwerkkabel sind für den Innenbereich bestimmt.",
      },
      { type: "link", text: "Alle Netzwerkkabel ansehen", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "Kupplungen ansehen",
        href: "/categories/rj45-koppelstukken",
        variant: "secondary",
      },
    ],
  },

  "netwerkkabel-splitsen": {
    title: "Netzwerkkabel aufteilen: Geht das mit einer Kupplung?",
    description:
      "Zwei Geräte an einem Internetkabel? Eine Kupplung 1 auf 2 ergibt keine zwei Verbindungen. Was sie leistet und wann Sie einen Switch brauchen.",
    blocks: [
      {
        type: "p",
        text: "Im Zimmer liegt ein Internetkabel, Sie möchten daran aber einen Fernseher und eine Spielkonsole anschließen. Ein Verteiler scheint da naheliegend. Ein Netzwerkkabel funktioniert jedoch anders als eine Steckdosenleiste: Eine Verbindung lässt sich nicht einfach in zwei teilen.",
      },
      { type: "h", text: "Die kurze Antwort" },
      {
        type: "p",
        text: "Mit einer Kupplung 1 auf 2 können nicht zwei Geräte gleichzeitig über einen Anschluss das Internet nutzen. Möchten Sie das, brauchen Sie einen Netzwerk-Switch.",
      },
      { type: "h", text: "Warum funktioniert das Aufteilen nicht?" },
      {
        type: "p",
        text: "Ein Netzwerkanschluss kommuniziert mit einem Gerät am anderen Ende des Kabels. Eine Kupplung verbindet nur die Adern und regelt keinen Datenverkehr. Schließen Sie zwei Geräte gleichzeitig an, stören sie sich gegenseitig, und Sie bekommen keine zuverlässige Verbindung.",
      },
      { type: "h", text: "Wozu dient eine Kupplung 1 auf 2 dann?" },
      {
        type: "p",
        text: "Sie ist dafür gedacht, dass Kabel ordentlich eingesteckt bleiben können. Sie haben zum Beispiel einen Laptop und eine Spielkonsole am selben Platz und nutzen sie nie gleichzeitig am Kabel. Dann müssen Sie nicht jedes Mal hinter das Möbelstück kriechen. Die Kupplung braucht weder Stromversorgung noch Software.",
      },
      { type: "h", text: "Welche Lösung passt zu Ihnen?" },
      {
        type: "ul",
        items: [
          "Ihr Router steht in der Nähe und hat noch einen freien Anschluss: Verlegen Sie ein zweites Netzwerkkabel. Das ist die einfachste Lösung.",
          "Sie möchten zwei oder mehr Geräte gleichzeitig über ein Kabel online haben: Verwenden Sie einen Netzwerk-Switch.",
          "Ihr Kabel ist zu kurz: Verwenden Sie eine Kupplung 1 auf 1 und ein zweites Kabel.",
          "Sie möchten Kabel ordentlich eingesteckt lassen und nutzen immer nur ein Gerät: Dann passt eine Kupplung 1 auf 2.",
        ],
      },
      { type: "h", text: "So schließen Sie einen Switch an" },
      {
        type: "ul",
        items: [
          "Stecken Sie das Kabel, das von Ihrem Router kommt, in einen Anschluss des Switches.",
          "Schließen Sie jedes Gerät mit einem eigenen Netzwerkkabel an einen anderen Anschluss an.",
          "Versorgen Sie den Switch mit Strom. Ein einfacher Switch für zu Hause funktioniert meist ohne Einstellungen.",
        ],
      },
      {
        type: "p",
        text: "Die Geräte teilen sich die Geschwindigkeit dieses einen Kabels zum Router. Beim Surfen, Streamen und Spielen zu Hause ist das meist kein Problem. Switches gehören nicht zu unserem Sortiment, die Netzwerkkabel zum Anschließen schon.",
      },
      { type: "h", text: "Worauf Sie beim Kauf achten sollten" },
      {
        type: "p",
        text: "Kupplungen werden oft als Verteiler bezeichnet. Das Wort sagt nichts darüber aus, ob Sie zwei Verbindungen bekommen. Lesen Sie deshalb immer die Beschreibung. Bei uns steht es dabei: Die Kupplung 1 auf 2 ist kein Netzwerk-Switch. Sie erhalten sie im Set mit 2 Stück, in Schwarz.",
      },
      { type: "link", text: "Kupplungen ansehen", href: "/categories/rj45-koppelstukken" },
      { type: "link", text: "Alle Netzwerkkabel ansehen", href: "/categories/netwerkkabels", variant: "secondary" },
    ],
  },

  "cat6-snelheid": {
    title: "Wie schnell ist ein CAT6-Kabel?",
    description:
      "Unsere CAT6-Kabel schaffen bis zu 1000 Mbps. Was heißt das in der Praxis, warum ist es manchmal weniger und wann lohnt sich ein schnelleres Kabel?",
    blocks: [
      {
        type: "p",
        text: "Unsere CAT6-Kabel unterstützen Geschwindigkeiten bis 1000 Mbps. Das ist dasselbe wie 1 Gbps. Für Internet, Streaming, Gaming und Homeoffice reicht das in den meisten Haushalten gut aus.",
      },
      { type: "h", text: "Was sind 1000 Mbps in der Praxis?" },
      {
        type: "p",
        text: "Mbps steht für Megabit pro Sekunde. Dateigrößen werden in Megabyte angegeben, und ein Byte sind acht Bit. 1000 Mbps sind also auf dem Papier 125 Megabyte pro Sekunde. In der Praxis liegt der Wert etwas niedriger, weil ein Teil der Verbindung für die Steuerung des Datenverkehrs benötigt wird.",
      },
      { type: "h", text: "Geht es mit CAT6 auch schneller?" },
      { type: "p", text: CAT6_10G_STANDARD },
      { type: "p", text: CAT6_10G_UNSERE_KABEL },
      { type: "h", text: "Warum erreichen Sie manchmal weniger?" },
      {
        type: "ul",
        items: [
          "Ihr Internettarif liegt unter 1000 Mbps. Das Kabel macht Ihren Tarif nicht schneller.",
          "Ein Anschluss an Modem, Router, Switch oder Gerät schafft weniger. Manche Fernseher haben zum Beispiel einen Anschluss bis 100 Mbps.",
          "Der Server, von dem Sie herunterladen, bremst.",
          "Irgendwo auf der Strecke ist ein älteres oder beschädigtes Kabel im Einsatz.",
        ],
      },
      { type: "h", text: "Bleibt Ihre Verbindung bei 100 Mbps hängen?" },
      {
        type: "p",
        text: "Dann läuft eines der Glieder nicht mit voller Geschwindigkeit. Ein Netzwerkkabel enthält acht Adern. Für 1 Gbps werden alle benötigt, für 100 Mbps nur die Hälfte. Hat eine einzige Ader keinen guten Kontakt, fällt die Verbindung oft zurück. Stecken Sie beide Stecker neu ein, bis sie einrasten, und probieren Sie danach ein anderes Kabel und einen anderen Anschluss.",
      },
      { type: "h", text: "So prüfen Sie die Geschwindigkeit" },
      {
        type: "p",
        text: "Öffnen Sie in Windows die Einstellungen, wählen Sie „Netzwerk und Internet“ und danach „Ethernet“. Dort steht die Geschwindigkeit der Verbindung zwischen Ihrem PC und Ihrem Router. Das ist etwas anderes als ein Geschwindigkeitstest im Internet: Der misst auch Ihren Tarif und den Rest der Strecke.",
      },
      { type: "h", text: "Wann wählen Sie ein schnelleres Kabel?" },
      {
        type: "p",
        text: "Haben Router, Switch und PC Anschlüsse, die schneller als 1 Gbps sind, wird unser CAT6-Kabel zum Engpass. Wählen Sie dann CAT8: Diese Kabel schaffen bis zu 40 Gbps, wenn alle Ihre Geräte das unterstützen. Ohne solche Geräte merken Sie von einem schnelleren Kabel nichts.",
      },
      { type: "link", text: "CAT6-Kabel ansehen", href: "/categories/cat6" },
      { type: "link", text: "CAT8-Kabel ansehen", href: "/categories/cat8", variant: "secondary" },
    ],
  },

  "netwerkkabel-wegwerken": {
    title: "Netzwerkkabel unauffällig verlegen: So geht es",
    description:
      "Ein Internetkabel durchs Zimmer, ohne dass es unordentlich aussieht: So wählen Sie Weg, Länge und Farbe, und so vermeiden Sie Schäden am Kabel.",
    blocks: [
      {
        type: "p",
        text: "Eine feste Verbindung ist angenehm, ein Kabel quer durchs Zimmer nicht. Mit einem guten Weg und einem flachen Kabel sehen Sie kaum etwas davon. Diese Reihenfolge funktioniert am besten: erst der Weg, dann die Länge und erst danach das Kabel.",
      },
      { type: "h", text: "Schritt 1: Weg festlegen" },
      {
        type: "ul",
        items: [
          "Folgen Sie den Rändern des Zimmers: an der Fußleiste entlang, hinter Schränken und hinter dem TV-Möbel.",
          "Nehmen Sie lieber einen Umweg, statt das Kabel quer über einen Laufweg zu legen.",
          "Halten Sie die Stecker zugänglich, damit Sie später ein Gerät austauschen können.",
        ],
      },
      { type: "h", text: "Schritt 2: messen und Länge wählen" },
      {
        type: "p",
        text: `Messen Sie den ganzen Weg, einschließlich der Ecken und des Stücks nach oben zum Gerät. Nehmen Sie dann die nächstgrößere Länge. Unsere flachen Kabel gibt es in den Längen ${LAENGEN}. Ein straff gespanntes Kabel zieht an den Steckern.`,
      },
      { type: "h", text: "Schritt 3: Kabel wählen" },
      {
        type: "p",
        text: "Ein flaches Kabel ist dünn und biegsam und liegt eng an der Fußleiste an. Für eine weiße Fußleiste gibt es CAT6 in Weiß, bis 1000 Mbps. In Schwarz gibt es CAT6, CAT7 und CAT8. Schwarz fällt hinter einem dunklen Möbelstück oder einem Fernseher weniger auf.",
      },
      { type: "h", text: "Schritt 4: Kabel befestigen" },
      {
        type: "ul",
        items: [
          "In einem Kabelkanal: Das ist die sauberste Lösung, und das Kabel ist gleich geschützt.",
          "Mit Kabelclips, die für ein flaches Kabel geeignet sind. Drücken Sie sie nicht so fest an, dass sich das Kabel verformt.",
          "Schlagen Sie nie einen Nagel oder eine Klammer durch das Kabel selbst.",
          "Testen Sie die Verbindung, bevor Sie alles befestigen.",
        ],
      },
      { type: "h", text: "Was sollten Sie vermeiden?" },
      {
        type: "ul",
        items: [
          "Scharfe Knicke. Führen Sie das Kabel in einem weiten Bogen um die Ecke.",
          "Das Kabel in einer Tür oder unter einem schweren Möbelstück einklemmen.",
          "Das Kabel im Freien verlegen. Unsere Netzwerkkabel sind für den Innenbereich bestimmt.",
        ],
      },
      { type: "h", text: "Kabel zu lang oder zu kurz?" },
      {
        type: "p",
        text: "Bleibt Kabel übrig, legen Sie es in einer lockeren Schlaufe hinter einen Schrank und wickeln Sie es nicht zu einem engen Bündel. Fehlt ein kleines Stück, schließen Sie mit einer RJ45-Kupplung 1 auf 1 ein zweites Kabel an. Legen Sie die Kupplung an eine gut erreichbare Stelle.",
      },
      { type: "link", text: "Flache Netzwerkkabel ansehen", href: "/categories/platte-netwerkkabels" },
      { type: "link", text: "Kupplungen ansehen", href: "/categories/rj45-koppelstukken", variant: "secondary" },
    ],
  },

  "displayport-naar-hdmi-geen-geluid": {
    title: "DisplayPort auf HDMI: kein Ton?",
    description:
      "Bild da, aber kein Ton über DisplayPort auf HDMI? Meist läuft der Ton über den falschen Ausgang. Gehen Sie diese sechs Punkte durch.",
    blocks: [
      {
        type: "p",
        text: "Ihr Bildschirm funktioniert, aber Sie hören nichts. Die gute Nachricht: Wenn ein Bild da ist, ist das Kabel richtig angeschlossen. Unsere DisplayPort-auf-HDMI-Kabel und -Adapter übertragen auch Ton, wenn beide Geräte das unterstützen. Meist liegt es an einer Einstellung.",
      },
      { type: "h", text: "1. Wählen Sie den Bildschirm als Tonausgabe" },
      {
        type: "p",
        text: "Das ist oft die Ursache. Ihr Computer sendet den Ton dann noch an die eigenen Lautsprecher. Klicken Sie in Windows unten rechts auf das Lautsprechersymbol und öffnen Sie die Liste der Ausgabegeräte. Wählen Sie dort den Namen Ihres Fernsehers oder Monitors. Auf einem Mac finden Sie das in den Systemeinstellungen unter „Ton“.",
      },
      { type: "h", text: "2. Hat Ihr Bildschirm überhaupt Lautsprecher?" },
      {
        type: "p",
        text: "Ein Fernseher hat fast immer Lautsprecher, ein Monitor oft nicht. Sehen Sie in der Bedienungsanleitung nach. Hat Ihr Monitor nur einen Kopfhöreranschluss, schließen Sie dort Lautsprecher oder einen Kopfhörer an.",
      },
      { type: "h", text: "3. Stimmt die Lautstärke?" },
      {
        type: "ul",
        items: [
          "Stellen Sie die Lautstärke direkt am Fernseher oder Monitor höher.",
          "Prüfen Sie, ob der Ton stummgeschaltet ist, am Bildschirm und am Computer.",
          "Sehen Sie auch im Programm selbst nach. Ein Videoplayer oder eine Meeting-App kann eine eigene Tonausgabe haben.",
        ],
      },
      { type: "h", text: "4. Fehlt der Bildschirm in der Liste?" },
      {
        type: "p",
        text: "Ziehen Sie das Kabel ab, warten Sie kurz und schließen Sie es bei eingeschaltetem Bildschirm wieder an. Starten Sie danach den Computer neu. Erscheint der Bildschirm immer noch nicht bei den Ausgabegeräten, aktualisieren Sie die Software Ihrer Grafikkarte über die Website des Herstellers.",
      },
      { type: "h", text: "5. Gibt Ihr Computer Ton über DisplayPort aus?" },
      {
        type: "p",
        text: "Die meisten Computer tun das, aber nicht alle. Das steht in der Bedienungsanleitung Ihres Computers oder Ihrer Grafikkarte. Ist es nicht möglich, verwenden Sie den Audioausgang Ihres Computers für separate Lautsprecher.",
      },
      { type: "h", text: "6. Schließen Sie das Kabel als Ursache aus" },
      {
        type: "p",
        text: "Testen Sie den Bildschirm mit einem anderen Gerät oder das Kabel an einem anderen Bildschirm mit Lautsprechern. So wissen Sie, an welchem Teil es liegt. Verwenden Sie einen Adapter, probieren Sie auch ein anderes HDMI-Kabel. Haben Sie das Kabel oder den Adapter bei uns gekauft und wird nirgends Ton übertragen, nehmen Sie bitte Kontakt mit uns auf.",
      },
      { type: "h", text: "Verwenden Sie DisplayPort auf VGA?" },
      {
        type: "p",
        text: "Dann ist es normal, dass Sie nichts hören. VGA überträgt nur das Bild. Der Ton kommt dann aus Ihrem Computer oder aus separaten Lautsprechern.",
      },
      { type: "link", text: "DisplayPort auf HDMI ansehen", href: "/categories/displayport-naar-hdmi" },
      { type: "link", text: "Alle DisplayPort-Kabel ansehen", href: "/categories/displayport", variant: "secondary" },
    ],
  },
  "netwerkbekabeling-in-huis": {
    title: "Netzwerkverkabelung zu Hause: Was brauchen Sie?",
    description:
      "So planen Sie Netzwerkkabel zu Hause: welche Geräte, welcher Weg, welche Kategorie und Länge Sie wählen und wann Sie einen Switch brauchen.",
    blocks: [
      {
        type: "p",
        text: "Mit ein paar Netzwerkkabeln geben Sie den Geräten, die fest stehen, eine eigene, stabile Verbindung. Dafür müssen Sie keine Wände öffnen. Mit einem guten Plan und Kabeln mit fertigen Steckern kommen Sie in den meisten Wohnungen schon weit.",
      },
      { type: "h", text: "1. Machen Sie eine Liste der Geräte" },
      {
        type: "p",
        text: "Gehen Sie durch Ihr Zuhause und notieren Sie, welche Geräte fest stehen und einen Netzwerkanschluss (RJ45) haben. Zum Beispiel:",
      },
      {
        type: "ul",
        items: [
          "Smart-TV, Mediaplayer und Spielkonsole.",
          "Stand-PC, Dockingstation und Netzwerkdrucker.",
          "Ein zusätzlicher WLAN-Zugangspunkt auf einer anderen Etage.",
        ],
      },
      {
        type: "p",
        text: "Smartphones und Tablets lassen Sie im WLAN: Sie haben meist keinen Netzwerkanschluss.",
      },
      { type: "h", text: "2. Zählen Sie die Anschlüsse am Router" },
      {
        type: "p",
        text: "Jedes Gerät braucht einen eigenen Anschluss. Haben Sie mehr Geräte als freie Anschlüsse, ergänzen Sie einen Netzwerk-Switch. Das ist auch im Wohnzimmer praktisch: ein Kabel vom Router zum Switch und von dort kurze Kabel zu Fernseher und Konsole. Switches führen wir nicht.",
      },
      { type: "h", text: "3. Wählen Sie den Weg" },
      {
        type: "ul",
        items: [
          "An der Fußleiste entlang oder hinter Möbeln: Dort fällt ein flaches Kabel am wenigsten auf.",
          "In eine andere Etage: Oft geht das über den Zählerschrank, ein vorhandenes Leerrohr oder einen Kabelkanal an der Treppe.",
          "Vermeiden Sie scharfe Knicke und Stellen, an denen man auf das Kabel tritt.",
        ],
      },
      {
        type: "p",
        text: "Unsere Netzwerkkabel haben an beiden Enden einen festen RJ45-Stecker und sind für innen gedacht. Prüfen Sie daher auch, ob der Stecker durch die vorgesehene Öffnung passt.",
      },
      { type: "h", text: "4. Messen Sie die Länge" },
      {
        type: "p",
        text: `Messen Sie den Weg, den das Kabel wirklich nimmt, auch nach oben und um Ecken. Nehmen Sie dann die nächstgrößere Länge. Unsere Kabel gibt es in ${LAENGEN}.`,
      },
      { type: "h", text: "5. Wählen Sie die Kategorie" },
      {
        type: "ul",
        items: [
          "CAT6: bis 1000 Mbps. Genug für Internet, Streaming, Gaming und Homeoffice in den meisten Haushalten.",
          "CAT8: bis 40 Gbps. Nur sinnvoll, wenn auch Router, Switch und Geräte schneller als 1 Gbps sind oder wenn Sie Reserve für später möchten.",
        ],
      },
      {
        type: "p",
        text: "Die Verbindung läuft immer mit der Geschwindigkeit des langsamsten Teils. Ein schnelles Kabel hinter einem langsamen Switch bringt also nichts.",
      },
      { type: "h", text: "6. Testen Sie, bevor Sie alles befestigen" },
      {
        type: "p",
        text: "Legen Sie das Kabel zuerst lose aus, schließen Sie beide Enden an und prüfen Sie, ob das Gerät verbunden ist. Verlegen Sie es erst danach endgültig. Ein Etikett an beiden Enden hilft Ihnen später, das richtige Kabel zu finden.",
      },
      { type: "link", text: "Alle Netzwerkkabel ansehen", href: "/categories/netwerkkabels" },
      { type: "link", text: "Kupplungen ansehen", href: "/categories/rj45-koppelstukken", variant: "secondary" },
    ],
  },
  "internetkabel-werkt-niet": {
    title: "Internetkabel funktioniert nicht? Prüfen Sie diese 7 Punkte",
    description:
      "Kein Internet über das Kabel oder eine langsame Verbindung? Diese sieben Punkte zeigen, ob es an Kabel, Anschluss, Router oder Einstellungen liegt.",
    blocks: [
      {
        type: "p",
        text: "Sie haben ein Internetkabel angeschlossen, aber PC, Fernseher oder Konsole finden keine Verbindung. Gehen Sie die Punkte unten in dieser Reihenfolge durch. Die meisten Ursachen finden Sie in wenigen Minuten.",
      },
      { type: "h", text: "1. Sitzen beide Stecker fest?" },
      {
        type: "p",
        text: "Ein RJ45-Stecker muss hörbar einrasten. Ziehen Sie beide Enden heraus und stecken Sie sie wieder ein. Rutscht der Stecker gleich wieder heraus, ist die Rastnase wahrscheinlich abgebrochen.",
      },
      { type: "h", text: "2. Leuchtet eine Lampe am Anschluss?" },
      {
        type: "p",
        text: "Viele Router, Switches und Computer haben eine Leuchte am Netzwerkanschluss. Leuchtet oder blinkt sie, erkennen sich die beiden Geräte. Bleibt sie aus, liegt es am Kabel, am Anschluss oder am Gerät am anderen Ende.",
      },
      { type: "h", text: "3. Steckt das Kabel im richtigen Anschluss?" },
      {
        type: "p",
        text: "Schließen Sie Ihr Gerät an einen normalen Netzwerkanschluss des Routers an, oft mit LAN beschriftet. Der Anschluss mit der Beschriftung WAN oder Internet ist für die Verbindung zu Modem oder Anbieter gedacht.",
      },
      { type: "h", text: "4. Probieren Sie einen anderen Anschluss und ein anderes Kabel" },
      {
        type: "p",
        text: "So wissen Sie schnell, welches Teil die Ursache ist. Funktioniert es mit einem anderen Kabel, liegt es am ersten Kabel. Funktioniert kein Kabel an diesem Anschluss, liegt es am Anschluss oder am Gerät.",
      },
      { type: "h", text: "5. Ist das Gerät auf Kabel eingestellt?" },
      {
        type: "ul",
        items: [
          "Fernseher oder Konsole: Wählen Sie in den Netzwerkeinstellungen Kabel oder LAN statt WLAN.",
          "Windows: Öffnen Sie die Einstellungen, wählen Sie Netzwerk und Internet und dann Ethernet. Dort sehen Sie, ob eine Verbindung besteht.",
          "Laptop ohne Netzwerkanschluss: Sie brauchen einen Adapter, zum Beispiel von USB auf Ethernet.",
        ],
      },
      { type: "h", text: "6. Starten Sie Router und Gerät neu" },
      {
        type: "p",
        text: "Trennen Sie den Router eine halbe Minute vom Strom und warten Sie dann, bis alle Lampen wieder normal leuchten. Hat auch das WLAN kein Internet, liegt es nicht am Kabel. Prüfen Sie dann, ob Ihr Anbieter eine Störung meldet.",
      },
      { type: "h", text: "7. Verwenden Sie eine Kupplung oder einen Verteiler?" },
      {
        type: "p",
        text: "Schließen Sie das Gerät zum Testen direkt an, ohne Zwischenstück. Eine Kupplung 1 auf 2 ergibt keine zwei Verbindungen: Nutzen Sie daran zwei Geräte gleichzeitig, stören sie sich.",
      },
      { type: "h", text: "Verbunden, aber langsam?" },
      {
        type: "p",
        text: "Bleibt die Verbindung bei 100 Mbps hängen, hat oft eine der acht Adern im Kabel keinen guten Kontakt. Prüfen Sie die Stecker und probieren Sie ein anderes Kabel. Prüfen Sie auch, ob die Anschlüsse an beiden Enden schneller als 100 Mbps sind.",
      },
      {
        type: "p",
        text: "Liegt es an einem Kabel, das Sie bei uns gekauft haben? Dann nehmen Sie bitte Kontakt mit uns auf.",
      },
      { type: "link", text: "Alle Netzwerkkabel ansehen", href: "/categories/netwerkkabels" },
      { type: "link", text: "CAT6-Kabel ansehen", href: "/categories/cat6", variant: "secondary" },
    ],
  },
  "displayport-of-hdmi": {
    title: "DisplayPort oder HDMI: Welchen Anschluss nutzen Sie?",
    description:
      "DisplayPort und HDMI übertragen beide Bild und Ton. Was ist der Unterschied, was passt zu Monitor oder Fernseher, und was tun, wenn sie nicht zusammenpassen?",
    blocks: [
      {
        type: "p",
        text: "An PC oder Monitor gibt es oft zwei Anschlüsse, die sich ähneln: DisplayPort und HDMI. Im Grunde tun sie dasselbe: Sie übertragen digitales Bild und digitalen Ton. Welchen Sie nutzen, hängt vor allem von Ihrem Bildschirm ab.",
      },
      { type: "h", text: "Wie erkennen Sie die Anschlüsse?" },
      {
        type: "ul",
        items: [
          "HDMI: flach, unten an beiden Seiten abgeschrägt.",
          "DisplayPort: fast rechteckig, mit einer abgeschrägten Ecke.",
          "Mini-DisplayPort: eine kleinere, fast quadratische Ausführung von DisplayPort.",
        ],
      },
      {
        type: "p",
        text: "Die Stecker passen nicht in den jeweils anderen Anschluss. USB-C ist wieder etwas anderes, auch wenn darüber ein Bild ausgegeben werden kann.",
      },
      { type: "h", text: "Wann wählen Sie HDMI?" },
      {
        type: "p",
        text: "Für einen Fernseher ist HDMI die naheliegende Wahl: Fast jeder Fernseher hat es. Auch Spielkonsolen, Mediaplayer und viele Beamer nutzen HDMI. Über den Fernseher können Sie auch Funktionen nutzen, etwa den Ton an eine Soundbar zurückgeben, wenn beide Geräte das unterstützen.",
      },
      { type: "h", text: "Wann wählen Sie DisplayPort?" },
      {
        type: "p",
        text: "Für einen PC mit Monitor ist DisplayPort oft eine gute Wahl. Viele Grafikkarten haben mehr DisplayPort- als HDMI-Ausgänge. Bei manchen Monitoren können Sie über DisplayPort einen zweiten Monitor weiterverbinden, wenn Monitor und Grafikkarte das unterstützen.",
      },
      { type: "h", text: "Ist das eine besser als das andere?" },
      {
        type: "p",
        text: "Nicht allgemein. Es kommt auf die Version der Anschlüsse, Ihren Bildschirm und das Kabel an. Sehen Sie in der Anleitung nach, welche Auflösung und wie viel Hertz Ihr Bildschirm an jedem Eingang schafft. Können beide Eingänge dasselbe, sehen Sie keinen Unterschied.",
      },
      { type: "h", text: "Ihr PC hat DisplayPort und Ihr Bildschirm HDMI" },
      {
        type: "p",
        text: "Dann verwenden Sie ein DisplayPort-auf-HDMI-Kabel oder einen Adapter mit Ihrem eigenen HDMI-Kabel. Achten Sie auf zwei Dinge:",
      },
      {
        type: "ul",
        items: [
          "Die Richtung: Diese Kabel und Adapter funktionieren nur von einer DisplayPort-Quelle zu einem HDMI-Bildschirm.",
          "Das Bild: Bei jedem Produkt steht das Maximum, zum Beispiel 4K 30Hz oder 4K 60Hz. PC und Bildschirm müssen das ebenfalls unterstützen.",
        ],
      },
      { type: "h", text: "Ihr Bildschirm hat nur VGA" },
      {
        type: "p",
        text: "Für einen älteren Monitor oder Beamer gibt es ein DisplayPort-auf-VGA-Adapterkabel, für Full HD bei 60Hz. VGA überträgt nur das Bild, keinen Ton.",
      },
      { type: "link", text: "DisplayPort auf HDMI ansehen", href: "/categories/displayport-naar-hdmi" },
      { type: "link", text: "Alles mit DisplayPort ansehen", href: "/categories/displayport", variant: "secondary" },
    ],
  },
}
