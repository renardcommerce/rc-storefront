// CONCEPT: Franse categorieteksten, nog niet nagelezen door een Franstalige.
// Zelfde sleutels (handle in Medusa), opbouw en feiten als ../categories.ts en ../category-texts.ts.
import { levertijdTekst } from "../../util/levering"
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from "../../util/shipping"
import type { CategoryContent, CategoryFaq } from "../categories"

const qLivraison = (quoi: string): CategoryFaq => ({
  q: `Combien coûte la livraison et quand vais-je recevoir ${quoi} ?`,
  a: `La livraison aux Pays-Bas et en Belgique coûte ${SHIPPING_COST.toFixed(2).replace(".", ",")} € et est gratuite dès ${FREE_SHIPPING_THRESHOLD} €. Le délai de livraison est de ${levertijdTekst(undefined, "fr")}. Vous avez 14 jours pour changer d'avis.`,
})

const CAT6_10G =
  "Le CAT6 offre 1 Gbps. Sur une courte distance, jusqu'à environ 55 mètres, la norme CAT6 permet aussi d'atteindre 10 Gbps, si les appareils des deux côtés le prennent en charge. Nos câbles CAT6 sont spécifiés jusqu'à 1000 Mbps : basez-vous sur cette valeur pour choisir."

const LONGUEURS = "0,5, 1, 1,5, 2, 3, 5, 10, 15, 20, 25 et 30 mètres"
const CONSEIL_LONGUEUR =
  "Mesurez le trajet réel du câble, donc le long de la plinthe et dans les angles, et prenez la longueur juste au-dessus."

const Q_RJ45: CategoryFaq = {
  q: "Ce câble convient-il à mon modem, mon téléviseur ou ma console de jeux ?",
  a: "Oui, si l'appareil dispose d'un port réseau (RJ45). C'est la connectique standard des modems, routeurs, switchs, PC, ordinateurs portables, téléviseurs connectés, consoles de jeux et points d'accès.",
}
const Q_HERTZ: CategoryFaq = {
  q: "Quelle est la différence entre 4K 30Hz et 4K 60Hz ?",
  a: "La résolution est la même (4K). La différence est le nombre d'images par seconde : 30 ou 60. En 60Hz, la souris, le sport et les jeux sont plus fluides. Vous l'obtenez uniquement si votre source et votre écran le prennent aussi en charge.",
}
const Q_PILOTE: CategoryFaq = {
  q: "Faut-il un logiciel ou des pilotes ?",
  a: "Non. Les câbles et adaptateurs sont plug & play : branchez, choisissez la bonne entrée sur votre écran et c'est prêt.",
}
const Q_SENS: CategoryFaq = {
  q: "Puis-je aussi utiliser un câble DisplayPort vers HDMI dans l'autre sens ?",
  a: "Non. Le câble fonctionne d'une source DisplayPort vers un écran HDMI. Pour relier une source HDMI à un écran DisplayPort, il vous faut un adaptateur HDMI vers DisplayPort ; celui-ci est actif et alimenté par USB.",
}
const Q_COUPLEUR_1_2: CategoryFaq = {
  q: "Un coupleur 1 vers 2 transforme-t-il un port Internet en deux connexions ?",
  a: "Non. Un coupleur 1 vers 2 n'est pas un switch réseau : il ne permet pas de relier deux appareils à Internet en même temps sur un seul port. Pour cela, il vous faut un switch.",
}
const Q_CAT6_10G: CategoryFaq = {
  q: "Un câble CAT6 peut-il aussi atteindre 10 Gbps ?",
  a: CAT6_10G,
}

export const frCategories: Record<string, CategoryContent> = {
  netwerkkabels: {
    intro:
      "Câbles Internet RJ45 pour une connexion filaire stable : CAT6, CAT7 et CAT8, plats ou ronds, de 0,5 à 30 mètres. Et des coupleurs pour les rallonger.",
    sections: [
      {
        heading: "Quel câble réseau vous faut-il ?",
        paragraphs: [
          "Un câble réseau (aussi appelé câble Internet, câble Ethernet ou câble UTP) relie directement votre modem ou routeur à un PC, un ordinateur portable, un téléviseur connecté, une console de jeux ou un point d'accès. Vous ne dépendez alors pas du wifi.",
          "Choisissez d'abord la catégorie : elle détermine la vitesse maximale du câble. Choisissez ensuite la forme (plat ou rond) et la longueur. Tous les câbles ont un connecteur RJ45 de chaque côté et fonctionnent sans installation : branchez, c'est prêt.",
        ],
      },
      {
        heading: "Plat ou rond ?",
        items: [
          "Câble plat : fin et souple, facile à dissimuler le long d'une plinthe, dans une goulotte ou derrière un bureau.",
          "Câble rond : le modèle classique, pour une place fixe près de votre routeur, de votre switch ou de votre bureau.",
        ],
      },
      {
        heading: "Choisir la bonne longueur",
        paragraphs: [
          "Mesurez le trajet que le câble va suivre, donc le long de la plinthe et dans les angles, pas la ligne droite. Prenez ensuite la longueur juste au-dessus : un câble trop tendu tire sur les connecteurs.",
          "Un câble est un peu trop court ? Avec un coupleur 1 vers 1, vous raccordez deux câbles réseau l'un à l'autre.",
        ],
      },
    ],
    table: {
      caption: "Nos câbles réseau par catégorie",
      head: ["Catégorie", "Vitesse jusqu'à", "Modèle", "Longueurs"],
      rows: [
        ["CAT6", "1000 Mbps", "Plat, noir ou blanc", "0,5 à 30 mètres"],
        ["CAT7", "10 Gbps", "Plat, noir", "0,5 à 30 mètres"],
        ["CAT8", "40 Gbps", "Plat ou rond, noir", "0,5 à 30 mètres"],
      ],
    },
    faq: [
      {
        q: "Quelle est la différence entre CAT6, CAT7 et CAT8 ?",
        a: "La catégorie indique la vitesse maximale que le câble prend en charge. Nos câbles CAT6 vont jusqu'à 1000 Mbps, les CAT7 jusqu'à 10 Gbps et les CAT8 jusqu'à 40 Gbps. Le connecteur est le même pour les trois : RJ45.",
      },
      {
        q: "Mon Internet sera-t-il plus rapide avec un câble CAT8 ?",
        a: "Uniquement si le reste de votre réseau prend aussi cette vitesse en charge. La vitesse obtenue dépend de votre abonnement Internet, de votre modem ou routeur et de l'appareil raccordé. Le câble n'est alors plus le facteur limitant.",
      },
      Q_CAT6_10G,
      {
        q: "Un câble réseau convient-il à mon modem, mon téléviseur ou ma console de jeux ?",
        a: Q_RJ45.a,
      },
      {
        q: "Puis-je raccorder deux câbles réseau l'un à l'autre ?",
        a: "Oui, avec un coupleur RJ45 1 vers 1, vous raccordez deux câbles l'un à l'autre. Il ne faut ni alimentation ni logiciel. Les coupleurs sont livrés par lot de 2 pièces.",
      },
      Q_COUPLEUR_1_2,
      qLivraison("mon câble"),
    ],
    links: [
      { label: "Câbles CAT6", href: "/categories/cat6" },
      { label: "Câbles CAT7", href: "/categories/cat7" },
      { label: "Câbles CAT8", href: "/categories/cat8" },
      { label: "Câbles réseau plats", href: "/categories/platte-netwerkkabels" },
      { label: "Coupleurs et répartiteurs", href: "/categories/rj45-koppelstukken" },
      { label: "Livraison", href: "/content/verzending" },
    ],
  },

  cat8: {
    intro:
      "Câbles réseau CAT8 RJ45, jusqu'à 40 Gbps. Plats ou ronds, noirs, de 0,5 à 30 mètres. Connexion filaire pour PC, console, téléviseur ou point d'accès.",
    sections: [
      {
        heading: "Quand choisir le CAT8 ?",
        paragraphs: [
          "Le CAT8 est la catégorie la plus rapide de notre assortiment : les câbles prennent en charge des vitesses jusqu'à 40 Gbps. Choisissez le CAT8 si le câble ne doit pas être le maillon faible, par exemple entre le modem et le routeur, vers un PC de jeu ou vers un point d'accès.",
          "Vous atteignez cette vitesse uniquement si votre modem, votre routeur, votre switch et l'appareil raccordé la prennent aussi en charge. Sinon, le câble fonctionne simplement à la vitesse du reste de votre réseau.",
        ],
      },
      {
        heading: "Plat ou rond ?",
        items: [
          "Plat : fin et souple, se pose discrètement le long des murs, des plinthes et des bureaux et dans les goulottes.",
          "Rond : le modèle classique, pour une place fixe près de votre bureau, routeur, switch ou autre équipement réseau.",
        ],
      },
      {
        heading: "Longueurs",
        paragraphs: [`Les deux modèles existent en ${LONGUEURS}. ${CONSEIL_LONGUEUR}`],
      },
    ],
    table: {
      caption: "Nos câbles CAT8",
      head: ["Modèle", "Couleur", "Vitesse jusqu'à", "Longueurs"],
      rows: [
        ["Plat", "Noir", "40 Gbps", "0,5 à 30 mètres"],
        ["Rond", "Noir", "40 Gbps", "0,5 à 30 mètres"],
      ],
    },
    faq: [
      {
        q: "Le CAT8 est-il utile à la maison ?",
        a: "Pour beaucoup de réseaux domestiques, le CAT6 (jusqu'à 1000 Mbps) est assez rapide. Choisissez le CAT8 si vous voulez de la marge pour des vitesses plus élevées, ou si vous dissimulez le câble et ne voulez pas le remplacer plus tard. La vitesse ne dépassera pas ce que permettent votre abonnement et vos appareils.",
      },
      {
        q: "Un câble CAT8 fonctionne-t-il avec un ancien routeur ou modem ?",
        a: "Oui. Le connecteur est un RJ45, le même que pour le CAT6 et le CAT7. Le câble fonctionne alors à la vitesse que votre routeur ou modem prend en charge.",
      },
      {
        q: "Quelle est la différence entre le câble CAT8 plat et le rond ?",
        a: "Les deux prennent en charge jusqu'à 40 Gbps et ont des connecteurs RJ45. Le câble plat est plus fin et plus facile à dissimuler ; le rond est le modèle classique pour une place fixe.",
      },
      {
        q: "Puis-je rallonger un câble CAT8 ?",
        a: "Oui, avec un coupleur RJ45 1 vers 1, vous raccordez deux câbles l'un à l'autre. Il ne faut ni alimentation ni logiciel.",
      },
      qLivraison("mon câble"),
    ],
    links: [
      { label: "Câbles réseau", href: "/categories/netwerkkabels" },
      { label: "Câbles réseau plats", href: "/categories/platte-netwerkkabels" },
      { label: "Câbles CAT6", href: "/categories/cat6" },
      { label: "Coupleurs et répartiteurs", href: "/categories/rj45-koppelstukken" },
      { label: "Livraison", href: "/content/verzending" },
    ],
  },

  cat6: {
    intro:
      "Câbles réseau CAT6 avec connecteur RJ45, jusqu'à 1000 Mbps. Plats, noirs ou blancs, de 0,5 à 30 mètres. Pour Internet, streaming, jeux et télétravail.",
    sections: [
      {
        heading: "Quand le CAT6 suffit-il ?",
        paragraphs: [
          "Nos câbles CAT6 prennent en charge des vitesses jusqu'à 1000 Mbps (1 Gbps). Pour Internet, le streaming, les jeux, les appels vidéo et le télétravail, c'est un choix logique.",
          "La vitesse que vous obtenez réellement dépend de vos appareils et de votre abonnement Internet. Si vous voulez de la marge au-delà de 1 Gbps, regardez du côté du CAT7 ou du CAT8.",
        ],
      },
      {
        heading: "CAT6 et 10 Gbps",
        paragraphs: [
          CAT6_10G,
          "Vous voulez être sûr de dépasser 1 Gbps ? Choisissez alors le CAT7 (jusqu'à 10 Gbps) ou le CAT8 (jusqu'à 40 Gbps).",
        ],
      },
      {
        heading: "Noir ou blanc ?",
        paragraphs: [
          "Tous les câbles CAT6 sont plats et se posent donc discrètement le long des murs, des plinthes et des bureaux. Vous avez le choix entre noir et blanc : le blanc se fond le long d'une plinthe ou d'un encadrement de porte de couleur blanche, le noir derrière un meuble TV ou un bureau.",
        ],
      },
      {
        heading: "Longueurs",
        paragraphs: [`Les deux couleurs existent en ${LONGUEURS}. ${CONSEIL_LONGUEUR}`],
      },
    ],
    table: {
      caption: "Nos câbles CAT6",
      head: ["Couleur", "Modèle", "Vitesse jusqu'à", "Longueurs"],
      rows: [
        ["Noir", "Plat", "1000 Mbps", "0,5 à 30 mètres"],
        ["Blanc", "Plat", "1000 Mbps", "0,5 à 30 mètres"],
      ],
    },
    faq: [
      {
        q: "Le CAT6 est-il assez rapide pour mon abonnement Internet ?",
        a: "Le CAT6 prend en charge jusqu'à 1000 Mbps. Si vous avez un abonnement jusqu'à 1 Gbit/s, le câble n'est pas le facteur limitant. Pour des abonnements ou des appareils plus rapides, choisissez le CAT7 (jusqu'à 10 Gbps) ou le CAT8 (jusqu'à 40 Gbps).",
      },
      Q_CAT6_10G,
      {
        q: "Quelle est la différence entre CAT6 et CAT8 ?",
        a: "La vitesse maximale : jusqu'à 1000 Mbps pour le CAT6, jusqu'à 40 Gbps pour le CAT8. Le connecteur (RJ45) est le même, les deux conviennent donc aux mêmes appareils.",
      },
      {
        q: "Comment bien dissimuler un câble réseau plat ?",
        a: "Posez le câble le long de la plinthe, le long du mur, derrière votre bureau ou dans une goulotte. Comme il est plat et souple, il suit facilement les angles. Choisissez le blanc ou le noir, selon le support.",
      },
      Q_RJ45,
      qLivraison("mon câble"),
    ],
    links: [
      { label: "Câbles réseau", href: "/categories/netwerkkabels" },
      { label: "Câbles réseau plats", href: "/categories/platte-netwerkkabels" },
      { label: "Câbles CAT8", href: "/categories/cat8" },
      { label: "Coupleurs et répartiteurs", href: "/categories/rj45-koppelstukken" },
      { label: "Livraison", href: "/content/verzending" },
    ],
  },

  "platte-netwerkkabels": {
    intro:
      "Câbles réseau plats en CAT6, CAT7 et CAT8, noirs ou blancs, de 0,5 à 30 mètres. Fins et souples : discrets le long d'une plinthe, d'un mur ou d'un bureau.",
    sections: [
      {
        heading: "Pourquoi un câble réseau plat ?",
        paragraphs: [
          "Un câble réseau plat est fin et souple. Vous le posez le long d'une plinthe ou d'un mur, derrière un bureau ou dans une goulotte, et il suit facilement les angles. Vous avez ainsi une connexion filaire sans gros câble apparent.",
          "Chaque côté a un connecteur RJ45 classique. Le câble fonctionne donc avec les mêmes appareils qu'un câble réseau rond : branchez, c'est prêt.",
        ],
      },
      {
        heading: "Quelle catégorie choisir ?",
        items: [
          "CAT6 : jusqu'à 1000 Mbps, en noir ou blanc.",
          "CAT7 : jusqu'à 10 Gbps, en noir.",
          "CAT8 : jusqu'à 40 Gbps, en noir.",
        ],
      },
      {
        heading: "La bonne longueur",
        paragraphs: [`Tous les câbles plats existent en ${LONGUEURS}. ${CONSEIL_LONGUEUR}`],
      },
    ],
    table: {
      caption: "Nos câbles réseau plats",
      head: ["Catégorie", "Vitesse jusqu'à", "Couleur", "Longueurs"],
      rows: [
        ["CAT6", "1000 Mbps", "Noir ou blanc", "0,5 à 30 mètres"],
        ["CAT7", "10 Gbps", "Noir", "0,5 à 30 mètres"],
        ["CAT8", "40 Gbps", "Noir", "0,5 à 30 mètres"],
      ],
    },
    faq: [
      {
        q: "Un câble réseau plat est-il aussi rapide qu'un rond ?",
        a: "Chez nous, oui : le câble CAT8 plat et le rond prennent tous deux en charge jusqu'à 40 Gbps. C'est la catégorie qui détermine la vitesse maximale, pas la forme.",
      },
      {
        q: "Quel câble réseau plat existe en blanc ?",
        a: "Le câble CAT6 plat existe en blanc et en noir. Les CAT7 et CAT8 sont noirs.",
      },
      {
        q: "Comment bien dissimuler un câble réseau plat ?",
        a: "Posez le câble le long de la plinthe, le long du mur, derrière votre bureau ou dans une goulotte. Comme il est plat et souple, il suit facilement les angles.",
      },
      Q_RJ45,
      {
        q: "Que faire si le câble est un peu trop court ?",
        a: "Avec un coupleur RJ45 1 vers 1, vous raccordez deux câbles réseau l'un à l'autre. Il ne faut ni alimentation ni logiciel.",
      },
      qLivraison("mon câble"),
    ],
    links: [
      { label: "Câbles réseau", href: "/categories/netwerkkabels" },
      { label: "Câbles CAT6", href: "/categories/cat6" },
      { label: "Câbles CAT7", href: "/categories/cat7" },
      { label: "Câbles CAT8", href: "/categories/cat8" },
      { label: "Coupleurs et répartiteurs", href: "/categories/rj45-koppelstukken" },
    ],
  },

  "rj45-koppelstukken": {
    intro:
      "Coupleurs RJ45 pour rallonger ou raccorder des câbles réseau. 1 vers 1 et 1 vers 2, noirs, par lot de 2 pièces. Sans alimentation ni logiciel.",
    sections: [
      {
        heading: "À quoi sert un coupleur ?",
        paragraphs: [
          "Un coupleur a des prises RJ45 dans lesquelles vous enclenchez vos câbles réseau. Il ne faut ni outil, ni alimentation, ni logiciel. Il est compact et noir, et facile à dissimuler derrière un bureau, un meuble TV ou un routeur.",
        ],
      },
      {
        heading: "1 vers 1 ou 1 vers 2 ?",
        items: [
          "1 vers 1 : relie deux câbles réseau pour en faire un seul câble plus long. Pratique si un câble Internet est un peu trop court.",
          "1 vers 2 : un raccord RJ45 compact pour ranger vos câbles. Attention : ce n'est pas un switch réseau et il ne transforme pas un port Internet en deux connexions Internet simultanées.",
        ],
      },
      {
        heading: "Où les utiliser ?",
        items: [
          "À votre poste de télétravail ou au bureau.",
          "Dans l'armoire du modem ou le coin du routeur.",
          "Derrière le meuble TV, près d'un téléviseur connecté ou d'une console de jeux.",
        ],
      },
    ],
    table: {
      caption: "Nos coupleurs",
      head: ["Type", "Utilisation", "Connectique", "Par emballage"],
      rows: [
        ["1 vers 1", "Rallonger deux câbles réseau", "RJ45 vers RJ45", "2 pièces"],
        ["1 vers 2", "Rangement des câbles, pas un switch réseau", "RJ45 vers RJ45", "2 pièces"],
      ],
    },
    faq: [
      {
        q: "Comment rallonger un câble réseau ?",
        a: "Enclenchez le câble existant d'un côté d'un coupleur 1 vers 1 et un deuxième câble de l'autre côté. L'ensemble fonctionne ensuite comme un seul câble plus long, sans alimentation ni logiciel.",
      },
      Q_COUPLEUR_1_2,
      {
        q: "Un coupleur a-t-il besoin de courant ?",
        a: "Non. Vous l'utilisez directement, sans adaptateur, câble d'alimentation ni installation.",
      },
      {
        q: "Un coupleur fonctionne-t-il avec des câbles CAT6, CAT7 et CAT8 ?",
        a: "Les coupleurs sont conçus pour les câbles réseau RJ45 standard. Tous nos câbles CAT6, CAT7 et CAT8 ont des connecteurs RJ45 et sont donc compatibles.",
      },
      {
        q: "Combien de coupleurs contient un emballage ?",
        a: "Deux. Le coupleur 1 vers 1 et le coupleur 1 vers 2 sont tous deux livrés par lot de 2 pièces, pratique pour plusieurs endroits ou comme réserve.",
      },
      qLivraison("mon coupleur"),
    ],
    links: [
      { label: "Câbles réseau", href: "/categories/netwerkkabels" },
      { label: "Câbles réseau plats", href: "/categories/platte-netwerkkabels" },
      { label: "Câbles CAT8", href: "/categories/cat8" },
      { label: "Livraison", href: "/content/verzending" },
    ],
  },

  displayport: {
    intro:
      "Câbles et adaptateurs DisplayPort vers HDMI, VGA ou DisplayPort. Reliez votre PC ou portable à un écran, un téléviseur ou un projecteur. Plug & play.",
    sections: [
      {
        heading: "Quel câble DisplayPort vous faut-il ?",
        paragraphs: [
          "Regardez d'abord quelle est la connectique de votre écran. Votre PC, ordinateur portable, station d'accueil ou carte graphique a la sortie DisplayPort ; le câble ou l'adaptateur détermine la connectique d'arrivée.",
        ],
        items: [
          "Écran avec HDMI : DisplayPort vers HDMI, en câble ou en adaptateur.",
          "Écran avec DisplayPort : un câble DisplayPort vers DisplayPort.",
          "Ancien écran ou projecteur avec VGA : un câble adaptateur DisplayPort vers VGA (Full HD, 60Hz).",
        ],
      },
      {
        heading: "Câble ou adaptateur ?",
        items: [
          "Câble (mâle vers mâle) : un seul câble de la source à l'écran, sans raccord séparé.",
          "Adaptateur ou câble adaptateur (mâle vers femelle) : vous utilisez le câble HDMI ou VGA que vous avez déjà.",
        ],
      },
      {
        heading: "Attention au sens",
        paragraphs: [
          "Un câble DisplayPort vers HDMI fonctionne d'une source DisplayPort vers un écran HDMI. Si vous voulez l'inverse, une source HDMI sur un écran DisplayPort, il vous faut un adaptateur HDMI vers DisplayPort. Celui-ci est actif et alimenté par USB.",
        ],
      },
      {
        heading: "Résolution et hertz",
        paragraphs: [
          "Chaque produit indique la résolution maximale et le nombre de hertz (Hz), par exemple 4K 30Hz ou 4K 60Hz. Plus le nombre de hertz est élevé, plus les images en mouvement sont fluides. Vous l'obtenez uniquement si votre source et votre écran le prennent aussi en charge.",
        ],
      },
    ],
    table: {
      caption: "Nos câbles et adaptateurs DisplayPort",
      head: ["Connexion", "Image jusqu'à", "Modèle"],
      rows: [
        ["DisplayPort vers HDMI", "4K 30Hz, 4K 60Hz, 4K 120Hz ou 8K 60Hz", "Câble de 1 à 3 mètres, adaptateur ou câble adaptateur"],
        ["DisplayPort vers DisplayPort", "16K 120Hz", "Câble de 1, 2 ou 3 mètres"],
        ["DisplayPort vers VGA", "Full HD 60Hz", "Câble adaptateur"],
        ["HDMI vers DisplayPort", "4K 60Hz", "Adaptateur actif ou câble avec alimentation USB"],
      ],
    },
    faq: [
      {
        q: "Le DisplayPort vers HDMI transmet-il aussi le son ?",
        a: "Oui. L'image et le son passent ensemble par HDMI, si les deux appareils le permettent.",
      },
      Q_SENS,
      Q_HERTZ,
      Q_PILOTE,
      {
        q: "Mon ordinateur portable a un port plus petit. Que faire ?",
        a: "Votre ordinateur portable a alors peut-être un Mini DisplayPort. Un connecteur DisplayPort classique n'y entre pas. Pour cela, nous avons des câbles et adaptateurs Mini DisplayPort distincts.",
      },
      qLivraison("mon câble ou mon adaptateur"),
    ],
    links: [
      { label: "DisplayPort vers HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Audio et vidéo", href: "/categories/audio-video" },
      { label: "Livraison", href: "/content/verzending" },
    ],
  },

  "displayport-naar-hdmi": {
    intro:
      "Câbles et adaptateurs DisplayPort vers HDMI. Reliez un PC ou portable à un téléviseur, un écran ou un projecteur HDMI. 4K et 8K, plug & play.",
    sections: [
      {
        heading: "Câble, adaptateur ou câble adaptateur ?",
        items: [
          "Câble (DisplayPort mâle vers HDMI mâle) : tout en un. Pas besoin d'adaptateur séparé ni de câble HDMI supplémentaire. Longueurs : 1, 1,8, 2 et 3 mètres.",
          "Adaptateur compact (DisplayPort mâle vers HDMI femelle) : un petit raccord dans lequel vous branchez votre propre câble HDMI.",
          "Câble adaptateur : un petit bout de câble avec une prise HDMI, lui aussi pour votre propre câble HDMI.",
        ],
      },
      {
        heading: "Quelle résolution choisir ?",
        paragraphs: [
          "Nos produits DisplayPort vers HDMI existent en 4K 30Hz, 4K 60Hz, 4K 120Hz et 8K 60Hz. Choisissez ce que votre écran prend en charge. Une version supérieure fonctionne aussi sur un écran de résolution inférieure ; à l'inverse, un câble 4K 30Hz limite un écran 4K 60Hz à 30 images par seconde.",
        ],
      },
      {
        heading: "Uniquement de DisplayPort vers HDMI",
        paragraphs: [
          "Vous branchez le côté DisplayPort sur la source (PC, ordinateur portable, station d'accueil ou carte graphique) et le côté HDMI sur l'écran. L'inverse ne fonctionne pas : pour une source HDMI sur un écran DisplayPort, il existe l'adaptateur HDMI vers DisplayPort avec alimentation USB.",
        ],
      },
      {
        heading: "Modèles",
        paragraphs: [
          "En plus du modèle standard, il existe des adaptateurs avec un boîtier en aluminium et des câbles avec une gaine en nylon solide et souple, pour un usage plus intensif.",
        ],
      },
    ],
    table: {
      caption: "DisplayPort vers HDMI : nos modèles",
      head: ["Modèle", "Image jusqu'à", "Longueur"],
      rows: [
        ["Câble", "4K 30Hz, 4K 60Hz, 4K 120Hz ou 8K 60Hz", "1, 1,8, 2 ou 3 mètres"],
        ["Adaptateur compact", "4K 30Hz ou 4K 60Hz", "Sans câble"],
        ["Câble adaptateur", "4K 30Hz, 4K 60Hz ou 8K 60Hz", "Câble court"],
      ],
    },
    faq: [
      {
        q: "Un câble DisplayPort vers HDMI transmet-il aussi le son ?",
        a: "Oui. L'image et le son passent ensemble par HDMI, si les deux appareils le permettent.",
      },
      Q_SENS,
      Q_HERTZ,
      {
        q: "Puis-je ainsi relier mon PC à un téléviseur ?",
        a: "Oui. Les câbles et adaptateurs conviennent aux écrans, téléviseurs et projecteurs avec une entrée HDMI. Sur le téléviseur, choisissez l'entrée HDMI dans laquelle vous avez branché le câble.",
      },
      Q_PILOTE,
      qLivraison("mon câble ou mon adaptateur"),
    ],
    links: [
      { label: "DisplayPort", href: "/categories/displayport" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Audio et vidéo", href: "/categories/audio-video" },
      { label: "Livraison", href: "/content/verzending" },
    ],
  },

  "mini-displayport": {
    intro:
      "Câbles et adaptateurs Mini DisplayPort vers HDMI et DisplayPort. Reliez votre portable ou PC à un écran, un téléviseur ou un projecteur.",
    sections: [
      {
        heading: "Avez-vous un Mini DisplayPort ?",
        paragraphs: [
          "Le Mini DisplayPort est la petite version du DisplayPort. Vérifiez la sortie de votre ordinateur portable ou PC avant de commander : un connecteur Mini DisplayPort n'entre pas dans un port DisplayPort classique, et l'inverse non plus.",
        ],
      },
      {
        heading: "Vers HDMI ou vers DisplayPort ?",
        items: [
          "Écran avec HDMI : un câble Mini DisplayPort vers HDMI de 1,8 ou 3 mètres, ou un câble adaptateur pour votre propre câble HDMI. En 4K 30Hz et 4K 60Hz.",
          "Écran avec DisplayPort : un câble Mini DisplayPort vers DisplayPort de 1, 2 ou 3 mètres.",
          "Adaptateur : un adaptateur en aluminium de Mini DisplayPort vers DisplayPort, ou de DisplayPort vers Mini DisplayPort (4K 60Hz).",
        ],
      },
      {
        heading: "Câble ou câble adaptateur ?",
        paragraphs: [
          "Avec un câble, vous allez directement de votre ordinateur portable à l'écran. Un câble adaptateur est court et a une prise HDMI : vous l'utilisez avec un écran HDMI ou avec un câble HDMI séparé que vous avez déjà.",
        ],
      },
    ],
    table: {
      caption: "Nos câbles et adaptateurs Mini DisplayPort",
      head: ["Connexion", "Image jusqu'à", "Modèle"],
      rows: [
        ["Mini DisplayPort vers HDMI", "4K 30Hz ou 4K 60Hz", "Câble de 1,8 ou 3 mètres, ou câble adaptateur"],
        ["Mini DisplayPort vers DisplayPort", "16K 60Hz", "Câble de 1, 2 ou 3 mètres"],
        ["Mini DisplayPort et DisplayPort, adaptateur", "4K 60Hz", "Adaptateur en aluminium"],
      ],
    },
    faq: [
      {
        q: "Le Mini DisplayPort vers HDMI transmet-il aussi le son ?",
        a: "Oui, les câbles et adaptateurs conviennent à l'image et au son, si votre appareil transmet l'audio via Mini DisplayPort.",
      },
      {
        q: "Puis-je utiliser le câble adaptateur avec mon propre câble HDMI ?",
        a: "Oui. Le câble adaptateur a une prise HDMI. Vous y branchez votre propre câble HDMI, ou vous le raccordez à un écran avec un câble HDMI fixe.",
      },
      Q_HERTZ,
      Q_PILOTE,
      qLivraison("mon câble ou mon adaptateur"),
    ],
    links: [
      { label: "DisplayPort", href: "/categories/displayport" },
      { label: "DisplayPort vers HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Audio et vidéo", href: "/categories/audio-video" },
      { label: "Livraison", href: "/content/verzending" },
    ],
  },

  "audio-video": {
    intro:
      "Câbles et adaptateurs pour relier votre PC ou portable à un écran, un téléviseur ou un projecteur. De DisplayPort ou Mini DisplayPort vers HDMI ou VGA.",
    sections: [
      {
        heading: "Comment trouver le bon câble",
        paragraphs: [
          "Regardez deux connectiques : la sortie de votre ordinateur et l'entrée de votre écran. Le câble ou l'adaptateur fait le lien entre les deux.",
        ],
        items: [
          "Votre ordinateur a une sortie DisplayPort et votre écran une entrée HDMI : choisissez DisplayPort vers HDMI.",
          "Votre ordinateur a le Mini DisplayPort, plus petit, et votre écran le HDMI : choisissez Mini DisplayPort vers HDMI.",
          "Votre ordinateur a le DisplayPort et votre ancien moniteur ou projecteur le VGA : choisissez DisplayPort vers VGA.",
        ],
      },
      {
        heading: "Câble, adaptateur ou câble adaptateur ?",
        items: [
          "Câble : il va directement de votre ordinateur à l'écran.",
          "Adaptateur : une petite pièce dans laquelle vous branchez votre propre câble HDMI.",
          "Câble adaptateur : même principe, mais avec un petit bout de câble. Il exerce moins de pression sur le port de votre ordinateur portable.",
        ],
      },
      {
        heading: "Résolution, hertz et sens",
        paragraphs: [
          "Chaque produit indique la meilleure image qu'il prend en charge, par exemple 4K 30Hz ou 4K 60Hz. Votre ordinateur et votre écran doivent aussi la prendre en charge.",
          "Les câbles fonctionnent dans un seul sens : de l'ordinateur vers l'écran. Vérifiez donc de quel côté se trouve le DisplayPort et de quel côté le HDMI ou le VGA.",
        ],
      },
    ],
    table: {
      caption: "De votre ordinateur à votre écran",
      head: ["Connexion", "Image jusqu'à", "Son", "Modèle"],
      rows: [
        ["DisplayPort vers HDMI", "4K 30Hz, 4K 60Hz, 4K 120Hz ou 8K 60Hz", "Oui, si vos appareils le prennent en charge", "Câble, adaptateur ou câble adaptateur"],
        ["Mini DisplayPort vers HDMI", "4K 30Hz ou 4K 60Hz", "Oui, si vos appareils le prennent en charge", "Câble ou câble adaptateur"],
        ["DisplayPort vers VGA", "Full HD 60Hz", "Non", "Câble adaptateur"],
      ],
    },
    faq: [
      {
        q: "Comment savoir si j'ai du DisplayPort ou du HDMI ?",
        a: "Un connecteur DisplayPort a un seul coin biseauté, un connecteur HDMI se rétrécit des deux côtés. Le nom figure souvent à côté du port. Le Mini DisplayPort est nettement plus petit et presque carré.",
      },
      {
        q: "Aurai-je aussi le son sur mon téléviseur ou moniteur ?",
        a: "Par HDMI, oui, si votre ordinateur et votre écran le prennent en charge. Choisissez ensuite l'écran comme sortie audio sur votre ordinateur. Le VGA transmet uniquement l'image.",
      },
      {
        q: "Puis-je encore utiliser un ancien moniteur ou projecteur VGA ?",
        a: "Oui, avec un câble adaptateur DisplayPort vers VGA. Il va jusqu'au Full HD à 60Hz. Il vous faut aussi un câble VGA séparé, qui n'est pas fourni.",
      },
      Q_HERTZ,
      Q_PILOTE,
      qLivraison("mon câble ou mon adaptateur"),
    ],
    links: [
      { label: "DisplayPort", href: "/categories/displayport" },
      { label: "DisplayPort vers HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Livraison", href: "/content/verzending" },
    ],
  },
}
