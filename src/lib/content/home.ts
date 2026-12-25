// Korte intro op de homepage met links naar de hoofdcategorieën en hun
// subcategorieën. Alleen categorieën met bestelbare producten (stand
// 21-12-2026); dezelfde regels als de categorieteksten: eigen tekst,
// specificaties uit onze productdata, geen prijzen of voorraad.
import type { Lang } from "../i18n/markets"
import { localSpaces } from "../i18n/spaces"
import { DE_HOME_INTRO } from "./de/home"
import { EN_HOME_INTRO } from "./en/home"
import { FR_HOME_INTRO } from "./fr/home"
import type { CategoryLink } from "./categories"

export type HomeIntroGroup = CategoryLink & {
  /** Eén zin over wat er in de hoofdcategorie te vinden is. */
  text: string
  /** Subcategorieën (pad zonder landcode). */
  links: CategoryLink[]
}

export type HomeIntro = {
  heading: string
  paragraphs: string[]
  groups: HomeIntroGroup[]
}

export const homeIntro = (lang: Lang): HomeIntro =>
  localSpaces({ nl: HOME_INTRO, fr: FR_HOME_INTRO, en: EN_HOME_INTRO, de: DE_HOME_INTRO }[lang], lang)

export const HOME_INTRO: HomeIntro = {
  heading: "Netwerkkabels en DisplayPort-kabels voor thuis en kantoor",
  paragraphs: [
    "RC Choice verkoopt kabels en adapters om je apparaten aan te sluiten: netwerkkabels voor een vaste internetverbinding en DisplayPort-kabels om een pc of laptop op een monitor, tv of beamer aan te sluiten.",
    "Bij de netwerkkabels en de DisplayPort-kabels staat uitleg die helpt kiezen: welke snelheid, welke lengte en welke aansluiting je nodig hebt. We verzenden naar Nederland en België.",
  ],
  groups: [
    {
      label: "Netwerkkabels",
      href: "/categories/netwerkkabels",
      text: "Internetkabels met RJ45-stekker in CAT6, CAT7 en CAT8, plat of rond, van 0,5 tot 30 meter.",
      links: [
        { label: "CAT6-kabels", href: "/categories/cat6" },
        { label: "CAT8-kabels", href: "/categories/cat8" },
        { label: "Platte netwerkkabels", href: "/categories/platte-netwerkkabels" },
        { label: "Koppelstukken & splitters", href: "/categories/rj45-koppelstukken" },
      ],
    },
    {
      label: "Audio & Video",
      href: "/categories/audio-video",
      text: "Kabels en adapters voor je beeldscherm: van DisplayPort naar HDMI, VGA of DisplayPort, en van Mini DisplayPort naar HDMI.",
      links: [
        { label: "DisplayPort", href: "/categories/displayport" },
        { label: "DisplayPort naar HDMI", href: "/categories/displayport-naar-hdmi" },
        { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      ],
    },
  ],
}
