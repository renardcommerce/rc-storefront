// CONCEPT: Franse intro van de homepage, nog niet nagelezen.
import type { HomeIntro } from "../home"

export const FR_HOME_INTRO: HomeIntro = {
  heading: "Câbles réseau et câbles DisplayPort pour la maison et le bureau",
  paragraphs: [
    "RC Choice vend des câbles et des adaptateurs pour raccorder vos appareils : des câbles réseau pour une connexion Internet filaire et des câbles DisplayPort pour relier un PC ou un ordinateur portable à un écran, un téléviseur ou un projecteur.",
    "Pour les câbles réseau et les câbles DisplayPort, nos explications vous aident à choisir : quelle vitesse, quelle longueur et quelle connectique il vous faut. Nous livrons aux Pays-Bas et en Belgique.",
  ],
  groups: [
    {
      label: "Câbles réseau",
      href: "/categories/netwerkkabels",
      text: "Câbles Internet avec connecteur RJ45 en CAT6, CAT7 et CAT8, plats ou ronds, de 0,5 à 30 mètres.",
      links: [
        { label: "Câbles CAT6", href: "/categories/cat6" },
        { label: "Câbles CAT8", href: "/categories/cat8" },
        { label: "Câbles réseau plats", href: "/categories/platte-netwerkkabels" },
        { label: "Coupleurs et répartiteurs", href: "/categories/rj45-koppelstukken" },
      ],
    },
    {
      label: "Audio et vidéo",
      href: "/categories/audio-video",
      text: "Câbles et adaptateurs pour votre écran : de DisplayPort vers HDMI, VGA ou DisplayPort, et de Mini DisplayPort vers HDMI.",
      links: [
        { label: "DisplayPort", href: "/categories/displayport" },
        { label: "DisplayPort vers HDMI", href: "/categories/displayport-naar-hdmi" },
        { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      ],
    },
  ],
}
