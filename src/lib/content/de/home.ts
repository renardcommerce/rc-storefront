// CONCEPT: Duitse intro van de homepage, nog niet nagelezen door een moedertaalspreker.
import type { HomeIntro } from "../home"

export const DE_HOME_INTRO: HomeIntro = {
  heading: "Netzwerkkabel und DisplayPort-Kabel für zu Hause und fürs Büro",
  paragraphs: [
    "RC Choice verkauft Kabel und Adapter, mit denen Sie Ihre Geräte anschließen: Netzwerkkabel für eine kabelgebundene Internetverbindung und DisplayPort-Kabel, um einen PC oder Laptop mit einem Monitor, Fernseher oder Beamer zu verbinden.",
    "Bei den Netzwerkkabeln und DisplayPort-Kabeln finden Sie Erklärungen, die Ihnen bei der Auswahl helfen: welche Geschwindigkeit, welche Länge und welchen Anschluss Sie brauchen. Wir liefern in die Niederlande und nach Belgien.",
  ],
  groups: [
    {
      label: "Netzwerkkabel",
      href: "/categories/netwerkkabels",
      text: "Netzwerkkabel mit RJ45-Stecker in CAT6, CAT7 und CAT8, flach oder rund, von 0,5 bis 30 Meter.",
      links: [
        { label: "CAT6-Kabel", href: "/categories/cat6" },
        { label: "CAT8-Kabel", href: "/categories/cat8" },
        { label: "Flache Netzwerkkabel", href: "/categories/platte-netwerkkabels" },
        { label: "Kupplungen & Verteiler", href: "/categories/rj45-koppelstukken" },
      ],
    },
    {
      label: "Audio & Video",
      href: "/categories/audio-video",
      text: "Kabel und Adapter für Ihren Bildschirm: von DisplayPort auf HDMI, VGA oder DisplayPort und von Mini DisplayPort auf HDMI.",
      links: [
        { label: "DisplayPort", href: "/categories/displayport" },
        { label: "DisplayPort auf HDMI", href: "/categories/displayport-naar-hdmi" },
        { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      ],
    },
  ],
}
