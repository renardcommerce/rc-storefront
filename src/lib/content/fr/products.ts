// CONCEPT: Franse productteksten, nog niet nagelezen door een Franstalige. Sleutel = handle in Medusa.
// Zelfde regels als product-texts.ts: elke waarde komt uit onze eigen productdata; geen prijzen,
// voorraad of levertijd. In Medusa zelf wijzigt er niets: titel en omschrijving staan hier.
import type { CategoryFaq } from "../categories"
import type { ProductSpecRow, ProductText } from "../product-texts"

export type LocalProductText = ProductText & {
  title: string
  /** HTML, vervangt de Nederlandse omschrijving uit Medusa. */
  description: string
}

const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`
const html = (intro: string, voordelen: string[], letOp: string[]) =>
  `<p>${intro}</p><p><strong>Points forts</strong></p>${ul(voordelen)}<p><strong>À savoir</strong></p>${ul(letOp)}`

// ---------- câbles réseau ----------

const RESEAU_POUR = [
  "Modem, routeur et switch",
  "PC et ordinateur portable",
  "Téléviseur connecté, console de jeux et lecteur multimédia",
  "Point d'accès",
  "À la maison et au bureau, en intérieur",
]
const RESEAU_PAS = ["Appareils sans port réseau RJ45", "Utilisation en extérieur"]

const Q_RJ45: CategoryFaq = {
  q: "Ce câble convient-il à mon modem, mon téléviseur ou ma console de jeux ?",
  a: "Oui, si l'appareil dispose d'un port réseau RJ45. Le câble fonctionne avec les modems, routeurs, switchs, PC, ordinateurs portables, consoles de jeux, téléviseurs connectés et points d'accès. Branchez-le entre deux ports réseau et il fonctionne.",
}
const Q_INTERIEUR: CategoryFaq = {
  q: "Puis-je poser ce câble à l'extérieur ou sous une porte ?",
  a: "Le câble est prévu pour l'intérieur. Évitez les plis serrés et l'écrasement, et ne le laissez pas longtemps sous une porte ou un meuble lourd.",
}
const Q_CAT8: CategoryFaq = {
  q: "Vais-je atteindre 40 Gbps avec ce câble ?",
  a: "Uniquement si votre modem, votre routeur, votre switch et l'appareil raccordé prennent aussi cette vitesse en charge. Votre vitesse Internet dépend toujours de votre abonnement et de votre fournisseur. Le câble n'est alors pas le facteur limitant.",
}

// Frans: pas vanaf 2 een meervoud, dus "1,8 mètre".
const METRES: Record<string, string> = { "0,5": "0,5 mètre", "1": "1 mètre", "1,8": "1,8 mètre", "2": "2 mètres", "3": "3 mètres" }
const USAGE: Record<string, string> = {
  "0,5": "Pour des appareils placés juste à côté l'un de l'autre ou l'un au-dessus de l'autre, comme un modem, un routeur et un switch regroupés.",
  "1": "Pour des appareils proches l'un de l'autre, par exemple du routeur au switch ou à un PC sur le même bureau.",
  "2": "Pour un PC, un ordinateur portable, un téléviseur ou une console à courte distance du modem ou du routeur, par exemple dans le même meuble.",
  "3": "Pour un appareil dans la même pièce que le modem ou le routeur, quand le câble longe une plinthe ou passe derrière un meuble.",
}

type Reseau = { cat: "CAT6" | "CAT8"; vitesse: string; forme: "Plat" | "Rond"; long: keyof typeof USAGE }

const reseau = (n: Reseau): LocalProductText => {
  const plat = n.forme === "Plat"
  const specs: ProductSpecRow[] = [
    { label: "Type", value: "Câble réseau (câble Internet)" },
    { label: "Catégorie", value: n.cat },
    { label: "Vitesse", value: `jusqu'à ${n.vitesse}` },
    { label: "Forme", value: n.forme },
    { label: "Type de câble", value: "UTP" },
    { label: "Connectique", value: "RJ45 vers RJ45" },
    { label: "Longueur", value: `${n.long} m` },
    { label: "Couleur", value: "Noir" },
    { label: "Utilisation", value: "Intérieur" },
  ]
  const longueur: CategoryFaq = {
    q: `À quoi sert un câble réseau de ${METRES[n.long]} ?`,
    a: `${USAGE[n.long]} Mesurez le trajet réel du câble et veillez à ce qu'il ne tire pas sur les connecteurs.`,
  }
  return {
    title: `Câble réseau ${n.cat} - Ethernet jusqu'à ${n.vitesse} - Câble UTP ${n.forme.toLowerCase()} RJ45 - Noir - ${METRES[n.long]}`,
    meta: plat
      ? `Câble réseau ${n.cat} plat et noir de ${METRES[n.long]}, jusqu'à ${n.vitesse}. Discret le long d'une plinthe ou d'un bureau. Pour modem, routeur, PC et TV.`
      : `Câble réseau ${n.cat} rond et noir de ${METRES[n.long]}, jusqu'à ${n.vitesse}, connecteurs RJ45. Pour une place fixe près du bureau, du routeur ou du switch.`,
    description: html(
      `Avec ce câble réseau ${n.cat} de RC Choice, vous reliez vos appareils à une connexion filaire stable et dépendez moins du wifi. ${
        plat
          ? "Le câble plat et noir se glisse discrètement le long d'une plinthe, derrière un bureau ou dans une goulotte."
          : "Le câble rond et noir convient à une place fixe, près de votre bureau, de votre routeur ou de votre switch."
      }`,
      [
        `Prend en charge des vitesses jusqu'à ${n.vitesse}, si votre modem, votre routeur, votre switch et votre appareil le permettent.`,
        "Un connecteur RJ45 de chaque côté : branchez, c'est prêt, sans installation.",
        "Pour modem, routeur, switch, PC, ordinateur portable, téléviseur connecté, console et point d'accès.",
      ],
      [
        "Convient uniquement aux appareils avec un port réseau RJ45.",
        "La vitesse Internet dépend aussi de votre abonnement et de votre fournisseur.",
        "Prévu pour l'intérieur. Évitez les plis serrés, l'écrasement et une charge prolongée sous un meuble ou une porte.",
        "Choisissez une longueur suffisante, pour que le câble ne tire pas sur les connecteurs.",
      ]
    ),
    specs,
    suitableFor: [
      ...RESEAU_POUR,
      plat
        ? "Pose discrète le long d'une plinthe, d'un mur, d'un bureau ou dans une goulotte"
        : "Une place fixe près du bureau, du routeur ou du switch",
    ],
    notFor: RESEAU_PAS,
    faq:
      n.cat === "CAT6"
        ? [
            {
              q: "Ce câble CAT6 est-il assez rapide pour ma connexion Internet ?",
              a: "Le câble prend en charge des vitesses jusqu'à 1000 Mbps. Il est prévu pour Internet, le streaming, les jeux et le travail. La vitesse obtenue dépend aussi de votre modem, routeur, switch, appareil et abonnement Internet.",
            },
            longueur,
            Q_RJ45,
            Q_INTERIEUR,
          ]
        : plat
          ? [longueur, Q_CAT8, Q_RJ45, Q_INTERIEUR]
          : [
              {
                q: "Quand choisir le câble CAT8 rond plutôt que le plat ?",
                a: "La vitesse est la même : les deux prennent en charge jusqu'à 40 Gbps. Le rond convient à une place fixe près de votre bureau, routeur, switch ou autre équipement réseau. Le plat est plus fin et plus facile à dissimuler le long d'une plinthe.",
              },
              Q_CAT8,
              longueur,
              Q_RJ45,
            ],
  }
}

const cat8 = (forme: Reseau["forme"], long: Reseau["long"]) => reseau({ cat: "CAT8", vitesse: "40 Gbps", forme, long })

// ---------- coupleur ----------

const COUPLEUR: LocalProductText = {
  title: "Coupleur pour câble réseau - 1 vers 2 - RJ45 vers RJ45 - 2 pièces",
  meta: "Coupleur RJ45 noir 1 vers 2, lot de 2. Raccordez proprement vos câbles réseau, sans alimentation ni logiciel. Attention : ce n'est pas un switch réseau.",
  description: html(
    "Avec ce coupleur RJ45 1 vers 2 de RC Choice, vous raccordez vos câbles réseau dans une installation compacte. Pratique pour garder vos câbles en place et bien rangés. Important : ce coupleur n'est pas un switch réseau et ne transforme pas un port Internet en deux connexions simultanées.",
    [
      "Raccord RJ45 vers RJ45 pour câbles réseau standard.",
      "Format compact et noir, facile à placer derrière un meuble, un bureau ou un routeur.",
      "Sans alimentation ni logiciel : enclenchez les connecteurs, c'est prêt.",
      "Livré par lot de 2 pièces.",
    ],
    [
      "Ce produit n'est ni un switch, ni un routeur, ni un amplificateur.",
      "Pour relier deux appareils à Internet en même temps, utilisez un switch réseau.",
      "La vitesse finale dépend de vos câbles, de vos appareils et de votre abonnement.",
      "Vérifiez que les connecteurs RJ45 sont bien enclenchés.",
    ]
  ),
  specs: [
    { label: "Type", value: "Coupleur RJ45" },
    { label: "Modèle", value: "1 vers 2" },
    { label: "Connectique", value: "RJ45 vers RJ45" },
    { label: "Quantité", value: "2 pièces" },
    { label: "Couleur", value: "Noir" },
    { label: "Longueur", value: "environ 0,04 m" },
    { label: "Alimentation", value: "Pas nécessaire" },
    { label: "Installation", value: "Plug & play, sans logiciel" },
  ],
  suitableFor: [
    "Câbles réseau RJ45 standard",
    "Rangement des câbles en télétravail ou au bureau",
    "Armoire du modem ou coin du routeur",
    "Derrière un téléviseur, un boîtier multimédia, un ordinateur ou une console",
  ],
  notFor: [
    "Relier deux appareils à Internet en même temps sur un seul port : il vous faut alors un switch réseau",
  ],
  faq: [
    {
      q: "Puis-je relier deux appareils à Internet en même temps sur un seul port ?",
      a: "Non. Ce coupleur n'est ni un switch, ni un routeur, ni un amplificateur. Il ne transforme pas un port Internet en deux connexions simultanées. Pour raccorder deux appareils par câble en même temps, utilisez un switch réseau.",
    },
    {
      q: "À quoi sert alors un coupleur 1 vers 2 ?",
      a: "À ranger vos câbles : c'est un raccord RJ45 compact dans lequel vous enclenchez vos câbles réseau, pour qu'ils restent bien branchés et que vous n'ayez pas à les retirer à chaque fois.",
    },
    {
      q: "Le coupleur a-t-il besoin d'une alimentation ou d'un logiciel ?",
      a: "Non. Enclenchez les connecteurs RJ45 et le coupleur est prêt à l'emploi, sans adaptateur, câble d'alimentation ni programme d'installation.",
    },
    {
      q: "Combien de coupleurs contient l'emballage ?",
      a: "Deux. Le coupleur est livré par lot de 2 pièces, en version noire compacte.",
    },
  ],
}

// ---------- DisplayPort ----------

type Quoi = "ce câble" | "cet adaptateur" | "ce câble adaptateur"
const Quoi = (q: Quoi) => q.charAt(0).toUpperCase() + q.slice(1)

const qSens = (q: Quoi): CategoryFaq => ({
  q: `Puis-je aussi utiliser ${q} de HDMI vers DisplayPort ?`,
  a: "Non. Le signal va dans un seul sens : d'une source DisplayPort vers un écran HDMI. Pour relier une source HDMI à un écran DisplayPort, il vous faut un câble HDMI vers DisplayPort ou un adaptateur actif.",
})
const qAutrePort = (q: Quoi): CategoryFaq => ({
  q: `${Quoi(q)} convient-il à un ordinateur portable avec USB-C ou Mini DisplayPort ?`,
  a: "Non. Le connecteur est un DisplayPort classique. Il n'entre pas dans un port USB-C ou Mini DisplayPort. Vérifiez la sortie de votre PC ou ordinateur portable avant de commander.",
})
const Q_30HZ: CategoryFaq = {
  q: "Que signifie 4K 30Hz ?",
  a: "Votre écran reçoit une image 4K à 30 images par seconde. Avec la version 4K 60Hz, il y en a 60 : la souris, le sport et les jeux sont plus fluides. Vous obtenez la 4K 30Hz uniquement si votre source et votre écran la prennent en charge.",
}
const q60hz = (q: Quoi, avecCable: boolean): CategoryFaq => ({
  q: `Vais-je toujours obtenir la 4K 60Hz avec ${q} ?`,
  a: `Uniquement si votre source, votre écran${avecCable ? ", votre câble HDMI" : ""} et les réglages prennent en charge la 4K 60Hz. La résolution maximale et le taux de rafraîchissement dépendent donc aussi de vos appareils.`,
})
const qCableHdmi = (q: Quoi): CategoryFaq => ({
  q: `Faut-il encore un câble HDMI avec ${q} ?`,
  a: `Oui. ${Quoi(q)} a une prise HDMI femelle. Vous y branchez un câble HDMI séparé, que vous reliez à votre écran, téléviseur ou projecteur.`,
})

const SENS_DP = "Fonctionne dans un seul sens : de DisplayPort vers HDMI, pas l'inverse."
const PAS_USBC = "Ne convient pas aux ports USB-C ou Mini DisplayPort."

const cableDpHdmi = (image: "4K 30Hz" | "4K 60Hz", long: "1,8" | "3"): LocalProductText => ({
  title: `Câble DisplayPort vers HDMI - ${image} - ${METRES[long]} - DP mâle vers HDMI mâle`,
  meta: `Câble DisplayPort vers HDMI de ${METRES[long]}, image jusqu'à ${image}. D'un PC ou portable avec DisplayPort vers une TV, un écran ou un projecteur HDMI.`,
  description: html(
    "Avec ce câble DisplayPort vers HDMI de RC Choice, vous reliez un PC, un ordinateur portable ou une carte graphique avec DisplayPort à un téléviseur, un écran ou un projecteur HDMI. Pratique pour un deuxième écran, une présentation, le télétravail, les films ou les jeux.",
    [
      `Image jusqu'à ${image}, si la source, l'écran et les réglages le permettent.`,
      "Un seul câble, mâle vers mâle : pas besoin d'adaptateur ni de câble HDMI séparé.",
      "Peut aussi transmettre le son, si les deux appareils le permettent.",
      "Plug & play.",
    ],
    [SENS_DP, PAS_USBC, "La résolution et le taux de rafraîchissement maximaux dépendent aussi de vos appareils."]
  ),
  specs: [
    { label: "Type", value: "Câble" },
    { label: "Connectique", value: "DisplayPort vers HDMI" },
    { label: "Connecteurs", value: "DisplayPort mâle vers HDMI mâle" },
    { label: "Image jusqu'à", value: image },
    { label: "Longueur", value: `${long} m` },
    { label: "Sens", value: "Uniquement de DisplayPort vers HDMI" },
    { label: "Son", value: "Possible via HDMI, si les deux appareils le permettent" },
    { label: "Installation", value: "Plug & play" },
  ],
  suitableFor: [
    "PC, ordinateur portable ou carte graphique avec sortie DisplayPort",
    "Téléviseur, écran ou projecteur avec entrée HDMI",
    "Un deuxième écran en télétravail ou au bureau",
    "Présentations, films, séries et jeux sur un plus grand écran",
  ],
  notFor: ["Une source HDMI vers un écran DisplayPort", "Les ports USB-C ou Mini DisplayPort"],
  faq: [
    {
      q: "Faut-il encore un adaptateur ou un câble HDMI séparé ?",
      a: "Non. C'est un seul câble avec un connecteur DisplayPort d'un côté et un connecteur HDMI de l'autre. Le côté DisplayPort va dans votre PC ou ordinateur portable, le côté HDMI dans l'écran.",
    },
    qSens("ce câble"),
    image === "4K 30Hz" ? Q_30HZ : q60hz("ce câble", false),
    qAutrePort("ce câble"),
  ],
})

const ADAPT_POUR = [
  "PC, ordinateur portable, station d'accueil ou station de travail avec sortie DisplayPort",
  "Écran, téléviseur ou projecteur avec entrée HDMI",
  "Votre propre câble HDMI",
  "Un deuxième écran, le télétravail ou une présentation",
]
const ADAPT_PAS = ["Une source HDMI vers un écran DisplayPort", "Les ports USB-C ou Mini DisplayPort"]

const adaptateurSpecs = (type: string, image: string): ProductSpecRow[] => [
  { label: "Type", value: type },
  { label: "Connectique", value: "DisplayPort vers HDMI" },
  { label: "Connecteurs", value: "DisplayPort mâle vers HDMI femelle" },
  { label: "Image jusqu'à", value: image },
  { label: "Sens", value: "Uniquement de DisplayPort vers HDMI" },
  { label: "Son", value: "Via HDMI, si les deux appareils le permettent" },
  { label: "Câble HDMI", value: "À prévoir séparément" },
  { label: "Installation", value: "Plug & play, sans pilote ni logiciel" },
]

const ADAPTATEUR_COMPACT_60: LocalProductText = {
  title: "Adaptateur DisplayPort vers HDMI - 4K 60Hz - DP mâle vers HDMI femelle - Compact",
  meta: "Adaptateur compact DisplayPort vers HDMI, image jusqu'à 4K 60Hz. Reliez votre PC ou portable à un écran, une TV ou un projecteur avec votre câble HDMI.",
  description: html(
    "Avec cet adaptateur compact de RC Choice, vous reliez la sortie DisplayPort de votre PC ou ordinateur portable à un écran, un téléviseur ou un projecteur HDMI, avec votre propre câble HDMI.",
    [
      "Image jusqu'à 4K 60Hz, si la source, l'écran et le câble HDMI le permettent.",
      "Format compact, d'un seul bloc.",
      "Image et son via HDMI, si les deux appareils le permettent.",
      "Plug & play, sans pilote ni logiciel.",
    ],
    ["Un câble HDMI séparé est nécessaire.", SENS_DP, PAS_USBC]
  ),
  specs: adaptateurSpecs("Adaptateur compact", "4K 60Hz"),
  suitableFor: ADAPT_POUR,
  notFor: ADAPT_PAS,
  faq: [
    qCableHdmi("cet adaptateur"),
    qSens("cet adaptateur"),
    q60hz("cet adaptateur", true),
    {
      q: "L'adaptateur transmet-il aussi le son ?",
      a: "Oui, l'image et le son passent ensemble par HDMI, si votre source et votre écran le permettent tous les deux.",
    },
  ],
}

const CABLE_ADAPTATEUR_30: LocalProductText = {
  title: "Câble adaptateur DisplayPort vers HDMI - 4K 30Hz - DP mâle vers HDMI femelle",
  meta: "Câble adaptateur DisplayPort vers HDMI, image jusqu'à 4K 30Hz. Court et souple, donc moins de pression sur le port. À utiliser avec votre câble HDMI.",
  description: html(
    "Avec ce câble adaptateur de RC Choice, vous reliez la sortie DisplayPort de votre PC ou ordinateur portable à un écran, un téléviseur ou un projecteur HDMI, avec votre propre câble HDMI. Le petit câble souple limite la pression sur le port de votre appareil.",
    [
      "Image jusqu'à 4K 30Hz, si la source, l'écran et le câble HDMI le permettent.",
      "Câble court et souple entre le connecteur DisplayPort et la prise HDMI.",
      "Image et son via HDMI, si les deux appareils le permettent.",
      "Plug & play, sans pilote ni logiciel.",
    ],
    ["Un câble HDMI séparé est nécessaire.", SENS_DP, PAS_USBC]
  ),
  specs: adaptateurSpecs("Câble adaptateur", "4K 30Hz"),
  suitableFor: ADAPT_POUR,
  notFor: ADAPT_PAS,
  faq: [
    qCableHdmi("ce câble adaptateur"),
    {
      q: "Quelle est la différence avec l'adaptateur compact ?",
      a: "Le câble adaptateur a un petit câble souple entre le connecteur DisplayPort et la prise HDMI. Il y a donc moins de pression sur le port de votre PC ou ordinateur portable. L'adaptateur compact est un seul bloc rigide.",
    },
    qSens("ce câble adaptateur"),
    Q_30HZ,
  ],
}

const CABLE_ADAPTATEUR_VGA: LocalProductText = {
  title: "Câble adaptateur DisplayPort vers VGA - Full HD 60Hz - DP mâle vers VGA femelle",
  meta: "Câble adaptateur DisplayPort vers VGA, Full HD à 60Hz. Reliez un PC ou portable à un ancien écran VGA ou un projecteur. Câble VGA à prévoir séparément.",
  description: html(
    "Avec ce câble adaptateur de RC Choice, vous reliez un PC ou un ordinateur portable avec DisplayPort à un écran ou un projecteur VGA. Vous continuez ainsi à utiliser un ancien écran.",
    [
      "Image jusqu'à Full HD 1080p à 60Hz, si l'appareil, l'écran et le câble VGA le permettent.",
      "Prise VGA femelle pour votre propre câble VGA.",
      "Plug & play, sans logiciel.",
    ],
    [
      "Le VGA transmet uniquement l'image, pas le son.",
      "Fonctionne dans un seul sens : de DisplayPort vers VGA, pas l'inverse.",
      "Un câble VGA séparé est nécessaire.",
    ]
  ),
  specs: [
    { label: "Type", value: "Câble adaptateur" },
    { label: "Connectique", value: "DisplayPort vers VGA" },
    { label: "Connecteurs", value: "DisplayPort mâle vers VGA femelle" },
    { label: "Image jusqu'à", value: "Full HD 1080p, 60Hz" },
    { label: "Longueur", value: "environ 0,15 m" },
    { label: "Couleur", value: "Noir" },
    { label: "Sens", value: "Uniquement de DisplayPort vers VGA" },
    { label: "Son", value: "Non, le VGA transmet uniquement l'image" },
    { label: "Câble VGA", value: "À prévoir séparément, non fourni" },
    { label: "Installation", value: "Plug & play, sans pilote ni logiciel" },
  ],
  suitableFor: [
    "Ordinateur portable, PC ou carte graphique avec sortie DisplayPort",
    "Écran ou projecteur avec entrée VGA",
    "Réutiliser un ancien écran VGA",
    "Présentations avec un projecteur VGA",
  ],
  notFor: [
    "Une source VGA vers un écran DisplayPort",
    "Les ports HDMI, USB-C ou Mini DisplayPort",
  ],
  faq: [
    {
      q: "Cet adaptateur transmet-il aussi le son ?",
      a: "Non. Le VGA transmet uniquement l'image, pas le son. Le son passe par votre ordinateur ou par des haut-parleurs séparés.",
    },
    {
      q: "Un câble VGA est-il fourni ?",
      a: "Non. L'adaptateur a une prise VGA femelle. Il vous faut un câble VGA séparé entre l'adaptateur et votre écran ou projecteur.",
    },
    {
      q: "L'adaptateur fonctionne-t-il aussi de VGA vers DisplayPort ?",
      a: "Non. L'adaptateur fonctionne uniquement d'une source DisplayPort vers un écran VGA. Le sens inverse n'est pas pris en charge.",
    },
    {
      q: "Quelle résolution puis-je obtenir avec cet adaptateur ?",
      a: "Jusqu'à Full HD 1080p à 60Hz, si votre appareil, votre écran et votre câble VGA le permettent aussi.",
    },
  ],
}

const CABLE_ADAPTATEUR_MINI: LocalProductText = {
  title: "Câble adaptateur Mini DisplayPort vers HDMI - 4K 30Hz - Mini DP mâle vers HDMI femelle",
  meta: "Câble adaptateur Mini DisplayPort vers HDMI, image jusqu'à 4K 30Hz. Reliez votre portable ou PC à un écran, une TV ou un projecteur avec votre câble HDMI.",
  description: html(
    "Avec ce câble adaptateur de RC Choice, vous reliez un ordinateur portable ou un PC avec Mini DisplayPort à un écran, un téléviseur ou un projecteur HDMI, avec votre propre câble HDMI.",
    [
      "Image jusqu'à 4K 30Hz, si l'appareil, l'écran et le câble HDMI le permettent.",
      "Image et son, si votre appareil transmet l'audio via Mini DisplayPort.",
      "Plug & play, sans pilote ni logiciel.",
    ],
    [
      "Fonctionne dans un seul sens : de Mini DisplayPort vers HDMI, pas l'inverse.",
      "Ce n'est pas un adaptateur USB-C. Vérifiez que votre appareil dispose bien d'un Mini DisplayPort.",
      "Un câble HDMI séparé est nécessaire.",
    ]
  ),
  specs: [
    { label: "Type", value: "Câble adaptateur" },
    { label: "Connectique", value: "Mini DisplayPort vers HDMI" },
    { label: "Connecteurs", value: "Mini DisplayPort mâle vers HDMI femelle" },
    { label: "Image jusqu'à", value: "4K 30Hz" },
    { label: "Sens", value: "Uniquement de Mini DisplayPort vers HDMI" },
    { label: "Son", value: "Oui, si votre appareil transmet l'audio via Mini DisplayPort" },
    { label: "Câble HDMI", value: "À prévoir séparément" },
    { label: "Installation", value: "Plug & play, sans pilote ni logiciel" },
  ],
  suitableFor: [
    "Ordinateur portable ou PC avec sortie Mini DisplayPort",
    "Écran, téléviseur ou projecteur avec entrée HDMI",
    "Votre propre câble HDMI",
    "Un écran supplémentaire pour le travail, les études ou les présentations",
  ],
  notFor: [
    "Les ports USB-C",
    "Une sortie DisplayPort classique",
    "Une source HDMI vers un écran Mini DisplayPort",
  ],
  faq: [
    {
      q: "Comment savoir si mon ordinateur portable a un Mini DisplayPort ?",
      a: "Le Mini DisplayPort est la petite version du DisplayPort et n'est pas la même chose que l'USB-C. Vérifiez le port de votre appareil avant de commander : ce câble adaptateur entre uniquement dans une sortie Mini DisplayPort.",
    },
    qCableHdmi("ce câble adaptateur"),
    {
      q: "Le câble adaptateur transmet-il aussi le son ?",
      a: "Oui, il convient à l'image et au son, si votre appareil transmet l'audio via Mini DisplayPort.",
    },
    {
      q: "Le câble adaptateur fonctionne-t-il aussi de HDMI vers Mini DisplayPort ?",
      a: "Non. Il fonctionne dans un seul sens : d'une source Mini DisplayPort vers un écran HDMI. L'inverse ne fonctionne pas.",
    },
  ],
}

const CAT8_PLAT = "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-platte-utp-kabel-zwart"

export const frProducts: Record<string, LocalProductText> = {
  [`${CAT8_PLAT}-0-5-meter`]: cat8("Plat", "0,5"),
  [`${CAT8_PLAT}-1-meter`]: cat8("Plat", "1"),
  [`${CAT8_PLAT}-2-meter`]: cat8("Plat", "2"),
  [`${CAT8_PLAT}-3-meter`]: cat8("Plat", "3"),
  "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-ronde-utp-kabel-zwart-1-meter": cat8("Rond", "1"),
  "internetkabel-cat6-ethernet-netwerk-tot-1000mbps-rj45-platte-utp-kabel-zwart-2-meter": reseau({ cat: "CAT6", vitesse: "1000 Mbps", forme: "Plat", long: "2" }),
  "internet-kabel-koppelstuk-1-naar-2-rj45-naar-rj45-verlengstuk-2-stuks": COUPLEUR,
  "displayport-naar-hdmi-kabel-4k-30hz-3-meter-dp-male-naar-hdmi-male": cableDpHdmi("4K 30Hz", "3"),
  "displayport-naar-hdmi-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male": cableDpHdmi("4K 60Hz", "1,8"),
  "displayport-naar-hdmi-kabel-4k-60hz-3-meter-dp-male-naar-hdmi-male": cableDpHdmi("4K 60Hz", "3"),
  "displayport-naar-hdmi-adapter-4k-60hz-dp-male-naar-hdmi-female-compact": ADAPTATEUR_COMPACT_60,
  "displayport-naar-hdmi-adapter-kabel-4k-30hz-dp-male-naar-hdmi-female": CABLE_ADAPTATEUR_30,
  "displayport-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female": CABLE_ADAPTATEUR_VGA,
  "mini-displayport-naar-hdmi-adapter-kabel-4k-30hz-mini-dp-male-naar-hdmi-female": CABLE_ADAPTATEUR_MINI,
}
