// CONCEPT: Engelse intro van de homepage, nog niet nagelezen door een moedertaalspreker.
import type { HomeIntro } from "../home"

export const EN_HOME_INTRO: HomeIntro = {
  heading: "Network cables and DisplayPort cables for home and office",
  paragraphs: [
    "RC Choice sells cables and adapters to connect your devices: network cables for a wired internet connection, and DisplayPort cables to connect a PC or laptop to a monitor, TV or projector.",
    "Our network cable and DisplayPort cable pages include advice to help you choose: which speed, which length and which connection you need. We deliver to the Netherlands and Belgium.",
  ],
  groups: [
    {
      label: "Network cables",
      href: "/categories/netwerkkabels",
      text: "Ethernet cables with RJ45 plugs in CAT6, CAT7 and CAT8, flat or round, from 0.5 to 30 metres.",
      links: [
        { label: "CAT6 cables", href: "/categories/cat6" },
        { label: "CAT8 cables", href: "/categories/cat8" },
        { label: "Flat network cables", href: "/categories/platte-netwerkkabels" },
        { label: "Couplers & splitters", href: "/categories/rj45-koppelstukken" },
      ],
    },
    {
      label: "Audio & Video",
      href: "/categories/audio-video",
      text: "Cables and adapters for your display: from DisplayPort to HDMI, VGA or DisplayPort, and from Mini DisplayPort to HDMI.",
      links: [
        { label: "DisplayPort", href: "/categories/displayport" },
        { label: "DisplayPort to HDMI", href: "/categories/displayport-naar-hdmi" },
        { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      ],
    },
  ],
}
