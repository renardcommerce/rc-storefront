// CONCEPT: Franse koopgidsen, nog niet nagelezen door een Franstalige.
// Sleutel = slug uit ../guides.ts. Zelfde blokken, volgorde en links als de Nederlandse gidsen.
import type { ContentPage } from "../pages"

const LONGUEURS = "0,5, 1, 1,5, 2, 3, 5, 10, 15, 20, 25 et 30 mètres"

// Zie CAT6_10G_STANDAARD en CAT6_10G_ONZE_KABELS in ../category-texts.ts.
const CAT6_10G_NORME =
  "Le CAT6 atteint 1 Gbps. Sur une courte distance, jusqu'à environ 55 mètres, la norme CAT6 permet aussi d'aller jusqu'à 10 Gbps, si les appareils des deux côtés le prennent en charge."
const CAT6_10G_NOS_CABLES =
  "Nos câbles CAT6 sont spécifiés jusqu'à 1000 Mbps : basez votre choix sur cette valeur."

export const frGuides: Record<string, ContentPage> = {
  "welke-netwerkkabel-heb-ik-nodig": {
    title: "Quel câble réseau me faut-il ?",
    description:
      "Le bon câble réseau en trois étapes : la catégorie (CAT6, CAT7 ou CAT8), plat ou rond, et la longueur. Avec une aide rapide pour choisir.",
    blocks: [
      {
        type: "p",
        text: "Un câble réseau se choisit en trois étapes : la catégorie, la forme et la longueur. Vous n'avez pas à choisir le connecteur. Tous les câbles réseau de notre boutique ont un connecteur RJ45 des deux côtés, la connexion standard des modems, routeurs, switchs, PC, ordinateurs portables, téléviseurs connectés, consoles de jeux et points d'accès.",
      },
      { type: "h", text: "Étape 1 : choisissez la catégorie" },
      {
        type: "p",
        text: "La catégorie (CAT) indique la vitesse maximale que le câble prend en charge.",
      },
      {
        type: "ul",
        items: [
          "CAT6 : jusqu'à 1000 Mbps. Pour Internet, le streaming, les jeux et le télétravail.",
          "CAT7 : jusqu'à 10 Gbps. Pour ceux qui veulent de la marge au-delà de 1 Gbps.",
          "CAT8 : jusqu'à 40 Gbps. Le câble le plus rapide de notre gamme.",
        ],
      },
      {
        type: "p",
        text: "Un câble plus rapide n'accélère pas automatiquement votre connexion Internet. La vitesse obtenue dépend de votre abonnement, de votre modem ou routeur et de l'appareil que vous raccordez. Il faut seulement que le câble ne soit pas le maillon faible.",
      },
      { type: "h", text: "Étape 2 : plat ou rond" },
      {
        type: "ul",
        items: [
          "Plat : fin et souple. Facile à poser discrètement le long d'une plinthe, d'un mur ou derrière un bureau. Les câbles plats existent en CAT6, CAT7 et CAT8.",
          "Rond : la forme classique, pour une place fixe près de votre routeur, de votre switch ou de votre bureau. Le câble rond existe en CAT8.",
        ],
      },
      {
        type: "p",
        text: "Chez nous, la forme ne change rien à la vitesse : les câbles CAT8 plat et rond prennent tous les deux en charge jusqu'à 40 Gbps.",
      },
      { type: "h", text: "Étape 3 : la longueur" },
      {
        type: "p",
        text: `Mesurez le trajet réel du câble : le long de la plinthe, autour de l'encadrement de la porte, puis jusqu'à l'appareil. C'est presque toujours plus long que la ligne droite. Prenez ensuite la première longueur au-dessus. Nos câbles existent en ${LONGUEURS}.`,
      },
      {
        type: "p",
        text: "Un câble trop tendu tire sur les connecteurs et sur les ports de vos appareils. Mieux vaut un câble trop long d'un demi-mètre que trop court de dix centimètres. Les câbles sont prévus pour l'intérieur.",
      },
      { type: "h", text: "Choisir rapidement" },
      {
        type: "ul",
        items: [
          "Relier un téléviseur, une console de jeux ou un PC au modem : un CAT6 plat, dans la longueur mesurée.",
          "Un câble que vous dissimulez pour des années : CAT7 ou CAT8, pour garder de la marge si votre réseau devient plus rapide.",
          "Un câble court entre le modem, le routeur et le switch : un CAT8 de 0,5 ou 1 mètre.",
          "Des plinthes ou des encadrements de porte blancs : un CAT6 blanc.",
        ],
      },
      { type: "h", text: "Le câble est quand même trop court ?" },
      {
        type: "p",
        text: "Avec un coupleur RJ45 1 vers 1, vous raccordez deux câbles réseau l'un à l'autre. Il ne faut ni alimentation ni logiciel.",
      },
      { type: "link", text: "Voir tous les câbles réseau", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "Voir les coupleurs",
        href: "/categories/rj45-koppelstukken",
        variant: "secondary",
      },
    ],
  },

  "verschil-cat6-cat7-cat8": {
    title: "CAT6, CAT7 ou CAT8 : quelle est la différence ?",
    description:
      "CAT6, CAT7 et CAT8 comparés : la vitesse, la forme et quand choisir chaque catégorie. Le même connecteur RJ45, mais une autre vitesse maximale.",
    blocks: [
      {
        type: "p",
        text: "CAT6, CAT7 et CAT8 sont des catégories de câbles réseau. Plus le chiffre est élevé, plus la vitesse maximale prise en charge par le câble est élevée. Le connecteur est le même pour les trois : RJ45. Vous les branchez donc sur les mêmes appareils et vous pouvez les combiner.",
      },
      { type: "h", text: "Les différences en bref" },
      {
        type: "ul",
        items: [
          "CAT6 : jusqu'à 1000 Mbps. Plat, en noir ou blanc.",
          "CAT7 : jusqu'à 10 Gbps. Plat, en noir.",
          "CAT8 : jusqu'à 40 Gbps. Plat ou rond, en noir.",
        ],
      },
      {
        type: "p",
        text: "Les trois existent dans des longueurs de 0,5 à 30 mètres.",
      },
      { type: "h", text: "Le CAT6 et les 10 Gbps" },
      { type: "p", text: CAT6_10G_NORME },
      {
        type: "p",
        text: `${CAT6_10G_NOS_CABLES} Si vous voulez être certain de dépasser 1 Gbps, choisissez un câble CAT7 ou CAT8.`,
      },
      { type: "h", text: "Qu'est-ce que cela change pour vous ?" },
      {
        type: "p",
        text: "Un réseau est aussi rapide que son maillon le plus lent. Ce maillon est le plus souvent votre abonnement Internet, votre modem ou l'appareil lui-même, et non le câble. Avec un abonnement jusqu'à 1 Gbps, un câble CAT6 n'est pas le facteur limitant. Un câble CAT8 n'y change rien.",
      },
      {
        type: "p",
        text: "Les catégories supérieures deviennent intéressantes si vos appareils vont au-delà de 1 Gbps, par exemple un routeur, un switch ou un PC avec un port réseau plus rapide. Là aussi, vous n'obtenez la vitesse élevée que si les appareils des deux côtés du câble la prennent en charge.",
      },
      { type: "h", text: "Quand choisir quelle catégorie ?" },
      {
        type: "ul",
        items: [
          "CAT6 : Internet, streaming, jeux et télétravail sur un réseau jusqu'à 1 Gbps. C'est aussi le bon choix si vous voulez un câble blanc.",
          "CAT7 : vous voulez de la marge au-delà de 1 Gbps, ou vous dissimulez le câble et voulez le laisser en place longtemps.",
          "CAT8 : vous voulez le câble le plus rapide, ou vous voulez un câble rond.",
        ],
      },
      { type: "h", text: "Peut-on combiner les catégories ?" },
      {
        type: "p",
        text: "Oui. Comme le connecteur est le même, vous pouvez poser un câble CAT6 vers le téléviseur et un câble CAT8 vers votre PC. Chaque connexion fonctionne à la vitesse que le câble et les appareils des deux côtés permettent.",
      },
      { type: "h", text: "Une erreur fréquente" },
      {
        type: "p",
        text: "« Avec un câble CAT8, mon wifi sera plus rapide. » C'est faux. Un câble réseau remplace le wifi pour le seul appareil que vous y raccordez. Cet appareil reçoit une connexion filaire et stable. Pour les appareils qui restent en wifi, rien ne change.",
      },
      { type: "link", text: "Voir tous les câbles réseau", href: "/categories/netwerkkabels" },
      { type: "link", text: "Voir les câbles CAT6", href: "/categories/cat6", variant: "secondary" },
      {
        type: "link",
        text: "Voir les câbles CAT8",
        href: "/categories/cat8",
        variant: "secondary",
      },
    ],
  },

  "netwerkkabel-verlengen": {
    title: "Prolonger un câble réseau : comment fonctionne un coupleur",
    description:
      "Câble réseau trop court ? Un coupleur RJ45 relie deux câbles l'un à l'autre. Voici comment faire, et la différence entre 1 vers 1 et 1 vers 2.",
    blocks: [
      {
        type: "p",
        text: "Votre câble Internet est un peu trop court, ou le téléviseur a changé de côté dans la pièce. Vous avez alors deux possibilités : poser un câble plus long, ou prolonger le câble existant avec un coupleur. La deuxième solution est vite faite : enclenchez les câbles, c'est prêt.",
      },
      { type: "h", text: "Comment prolonger un câble réseau" },
      {
        type: "ul",
        items: [
          "Enclenchez bien le câble existant dans un côté du coupleur.",
          "Enclenchez un deuxième câble réseau dans l'autre côté.",
          "Branchez l'extrémité du deuxième câble sur votre appareil.",
        ],
      },
      {
        type: "p",
        text: "Vous avez alors une seule connexion, plus longue. Il ne faut ni alimentation ni logiciel.",
      },
      { type: "h", text: "De quoi avez-vous besoin ?" },
      {
        type: "ul",
        items: [
          "Un coupleur RJ45 1 vers 1.",
          "Un deuxième câble réseau pour la longueur qui vous manque.",
        ],
      },
      {
        type: "p",
        text: "Nos coupleurs sont compacts et noirs, et sont livrés par lot de 2 pièces. C'est pratique pour un deuxième endroit dans la maison ou pour en garder un en réserve. Ils sont conçus pour les câbles réseau RJ45 standard ; tous nos câbles CAT6, CAT7 et CAT8 s'y branchent.",
      },
      { type: "h", text: "1 vers 1 ou 1 vers 2 ?" },
      {
        type: "p",
        text: "Pour prolonger un câble, il vous faut le coupleur 1 vers 1 : il relie deux câbles l'un à l'autre. Le coupleur 1 vers 2 sert à ranger vos câbles. Ce n'est pas un switch réseau et il ne transforme pas un port Internet en deux connexions Internet simultanées. Pour raccorder deux appareils en même temps sur un seul port, il vous faut un switch réseau.",
      },
      { type: "h", text: "Prolonger ou prendre un câble plus long ?" },
      {
        type: "ul",
        items: [
          "Prolonger est pratique si le premier câble est déjà dissimulé et qu'il ne vous manque que le dernier bout.",
          `Un nouveau câble plus long est plus net si vous refaites de toute façon le trajet : un seul câble, sans raccord. Nos câbles existent en ${LONGUEURS}.`,
        ],
      },
      { type: "h", text: "Trois conseils" },
      {
        type: "ul",
        items: [
          "Placez le coupleur à un endroit accessible, par exemple derrière le meuble TV ou dans l'armoire du modem.",
          "Prenez le deuxième câble un peu plus long que nécessaire, pour qu'il ne tire pas sur les connecteurs.",
          "Pour le deuxième câble, choisissez de préférence la même catégorie que le premier. La connexion fonctionne à la vitesse du câble le plus lent.",
        ],
      },
      { type: "link", text: "Voir les coupleurs", href: "/categories/rj45-koppelstukken" },
      {
        type: "link",
        text: "Voir tous les câbles réseau",
        href: "/categories/netwerkkabels",
        variant: "secondary",
      },
    ],
  },

  "platte-of-ronde-netwerkkabel": {
    title: "Câble réseau plat ou rond : lequel choisir ?",
    description:
      "Plat ou rond : chez nous, la vitesse est la même. Découvrez quand choisir un câble réseau plat, quand choisir un rond, et comment le poser discrètement.",
    blocks: [
      {
        type: "p",
        text: "Un câble réseau existe en deux formes : plat et rond. Pour nos câbles, cela ne change rien à la vitesse. Le choix dépend de l'endroit où vous posez le câble.",
      },
      { type: "h", text: "Quelle est la différence ?" },
      {
        type: "ul",
        items: [
          "Plat : fin et souple. Le câble reste à plat contre une plinthe ou un mur et suit facilement les angles.",
          "Rond : la forme classique, pour une place fixe près de votre bureau, routeur, switch ou autre équipement réseau.",
        ],
      },
      {
        type: "p",
        text: "Le connecteur est le même pour les deux : RJ45. Un câble plat et un câble rond conviennent donc aux mêmes modems, routeurs, switchs, PC, ordinateurs portables, téléviseurs connectés, consoles de jeux et points d'accès.",
      },
      { type: "h", text: "Un câble plat est-il aussi rapide qu'un câble rond ?" },
      {
        type: "p",
        text: "Chez nous, oui. C'est la catégorie qui détermine la vitesse maximale, pas la forme. Nos câbles CAT8 plat et rond prennent tous les deux en charge jusqu'à 40 Gbps. Vous n'obtenez cette vitesse que si votre modem, votre routeur, votre switch et l'appareil raccordé la prennent aussi en charge.",
      },
      { type: "h", text: "Quand choisir un câble plat ?" },
      {
        type: "ul",
        items: [
          "Vous voulez poser le câble discrètement le long d'une plinthe ou d'un mur.",
          "Le câble passe derrière un bureau ou un meuble, ou dans une goulotte.",
          "Vous voulez un câble blanc le long d'une plinthe blanche ou d'un encadrement de porte blanc : le câble CAT6 plat existe en blanc et en noir.",
          "Vous voulez choisir entre CAT6, CAT7 et CAT8 : les trois existent en câble plat.",
        ],
      },
      { type: "h", text: "Quand choisir un câble rond ?" },
      {
        type: "ul",
        items: [
          "Le câble a une place fixe près de votre bureau, de votre routeur ou de votre switch.",
          "Vous reliez des équipements réseau regroupés au même endroit, comme un routeur avec un switch ou un point d'accès.",
          "Vous voulez du CAT8 : le câble rond existe en CAT8, en noir.",
        ],
      },
      { type: "h", text: "Quelles catégories et couleurs existent ?" },
      {
        type: "ul",
        items: [
          "CAT6 : jusqu'à 1000 Mbps. Plat, en noir ou blanc.",
          "CAT7 : jusqu'à 10 Gbps. Plat, en noir.",
          "CAT8 : jusqu'à 40 Gbps. Plat ou rond, en noir.",
        ],
      },
      {
        type: "p",
        text: `Toutes les versions existent en ${LONGUEURS}.`,
      },
      { type: "h", text: "Comment poser le câble discrètement" },
      {
        type: "ul",
        items: [
          "Mesurez le trajet réel du câble, donc le long de la plinthe et dans les angles, et prenez la première longueur au-dessus.",
          "Évitez les plis serrés et veillez à ce que le câble ne soit coincé nulle part.",
          "Ne laissez pas le câble longtemps sous une porte ou sous des meubles lourds.",
          "Veillez à ce que le câble ne tire pas sur les connecteurs.",
          "Les câbles sont prévus pour l'intérieur.",
        ],
      },
      { type: "link", text: "Voir les câbles réseau plats", href: "/categories/platte-netwerkkabels" },
      { type: "link", text: "Voir les câbles CAT8", href: "/categories/cat8", variant: "secondary" },
    ],
  },

  "displayport-naar-hdmi-kabel-of-adapter": {
    title: "DisplayPort vers HDMI : câble ou adaptateur ?",
    description:
      "PC ou portable avec DisplayPort, écran avec HDMI : câble, adaptateur compact ou câble adaptateur ? Les différences et les points à vérifier.",
    blocks: [
      {
        type: "p",
        text: "Votre PC, ordinateur portable ou carte graphique a une sortie DisplayPort et votre écran, téléviseur ou projecteur a une entrée HDMI. Vous pouvez les relier de trois manières : avec un câble, avec un adaptateur compact ou avec un câble adaptateur. Les trois sont plug & play : il n'est généralement pas nécessaire d'installer un logiciel.",
      },
      { type: "h", text: "Les trois possibilités" },
      {
        type: "ul",
        items: [
          "Câble : DisplayPort mâle vers HDMI mâle. Un seul câble de votre PC à votre écran.",
          "Adaptateur compact : DisplayPort mâle vers HDMI femelle. Un petit raccord dans lequel vous branchez votre propre câble HDMI.",
          "Câble adaptateur : les mêmes connexions que l'adaptateur, avec un morceau de câble court et souple entre les deux.",
        ],
      },
      { type: "h", text: "Quand choisir un câble ?" },
      {
        type: "p",
        text: "Choisissez un câble si vous n'avez pas encore de câble HDMI, ou si vous préférez un seul câble sans raccord séparé. Le côté DisplayPort va dans votre PC ou ordinateur portable, le côté HDMI dans l'écran. Les câbles existent en 1, 1,8, 2 et 3 mètres.",
      },
      { type: "h", text: "Quand choisir un adaptateur ?" },
      {
        type: "p",
        text: "Choisissez un adaptateur si vous avez déjà un câble HDMI, par exemple un câble qui va déjà jusqu'à votre téléviseur ou projecteur. Avec un adaptateur, il vous faut toujours un câble HDMI séparé.",
      },
      {
        type: "ul",
        items: [
          "L'adaptateur compact est un seul petit bloc.",
          "Le câble adaptateur est souple. Il y a donc moins de pression sur le port de votre PC ou ordinateur portable.",
        ],
      },
      { type: "h", text: "Attention au sens" },
      {
        type: "p",
        text: "Un câble ou un adaptateur DisplayPort vers HDMI fonctionne dans un seul sens : d'une source DisplayPort vers un écran HDMI. Pour l'inverse, une source HDMI sur un écran DisplayPort, il vous faut un câble HDMI vers DisplayPort ou un adaptateur actif. Le câble et le câble adaptateur actifs sont alimentés par USB.",
      },
      { type: "h", text: "Résolution et hertz" },
      {
        type: "p",
        text: "L'image maximale est indiquée pour chaque produit. Les câbles existent pour la 4K 30Hz, la 4K 60Hz, la 4K 120Hz et la 8K 60Hz. L'adaptateur compact existe pour la 4K 30Hz et la 4K 60Hz, le câble adaptateur pour la 4K 30Hz, la 4K 60Hz et la 8K 60Hz.",
      },
      {
        type: "p",
        text: "Vous n'obtenez cette résolution que si votre source, votre écran et les réglages la prennent en charge. Avec un adaptateur, votre câble HDMI doit aussi le permettre.",
      },
      { type: "h", text: "Image et son" },
      {
        type: "p",
        text: "Par HDMI, l'image et le son vont ensemble vers votre écran, si les deux appareils le permettent.",
      },
      { type: "h", text: "Est-ce compatible avec votre PC ou ordinateur portable ?" },
      {
        type: "p",
        text: "Ces câbles et adaptateurs ont un connecteur DisplayPort classique. Il n'entre pas dans un port USB-C ou Mini DisplayPort. Si votre ordinateur portable a un Mini DisplayPort, la petite version, il existe des câbles et adaptateurs spécifiques.",
      },
      { type: "link", text: "Voir DisplayPort vers HDMI", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "Voir Mini DisplayPort",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "4k-30hz-of-60hz-displayport-naar-hdmi": {
    title: "4K à 30Hz ou 60Hz : quel câble DisplayPort vers HDMI ?",
    description:
      "La 4K 30Hz et la 4K 60Hz ont la même résolution, mais pas le même nombre d'images par seconde. Ce que cela change et quel câble ou adaptateur choisir.",
    blocks: [
      {
        type: "p",
        text: "Sur un câble DisplayPort vers HDMI, vous lisez par exemple 4K 30Hz ou 4K 60Hz. La résolution est la même : 4K. La différence se trouve dans le nombre de hertz.",
      },
      { type: "h", text: "Que signifie hertz ?" },
      {
        type: "p",
        text: "Le hertz (Hz) est le nombre d'images par seconde que votre écran affiche. À 30Hz, il y en a 30 ; à 60Hz, il y en a 60. Plus il y a d'images par seconde, plus les mouvements paraissent fluides.",
      },
      { type: "h", text: "Quelle différence voyez-vous ?" },
      {
        type: "p",
        text: "À 60Hz, la souris, le sport et les jeux sont plus fluides qu'à 30Hz. Sur une image fixe, comme une diapositive dans une présentation, vous ne voyez pas la différence : l'image est tout aussi nette.",
      },
      { type: "h", text: "Quand choisir 60Hz ?" },
      {
        type: "ul",
        items: [
          "Vous travaillez toute la journée sur l'écran avec une souris et un clavier.",
          "Vous regardez du sport ou vous jouez à des jeux vidéo.",
          "Votre écran et votre PC ou ordinateur portable prennent en charge la 4K 60Hz et vous voulez en profiter.",
        ],
      },
      { type: "h", text: "Toute la chaîne compte" },
      {
        type: "p",
        text: "Vous n'obtenez la 4K 60Hz que si votre source, le câble ou l'adaptateur, l'écran et les réglages la prennent tous en charge. Si vous utilisez un adaptateur avec un câble HDMI séparé, ce câble HDMI doit aussi le permettre.",
      },
      {
        type: "p",
        text: "Le maillon le plus faible détermine l'image. Un câble 4K 30Hz limite un écran 4K 60Hz à 30 images par seconde. Un câble prévu pour une résolution plus élevée fonctionne aussi sur un écran avec une résolution plus basse.",
      },
      { type: "h", text: "Quelles versions existent ?" },
      {
        type: "ul",
        items: [
          "Câble 4K 30Hz : 1,8 et 3 mètres.",
          "Câble 4K 60Hz : 1,8 et 3 mètres.",
          "Câble 4K 120Hz et 8K 60Hz : 1, 2 et 3 mètres, avec une gaine en nylon solide et souple.",
          "Adaptateur compact : 4K 30Hz ou 4K 60Hz.",
          "Câble adaptateur : 4K 30Hz, 4K 60Hz ou 8K 60Hz.",
        ],
      },
      { type: "h", text: "Vous hésitez ?" },
      {
        type: "p",
        text: "Vérifiez dans les caractéristiques de votre écran et de votre PC ou ordinateur portable quelle image ils prennent en charge. Si vous n'êtes pas sûr, la 4K 60Hz vous laisse plus de marge : ce câble fonctionne aussi sur un écran aux capacités plus limitées.",
      },
      { type: "h", text: "Et le sens ?" },
      {
        type: "p",
        text: "Toutes les versions fonctionnent d'une source DisplayPort vers un écran HDMI, pas l'inverse. Pour une source HDMI sur un écran DisplayPort, il existe un câble ou un câble adaptateur actif HDMI vers DisplayPort avec alimentation USB, jusqu'à 4K 60Hz.",
      },
      { type: "link", text: "Voir DisplayPort vers HDMI", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "Voir tous les câbles DisplayPort",
        href: "/categories/displayport",
        variant: "secondary",
      },
    ],
  },

  "laptop-aansluiten-op-tv-of-monitor": {
    title: "Relier un ordinateur avec DisplayPort à une TV ou un écran",
    description:
      "Votre PC ou portable a une sortie DisplayPort ou Mini DisplayPort ? Choisissez le bon câble ou adaptateur vers un écran, une TV ou un projecteur HDMI ou VGA.",
    blocks: [
      {
        type: "p",
        text: "Un deuxième écran, une présentation sur le projecteur ou un film sur le téléviseur : un seul câble ou adaptateur suffit pour raccorder votre ordinateur portable ou votre PC. Ce guide concerne les ordinateurs portables et les PC avec une sortie DisplayPort ou Mini DisplayPort. Si le vôtre a uniquement une sortie HDMI ou USB-C, il vous faut un autre câble.",
      },
      { type: "h", text: "Étape 1 : quelle sortie a votre ordinateur portable ou PC ?" },
      {
        type: "ul",
        items: [
          "DisplayPort : présent sur beaucoup de PC et de cartes graphiques, sur des stations d'accueil et sur une partie des ordinateurs portables.",
          "Mini DisplayPort : la petite version du DisplayPort. Un connecteur DisplayPort classique n'y entre pas.",
        ],
      },
      {
        type: "p",
        text: "Attention : le Mini DisplayPort n'est pas la même chose que l'USB-C. Regardez bien le port avant de commander. Les câbles et adaptateurs de ce guide n'entrent pas dans un port USB-C.",
      },
      { type: "h", text: "Étape 2 : quelle entrée a votre écran ?" },
      {
        type: "ul",
        items: [
          "HDMI : la connexion des téléviseurs et de beaucoup d'écrans et de projecteurs.",
          "VGA : présente sur les écrans et projecteurs plus anciens.",
        ],
      },
      { type: "h", text: "Étape 3 : choisissez le câble ou l'adaptateur" },
      {
        type: "ul",
        items: [
          "DisplayPort vers HDMI, sans pièce séparée : un câble avec DisplayPort d'un côté et HDMI de l'autre. Pour la 4K 60Hz, vous choisissez 1,8 ou 3 mètres ; pour la 4K 30Hz, il existe un câble de 3 mètres.",
          "DisplayPort vers HDMI avec votre propre câble HDMI : un adaptateur compact pour la 4K 60Hz, ou un câble adaptateur pour la 4K 30Hz.",
          "DisplayPort vers VGA : un câble adaptateur pour le Full HD à 60Hz. Il vous faut en plus un câble VGA séparé.",
          "Mini DisplayPort vers HDMI : un câble adaptateur pour la 4K 30Hz. Vous l'utilisez avec votre propre câble HDMI.",
        ],
      },
      { type: "h", text: "Câble ou adaptateur : qu'est-ce qui est plus pratique ?" },
      {
        type: "p",
        text: "Avec un câble, tout est prêt en une fois : DisplayPort dans votre ordinateur portable ou PC, HDMI dans l'écran. Un adaptateur est pratique si vous avez déjà un câble HDMI, ou si un câble HDMI fixe sort du projecteur ou du bureau. Le câble adaptateur a un morceau de câble court et souple. Il y a donc moins de pression sur le port de votre ordinateur portable qu'avec un bloc rigide.",
      },
      { type: "h", text: "4K 30Hz ou 4K 60Hz ?" },
      {
        type: "p",
        text: "À 60Hz, votre écran reçoit deux fois plus d'images par seconde qu'à 30Hz. La souris, le sport et les jeux sont alors plus fluides. Vous n'obtenez la 4K 60Hz que si votre ordinateur portable ou PC, votre écran et les réglages la prennent aussi en charge. Si vous utilisez un adaptateur, cela vaut aussi pour votre câble HDMI.",
      },
      { type: "h", text: "Comment faire le branchement" },
      {
        type: "ul",
        items: [
          "Branchez le câble ou l'adaptateur sur la sortie de votre ordinateur portable ou PC.",
          "Raccordez l'autre côté à votre écran. Avec un adaptateur, utilisez pour cela votre propre câble HDMI ou VGA.",
          "Sur l'écran, choisissez l'entrée dans laquelle vous avez branché le câble.",
        ],
      },
      {
        type: "p",
        text: "Les câbles et adaptateurs sont plug & play : il n'est généralement pas nécessaire d'installer un logiciel ou des pilotes.",
      },
      { type: "h", text: "Avez-vous aussi le son ?" },
      {
        type: "p",
        text: "Par HDMI, le son peut aller vers l'écran avec l'image, si les deux appareils le permettent. Le VGA transmet uniquement l'image. Le son sort alors de votre ordinateur portable, de votre PC ou de haut-parleurs séparés.",
      },
      { type: "h", text: "Attention au sens" },
      {
        type: "p",
        text: "Tous ces câbles et adaptateurs fonctionnent dans un seul sens : de votre ordinateur portable ou PC vers l'écran. Ils ne permettent pas de relier une console de jeux ou un ordinateur portable avec sortie HDMI à un écran qui a uniquement une entrée DisplayPort.",
      },
      { type: "link", text: "Voir les câbles DisplayPort", href: "/categories/displayport" },
      {
        type: "link",
        text: "Voir Mini DisplayPort",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "mini-displayport-naar-hdmi-waar-op-letten": {
    title: "Mini DisplayPort vers HDMI : à quoi faire attention ?",
    description:
      "Mini DisplayPort vers HDMI : vérifiez d'abord votre port, choisissez entre un câble et un câble adaptateur, et regardez si c'est 4K 30Hz ou 4K 60Hz.",
    blocks: [
      {
        type: "p",
        text: "Avec un câble ou un câble adaptateur Mini DisplayPort vers HDMI, vous reliez un ordinateur portable, un PC ou un Mac avec Mini DisplayPort à un écran, un téléviseur ou un projecteur HDMI. Voici cinq points à vérifier avant de commander.",
      },
      { type: "h", text: "1. Avez-vous vraiment un Mini DisplayPort ?" },
      {
        type: "p",
        text: "Le Mini DisplayPort est la petite version du DisplayPort. Le connecteur n'entre pas dans un port DisplayPort classique, et l'inverse non plus. Ce n'est pas non plus de l'USB-C. Vérifiez donc quelle sortie a votre ordinateur portable ou PC.",
      },
      { type: "h", text: "2. Câble ou câble adaptateur ?" },
      {
        type: "ul",
        items: [
          "Câble : vous allez directement de votre ordinateur portable à l'écran. Les câbles existent en 1,8 et 3 mètres.",
          "Câble adaptateur : avec une prise HDMI (Mini DisplayPort mâle vers HDMI femelle). Vous y branchez un câble HDMI séparé. Pratique si vous avez déjà un câble HDMI.",
        ],
      },
      { type: "h", text: "3. 4K 30Hz ou 4K 60Hz ?" },
      {
        type: "p",
        text: "La résolution est la même dans les deux cas : 4K. La différence est le nombre d'images par seconde : 30 ou 60. À 60Hz, la souris, le sport et les jeux sont plus fluides. Le câble adaptateur pour la 4K 60Hz a une gaine en nylon solide et souple.",
      },
      {
        type: "p",
        text: "Vous n'obtenez la 4K 30Hz ou la 4K 60Hz que si votre appareil, votre écran et votre câble HDMI la prennent en charge.",
      },
      { type: "h", text: "4. Cela fonctionne dans un seul sens" },
      {
        type: "p",
        text: "Le signal va de Mini DisplayPort vers HDMI, pas l'inverse. Vous ne pouvez donc pas relier une source HDMI à un écran Mini DisplayPort.",
      },
      { type: "h", text: "5. Image et son" },
      {
        type: "p",
        text: "Les câbles et adaptateurs conviennent à l'image et au son, si votre appareil prend en charge l'audio via Mini DisplayPort.",
      },
      { type: "h", text: "Comment faire le branchement" },
      {
        type: "ul",
        items: [
          "Branchez le connecteur Mini DisplayPort sur votre ordinateur portable ou PC.",
          "Raccordez le côté HDMI à votre écran. Avec le câble adaptateur, utilisez pour cela un câble HDMI séparé.",
          "Sur l'écran, choisissez la bonne entrée HDMI.",
        ],
      },
      {
        type: "p",
        text: "Il ne faut ni pilote ni logiciel.",
      },
      { type: "h", text: "Un écran avec DisplayPort ?" },
      {
        type: "p",
        text: "Si votre écran a une entrée DisplayPort, il existe un câble Mini DisplayPort vers DisplayPort de 1, 2 ou 3 mètres.",
      },
      { type: "link", text: "Voir Mini DisplayPort", href: "/categories/mini-displayport" },
      {
        type: "link",
        text: "Voir tous les câbles DisplayPort",
        href: "/categories/displayport",
        variant: "secondary",
      },
    ],
  },

  "displayport-naar-vga-oude-monitor-of-beamer": {
    title: "Ancien écran ou projecteur : DisplayPort vers VGA",
    description:
      "Relier un ancien écran ou projecteur VGA à un PC ou portable avec DisplayPort : ce qu'il vous faut, le branchement et ce que le VGA ne fait pas.",
    blocks: [
      {
        type: "p",
        text: "Vous avez un ancien écran ou un projecteur avec uniquement une entrée VGA, et un PC, un ordinateur portable ou une carte graphique avec DisplayPort. Avec un câble adaptateur DisplayPort vers VGA, vous continuez à utiliser cet écran, sans devoir en acheter un nouveau.",
      },
      { type: "h", text: "De quoi avez-vous besoin ?" },
      {
        type: "ul",
        items: [
          "Un câble adaptateur DisplayPort vers VGA : DisplayPort mâle vers VGA femelle, environ 0,15 mètre de long.",
          "Un câble VGA séparé entre l'adaptateur et l'écran. Il n'est pas fourni.",
        ],
      },
      {
        type: "p",
        text: "Le câble adaptateur est compact et noir, et existe aussi avec une gaine en nylon solide et souple. D'un côté se trouve le connecteur DisplayPort pour votre PC ou ordinateur portable, de l'autre la prise VGA dans laquelle vous branchez le câble VGA de votre écran. C'est donc votre propre câble VGA qui couvre la distance jusqu'à l'écran.",
      },
      { type: "h", text: "Comment faire le branchement" },
      {
        type: "ul",
        items: [
          "Branchez le connecteur DisplayPort sur votre PC, ordinateur portable ou carte graphique.",
          "Raccordez le câble VGA de votre écran ou projecteur à l'adaptateur.",
          "Sur l'écran, choisissez l'entrée VGA.",
        ],
      },
      {
        type: "p",
        text: "L'adaptateur est plug & play : il ne faut ni logiciel ni pilote.",
      },
      { type: "h", text: "Quelle qualité d'image obtenez-vous ?" },
      {
        type: "p",
        text: "L'adaptateur prend en charge le Full HD 1080p à 60Hz. Vous l'obtenez si votre appareil, votre écran et votre câble VGA le prennent aussi en charge.",
      },
      { type: "h", text: "Et le son ?" },
      {
        type: "p",
        text: "Le VGA transmet uniquement l'image, pas le son. Le son passe par votre PC, votre ordinateur portable ou des haut-parleurs séparés. Tenez-en compte pour une présentation avec vidéo.",
      },
      { type: "h", text: "Attention au sens" },
      {
        type: "p",
        text: "L'adaptateur fonctionne uniquement de DisplayPort vers VGA. Il ne permet pas de relier une source VGA à un écran DisplayPort. Ce n'est pas non plus un adaptateur HDMI, USB-C ou Mini DisplayPort.",
      },
      { type: "h", text: "Quand est-ce pratique ?" },
      {
        type: "ul",
        items: [
          "Un ancien écran VGA comme écran supplémentaire à votre poste de travail.",
          "Une présentation avec un projecteur VGA.",
          "Réutiliser un écran que vous avez encore avec un PC ou une carte graphique moderne.",
        ],
      },
      { type: "h", text: "Votre écran a aussi une entrée HDMI ?" },
      {
        type: "p",
        text: "Dans ce cas, DisplayPort vers HDMI est un meilleur choix : par HDMI, l'image et le son vont ensemble vers l'écran, si les deux appareils le permettent. Les câbles et adaptateurs DisplayPort vers HDMI existent à partir de la 4K 30Hz.",
      },
      { type: "link", text: "Voir les câbles DisplayPort", href: "/categories/displayport" },
      {
        type: "link",
        text: "Voir DisplayPort vers HDMI",
        href: "/categories/displayport-naar-hdmi",
        variant: "secondary",
      },
    ],
  },

  "wifi-of-kabel": {
    title: "Wifi ou câble pour jouer, streamer et télétravailler ?",
    description:
      "Le wifi est pratique, un câble réseau est fixe et stable. Découvrez pour quels appareils un câble vaut la peine et quel câble choisir dans ce cas.",
    blocks: [
      {
        type: "p",
        text: "Le wifi est pratique : pas de câbles, et vous vous installez où vous voulez. Un câble réseau donne à un seul appareil une connexion filaire et stable. Pour quels appareils un câble vaut-il la peine ?",
      },
      { type: "h", text: "Quelle est la différence ?" },
      {
        type: "ul",
        items: [
          "Wifi : sans fil. Pratique pour les appareils que vous emportez, comme votre téléphone, votre tablette et votre ordinateur portable.",
          "Câble : une connexion directe entre votre modem ou routeur et un seul appareil. Cet appareil ne dépend alors plus du wifi.",
        ],
      },
      { type: "h", text: "Jouer" },
      {
        type: "p",
        text: "Une console de jeux ou un PC de jeu a le plus souvent une place fixe. S'il y a un port réseau, vous reliez l'appareil directement au modem ou au routeur avec un câble.",
      },
      { type: "h", text: "Streamer" },
      {
        type: "p",
        text: "Un téléviseur connecté ou un lecteur multimédia a aussi une place fixe, souvent près du modem. Avec un câble réseau, vous le raccordez directement. Un câble plat se pose discrètement le long de la plinthe ou derrière le meuble TV.",
      },
      { type: "h", text: "Télétravailler" },
      {
        type: "p",
        text: "Si vous travaillez chez vous à un bureau fixe, vous pouvez raccorder votre PC ou ordinateur portable avec un câble réseau. Il faut pour cela que l'appareil ait un port réseau RJ45.",
      },
      { type: "h", text: "Quand le wifi suffit-il ?" },
      {
        type: "ul",
        items: [
          "Pour les téléphones et les tablettes : ils n'ont généralement pas de port réseau.",
          "Pour les appareils que vous déplacez dans la maison.",
          "Aux endroits où vous ne pouvez pas ou ne voulez pas poser de câble.",
        ],
      },
      {
        type: "p",
        text: "Vous n'êtes pas obligé de choisir. Vous pouvez utiliser les deux : un câble pour les appareils qui ne bougent pas et le wifi pour le reste.",
      },
      { type: "h", text: "Quel câble choisir ?" },
      {
        type: "ul",
        items: [
          "CAT6 : jusqu'à 1000 Mbps. Pour Internet, le streaming, les jeux et le télétravail.",
          "CAT7 : jusqu'à 10 Gbps. Pour ceux qui veulent de la marge au-delà de 1 Gbps.",
          "CAT8 : jusqu'à 40 Gbps. Le câble le plus rapide de notre gamme.",
        ],
      },
      {
        type: "p",
        text: `Mesurez le trajet du câble et prenez la première longueur au-dessus. Les câbles existent en ${LONGUEURS}.`,
      },
      { type: "h", text: "Internet est-il plus rapide avec un câble ?" },
      {
        type: "p",
        text: "Un câble ne rend pas votre abonnement Internet plus rapide. La vitesse obtenue dépend de votre abonnement, de votre modem ou routeur et de l'appareil que vous raccordez. Le câble assure une connexion filaire et, dans la bonne catégorie, il n'est pas le maillon faible.",
      },
      { type: "link", text: "Voir tous les câbles réseau", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "Voir les câbles réseau plats",
        href: "/categories/platte-netwerkkabels",
        variant: "secondary",
      },
    ],
  },

  "displayport-naar-hdmi-geen-beeld": {
    title: "DisplayPort vers HDMI : pas d'image ?",
    description:
      "Écran noir ou « aucun signal » avec un câble ou un adaptateur DisplayPort vers HDMI ? Sept points à vérifier, du plus rapide aux réglages.",
    blocks: [
      {
        type: "p",
        text: "Vous avez raccordé votre PC ou ordinateur portable avec DisplayPort à un écran HDMI, mais l'écran reste noir ou affiche « aucun signal ». La cause est souvent simple. Suivez les points ci-dessous dans cet ordre et vérifiez après chaque étape si l'image apparaît.",
      },
      { type: "h", text: "1. L'écran est-il sur la bonne entrée ?" },
      {
        type: "p",
        text: "Un téléviseur ou un moniteur a souvent plusieurs entrées HDMI. Avec la télécommande ou le bouton de menu, choisissez exactement l'entrée où le câble est branché, par exemple HDMI 2.",
      },
      { type: "h", text: "2. Le sens est-il le bon ?" },
      {
        type: "p",
        text: "Nos câbles et adaptateurs DisplayPort vers HDMI fonctionnent dans un seul sens : d'une source DisplayPort vers un écran HDMI. Si vous raccordez une source HDMI à un écran DisplayPort, vous n'aurez pas d'image. Il vous faut alors un câble HDMI vers DisplayPort ou un adaptateur actif.",
      },
      { type: "h", text: "3. Utilisez-vous la bonne sortie de votre PC ?" },
      {
        type: "p",
        text: "Un PC avec une carte graphique séparée a parfois aussi des sorties vidéo sur la carte mère. Celles-ci sont alors souvent désactivées. Branchez le câble sur la carte graphique elle-même : ce sont en général les sorties situées plus bas, perpendiculaires aux autres, à l'arrière du PC.",
      },
      { type: "h", text: "4. Les deux connecteurs sont-ils bien enfoncés ?" },
      {
        type: "ul",
        items: [
          "Débranchez les deux côtés et rebranchez-les fermement.",
          "Vous utilisez un adaptateur ? Vérifiez alors aussi votre propre câble HDMI. Essayez un autre câble HDMI si vous en avez un.",
          "Essayez une autre entrée HDMI de l'écran.",
        ],
      },
      { type: "h", text: "5. Votre ordinateur envoie-t-il l'image vers cet écran ?" },
      {
        type: "p",
        text: "Sous Windows, appuyez sur la touche Windows et P. Choisissez « Dupliquer » pour voir la même image sur les deux écrans, ou « Étendre » pour un écran supplémentaire. Si « Écran du PC uniquement » est sélectionné, le deuxième écran reste noir.",
      },
      { type: "h", text: "6. La résolution ou le taux de rafraîchissement est-il trop élevé ?" },
      {
        type: "p",
        text: "Si l'image disparaît ou clignote, réduisez la résolution ou le taux de rafraîchissement dans les paramètres d'affichage, par exemple de 60Hz à 30Hz. Votre PC, l'écran et le câble doivent tous les trois prendre en charge ce réglage. Un câble 4K 30Hz n'atteint pas la 4K 60Hz. L'image maximale est indiquée pour chaque produit.",
      },
      { type: "h", text: "7. Trouvez l'élément en cause" },
      {
        type: "ul",
        items: [
          "Redémarrez votre ordinateur avec le câble branché.",
          "Raccordez un autre écran au même câble.",
          "Raccordez un autre ordinateur au même câble.",
          "Mettez à jour le logiciel de votre carte graphique sur le site du fabricant.",
        ],
      },
      {
        type: "p",
        text: "Si le câble fonctionne avec un autre ordinateur, le problème vient du premier ordinateur ou de ses réglages. S'il ne fonctionne nulle part, le câble ou l'adaptateur est probablement en cause. Vous l'avez acheté chez nous ? Contactez-nous.",
      },
      { type: "h", text: "Le connecteur n'entre pas ?" },
      {
        type: "p",
        text: "Votre ordinateur portable n'a peut-être pas de port DisplayPort classique. Le Mini DisplayPort est plus petit et l'USB-C est une autre connexion. Pour le Mini DisplayPort, nous avons des câbles et adaptateurs spécifiques.",
      },
      { type: "link", text: "Voir DisplayPort vers HDMI", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "Voir Mini DisplayPort",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "maximale-lengte-netwerkkabel": {
    title: "Quelle longueur maximale pour un câble réseau ?",
    description:
      "Selon la norme, une liaison réseau peut mesurer jusqu'à 100 mètres. À haute vitesse, c'est moins. Par catégorie, avec des conseils pour aller plus loin.",
    blocks: [
      {
        type: "p",
        text: "Selon la norme, une liaison réseau avec un câble en cuivre peut mesurer 100 mètres au maximum. Cela vaut pour tout le trajet entre deux appareils, donc du routeur au PC, y compris tous les éléments intermédiaires. Dans une maison ordinaire, vous n'atteignez presque jamais cette longueur.",
      },
      { type: "h", text: "Plus c'est rapide, plus c'est court" },
      {
        type: "p",
        text: "À 1 Gbps, vous pouvez utiliser les 100 mètres. Pour des vitesses plus élevées, la distance dépend de la catégorie. Voici ce que dit la norme :",
      },
      {
        type: "ul",
        items: [
          "CAT6 : 1 Gbps jusqu'à 100 mètres. 10 Gbps jusqu'à environ 55 mètres, et moins si beaucoup de câbles sont serrés les uns contre les autres.",
          "CAT7 : 10 Gbps jusqu'à 100 mètres.",
          "CAT8 : 40 Gbps jusqu'à 30 mètres. Au-delà, la liaison fonctionne à une vitesse plus basse.",
        ],
      },
      { type: "p", text: CAT6_10G_NOS_CABLES },
      { type: "h", text: "Un câble plus long ralentit-il Internet ?" },
      {
        type: "p",
        text: "Pas de façon perceptible, tant que vous restez sous la longueur maximale. Un câble de 20 mètres offre la même vitesse qu'un câble de 2 mètres. Si vous dépassez la limite, la liaison peut passer à une vitesse plus basse ou se couper.",
      },
      { type: "h", text: "Quelle longueur vous faut-il ?" },
      {
        type: "ul",
        items: [
          "Mesurez le trajet réel du câble : le long de la plinthe, dans les angles, puis jusqu'à l'appareil.",
          "Prenez ensuite la première longueur au-dessus, pour ne pas tirer sur les connecteurs.",
          "Ne prenez pas beaucoup plus que nécessaire. Un gros rouleau de câble en trop est surtout encombrant.",
        ],
      },
      {
        type: "p",
        text: `Nos câbles réseau existent en ${LONGUEURS}. Ils restent donc tous largement sous les 100 mètres.`,
      },
      { type: "h", text: "Raccorder deux câbles" },
      {
        type: "p",
        text: "Avec un coupleur RJ45, deux câbles n'en font plus qu'un, plus long. Additionnez alors les longueurs : ensemble, elles ne doivent pas dépasser la longueur maximale indiquée ci-dessus. La liaison fonctionne à la vitesse du câble le plus lent.",
      },
      { type: "h", text: "Plus de 100 mètres ?" },
      {
        type: "p",
        text: "Placez alors un switch réseau à mi-chemin. Il retransmet le signal, et vous disposez à nouveau de 100 mètres au maximum. Un coupleur ne le fait pas : il relie seulement les câbles. Pour les longues distances à l'extérieur ou entre des bâtiments, la fibre optique est généralement le meilleur choix. Nos câbles réseau sont prévus pour l'intérieur.",
      },
      { type: "link", text: "Voir tous les câbles réseau", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "Voir les coupleurs",
        href: "/categories/rj45-koppelstukken",
        variant: "secondary",
      },
    ],
  },

  "netwerkkabel-splitsen": {
    title: "Dédoubler un câble réseau : possible avec un coupleur ?",
    description:
      "Deux appareils sur un seul câble Internet ? Un coupleur 1 vers 2 ne crée pas deux connexions. Son utilité réelle, et quand il vous faut un switch.",
    blocks: [
      {
        type: "p",
        text: "Un seul câble Internet arrive dans la pièce, mais vous voulez y raccorder un téléviseur et une console de jeux. Un répartiteur semble alors logique. Pourtant, un câble réseau ne fonctionne pas comme une multiprise : on ne peut pas simplement partager une connexion en deux.",
      },
      { type: "h", text: "La réponse courte" },
      {
        type: "p",
        text: "Un coupleur 1 vers 2 ne permet pas à deux appareils d'utiliser Internet en même temps sur un seul port. Si c'est ce que vous voulez, il vous faut un switch réseau.",
      },
      { type: "h", text: "Pourquoi cela ne fonctionne-t-il pas ?" },
      {
        type: "p",
        text: "Un port réseau communique avec un seul appareil à l'autre bout du câble. Un coupleur relie seulement les fils et ne gère pas le trafic. Si vous branchez deux appareils en même temps, ils se gênent et la connexion n'est pas fiable.",
      },
      { type: "h", text: "À quoi sert alors un coupleur 1 vers 2 ?" },
      {
        type: "p",
        text: "Il sert à laisser les câbles bien en place. Par exemple, vous avez un ordinateur portable et une console au même endroit, et vous ne les utilisez jamais en même temps avec le câble. Vous n'avez alors pas à vous glisser chaque fois derrière le meuble. Le coupleur n'a besoin ni d'alimentation ni de logiciel.",
      },
      { type: "h", text: "Quelle solution vous convient ?" },
      {
        type: "ul",
        items: [
          "Votre routeur est proche et a encore un port libre : posez un deuxième câble réseau. C'est la solution la plus simple.",
          "Vous voulez plusieurs appareils en ligne en même temps sur un seul câble : utilisez un switch réseau.",
          "Votre câble est trop court : utilisez un coupleur 1 vers 1 et un deuxième câble.",
          "Vous voulez laisser les câbles en place et n'utilisez qu'un appareil à la fois : un coupleur 1 vers 2 convient.",
        ],
      },
      { type: "h", text: "Comment raccorder un switch" },
      {
        type: "ul",
        items: [
          "Branchez le câble qui vient de votre routeur sur un port du switch.",
          "Raccordez chaque appareil à un autre port avec son propre câble réseau.",
          "Alimentez le switch. Un switch simple pour la maison fonctionne généralement sans réglage.",
        ],
      },
      {
        type: "p",
        text: "Les appareils se partagent la vitesse de ce câble unique vers votre routeur. Pour naviguer, regarder des vidéos et jouer à la maison, cela ne pose généralement pas de problème. Les switchs ne font pas partie de notre gamme ; les câbles réseau pour les raccorder, oui.",
      },
      { type: "h", text: "À vérifier avant l'achat" },
      {
        type: "p",
        text: "Les coupleurs sont souvent appelés répartiteurs. Ce mot ne dit pas si vous obtenez deux connexions. Lisez donc toujours la description. Chez nous, c'est indiqué : le coupleur 1 vers 2 n'est pas un switch réseau. Il est livré par lot de 2 pièces, en noir.",
      },
      { type: "link", text: "Voir les coupleurs", href: "/categories/rj45-koppelstukken" },
      { type: "link", text: "Voir tous les câbles réseau", href: "/categories/netwerkkabels", variant: "secondary" },
    ],
  },

  "cat6-snelheid": {
    title: "Quelle est la vitesse d'un câble CAT6 ?",
    description:
      "Nos câbles CAT6 vont jusqu'à 1000 Mbps. Qu'est-ce que cela donne en pratique, pourquoi obtient-on parfois moins et quand choisir plus rapide ?",
    blocks: [
      {
        type: "p",
        text: "Nos câbles CAT6 prennent en charge des vitesses jusqu'à 1000 Mbps. C'est la même chose que 1 Gbps. Pour Internet, le streaming, les jeux et le télétravail, c'est largement suffisant dans la plupart des logements.",
      },
      { type: "h", text: "Que représentent 1000 Mbps en pratique ?" },
      {
        type: "p",
        text: "Mbps signifie mégabits par seconde. Les fichiers se mesurent en mégaoctets, et un octet compte huit bits. 1000 Mbps correspondent donc en théorie à 125 mégaoctets par seconde. En pratique, c'est un peu moins, car une partie de la liaison sert à gérer le trafic.",
      },
      { type: "h", text: "Le CAT6 peut-il aller plus vite ?" },
      { type: "p", text: CAT6_10G_NORME },
      { type: "p", text: CAT6_10G_NOS_CABLES },
      { type: "h", text: "Pourquoi obtient-on parfois moins ?" },
      {
        type: "ul",
        items: [
          "Votre abonnement Internet est inférieur à 1000 Mbps. Le câble n'accélère pas votre abonnement.",
          "Un port de votre modem, routeur, switch ou appareil est plus lent. Certains téléviseurs ont par exemple un port jusqu'à 100 Mbps.",
          "Le serveur depuis lequel vous téléchargez est le frein.",
          "Un câble plus ancien ou abîmé se trouve quelque part sur le trajet.",
        ],
      },
      { type: "h", text: "Votre liaison reste bloquée à 100 Mbps ?" },
      {
        type: "p",
        text: "Un des maillons ne fonctionne alors pas à pleine vitesse. Un câble réseau contient huit fils. Pour 1 Gbps, ils sont tous nécessaires ; pour 100 Mbps, la moitié suffit. Si un seul fil fait mauvais contact, la liaison passe souvent à la vitesse inférieure. Rebranchez bien les deux connecteurs, puis essayez un autre câble et un autre port.",
      },
      { type: "h", text: "Comment vérifier la vitesse" },
      {
        type: "p",
        text: "Dans Windows, ouvrez les paramètres, choisissez réseau et Internet, puis Ethernet. Vous y voyez la vitesse de la liaison entre votre PC et votre routeur. Ce n'est pas la même chose qu'un test de vitesse sur Internet, qui mesure aussi votre abonnement et le reste du trajet.",
      },
      { type: "h", text: "Quand choisir un câble plus rapide ?" },
      {
        type: "p",
        text: "Si votre routeur, votre switch et votre PC ont des ports plus rapides que 1 Gbps, notre CAT6 devient le facteur limitant. Choisissez alors le CAT8 : ces câbles vont jusqu'à 40 Gbps, si tout votre matériel le prend en charge. Sans ce matériel, un câble plus rapide ne change rien.",
      },
      { type: "link", text: "Voir les câbles CAT6", href: "/categories/cat6" },
      { type: "link", text: "Voir les câbles CAT8", href: "/categories/cat8", variant: "secondary" },
    ],
  },

  "netwerkkabel-wegwerken": {
    title: "Cacher un câble réseau proprement : comment faire",
    description:
      "Un câble Internet dans la pièce sans désordre. Comment choisir le trajet, la longueur et la couleur, et comment éviter d'abîmer le câble.",
    blocks: [
      {
        type: "p",
        text: "Une connexion filaire, c'est agréable ; un câble au milieu de la pièce, moins. Avec un bon trajet et un câble plat, on le remarque à peine. Voici l'ordre qui marche le mieux : d'abord le trajet, puis la longueur, et seulement ensuite le câble.",
      },
      { type: "h", text: "Étape 1 : choisissez le trajet" },
      {
        type: "ul",
        items: [
          "Suivez les bords de la pièce : le long de la plinthe, derrière les armoires et le meuble TV.",
          "Mieux vaut faire un détour que traverser un passage.",
          "Gardez les connecteurs accessibles, pour pouvoir changer d'appareil plus tard.",
        ],
      },
      { type: "h", text: "Étape 2 : mesurez et choisissez la longueur" },
      {
        type: "p",
        text: `Mesurez tout le trajet, y compris les angles et la montée jusqu'à l'appareil. Prenez ensuite la première longueur au-dessus. Nos câbles plats existent en ${LONGUEURS}. Un câble tendu tire sur les connecteurs.`,
      },
      { type: "h", text: "Étape 3 : choisissez le câble" },
      {
        type: "p",
        text: "Un câble plat est fin et souple et se pose tout contre la plinthe. Pour une plinthe blanche, il existe du CAT6 en blanc, jusqu'à 1000 Mbps. En noir, il y a du CAT6, du CAT7 et du CAT8. Le noir se remarque moins derrière un meuble foncé ou un téléviseur.",
      },
      { type: "h", text: "Étape 4 : fixez le câble" },
      {
        type: "ul",
        items: [
          "Dans une goulotte : c'est le plus soigné, et le câble est aussitôt protégé.",
          "Avec des attaches adaptées à un câble plat. Ne serrez pas au point de déformer le câble.",
          "Ne plantez jamais de clou ni d'agrafe à travers le câble.",
          "Testez la connexion avant de tout fixer.",
        ],
      },
      { type: "h", text: "Que faut-il éviter ?" },
      {
        type: "ul",
        items: [
          "Les plis marqués. Prenez les angles avec une courbe large.",
          "Coincer le câble dans une porte ou sous un meuble lourd.",
          "Poser le câble dehors. Nos câbles réseau sont prévus pour l'intérieur.",
        ],
      },
      { type: "h", text: "Câble trop long ou trop court ?" },
      {
        type: "p",
        text: "S'il vous reste du câble, laissez-le en boucle large derrière une armoire, sans en faire un paquet serré. S'il en manque un peu, ajoutez un deuxième câble avec un coupleur RJ45 1 vers 1. Placez le coupleur à un endroit accessible.",
      },
      { type: "link", text: "Voir les câbles réseau plats", href: "/categories/platte-netwerkkabels" },
      { type: "link", text: "Voir les coupleurs", href: "/categories/rj45-koppelstukken", variant: "secondary" },
    ],
  },

  "displayport-naar-hdmi-geen-geluid": {
    title: "DisplayPort vers HDMI : pas de son ?",
    description:
      "Une image, mais pas de son en DisplayPort vers HDMI ? Le plus souvent, le son part vers la mauvaise sortie. Vérifiez ces six points.",
    blocks: [
      {
        type: "p",
        text: "Votre écran fonctionne, mais vous n'entendez rien. La bonne nouvelle : s'il y a une image, le câble est bien branché. Nos câbles et adaptateurs DisplayPort vers HDMI transmettent aussi le son, si les deux appareils le prennent en charge. Le plus souvent, il s'agit d'un réglage.",
      },
      { type: "h", text: "1. Choisissez l'écran comme sortie audio" },
      {
        type: "p",
        text: "C'est souvent la cause. Votre ordinateur envoie encore le son vers ses propres haut-parleurs. Dans Windows, cliquez sur le haut-parleur en bas à droite et ouvrez la liste des sorties. Choisissez le nom de votre téléviseur ou moniteur. Sur un Mac, c'est dans les réglages du système, à la rubrique son.",
      },
      { type: "h", text: "2. Votre écran a-t-il des haut-parleurs ?" },
      {
        type: "p",
        text: "Un téléviseur en a presque toujours, un moniteur souvent pas. Consultez le mode d'emploi. Si votre moniteur a seulement une prise casque, branchez-y des enceintes ou un casque.",
      },
      { type: "h", text: "3. Le volume est-il bien réglé ?" },
      {
        type: "ul",
        items: [
          "Augmentez le volume du téléviseur ou du moniteur lui-même.",
          "Vérifiez que le son n'est pas coupé, sur l'écran et sur l'ordinateur.",
          "Regardez aussi dans le programme. Un lecteur vidéo ou une application de réunion peut avoir sa propre sortie audio.",
        ],
      },
      { type: "h", text: "4. L'écran n'apparaît pas dans la liste ?" },
      {
        type: "p",
        text: "Débranchez le câble, attendez un instant et rebranchez-le avec l'écran allumé. Redémarrez ensuite l'ordinateur. Si l'écran n'apparaît toujours pas parmi les sorties audio, mettez à jour le logiciel de votre carte graphique depuis le site du fabricant.",
      },
      { type: "h", text: "5. Votre ordinateur transmet-il le son par DisplayPort ?" },
      {
        type: "p",
        text: "La plupart des ordinateurs le font, mais pas tous. C'est indiqué dans le mode d'emploi de votre ordinateur ou de votre carte graphique. Si ce n'est pas possible, utilisez la sortie audio de votre ordinateur pour des enceintes séparées.",
      },
      { type: "h", text: "6. Vérifiez si le câble est en cause" },
      {
        type: "p",
        text: "Testez l'écran avec un autre appareil, ou le câble sur un autre écran avec haut-parleurs. Vous saurez ainsi quel élément est en cause. Avec un adaptateur, essayez aussi un autre câble HDMI. Si vous avez acheté le câble ou l'adaptateur chez nous et qu'il ne transmet le son nulle part, contactez-nous.",
      },
      { type: "h", text: "Vous utilisez DisplayPort vers VGA ?" },
      {
        type: "p",
        text: "Il est alors normal de ne rien entendre. Le VGA transmet uniquement l'image. Le son passe par votre ordinateur ou par des enceintes séparées.",
      },
      { type: "link", text: "Voir DisplayPort vers HDMI", href: "/categories/displayport-naar-hdmi" },
      { type: "link", text: "Voir tous les câbles DisplayPort", href: "/categories/displayport", variant: "secondary" },
    ],
  },
  "netwerkbekabeling-in-huis": {
    title: "Câblage réseau à la maison : que vous faut-il ?",
    description:
      "Planifiez votre câblage réseau : quels appareils raccorder, où passer le câble, quelle catégorie et quelle longueur choisir, et quand ajouter un switch.",
    blocks: [
      {
        type: "p",
        text: "Avec quelques câbles réseau, vous donnez aux appareils fixes leur propre connexion, stable. Pas besoin d'ouvrir les murs : avec un bon plan et des câbles munis de connecteurs, on va déjà loin dans la plupart des maisons.",
      },
      { type: "h", text: "1. Faites la liste de vos appareils" },
      {
        type: "p",
        text: "Parcourez la maison et notez les appareils qui restent en place et qui ont un port réseau (RJ45). Par exemple :",
      },
      {
        type: "ul",
        items: [
          "Téléviseur connecté, lecteur multimédia et console de jeux.",
          "PC fixe, station d'accueil et imprimante réseau.",
          "Un point d'accès Wi-Fi supplémentaire à un autre étage.",
        ],
      },
      {
        type: "p",
        text: "Laissez les téléphones et les tablettes en Wi-Fi : ils n'ont généralement pas de port réseau.",
      },
      { type: "h", text: "2. Comptez les ports de votre routeur" },
      {
        type: "p",
        text: "Chaque appareil a besoin de son propre port. Si vous avez plus d'appareils que de ports libres, ajoutez un switch réseau. C'est aussi pratique au salon : un seul câble du routeur au switch, puis des câbles courts vers le téléviseur et la console. Nous ne vendons pas de switchs.",
      },
      { type: "h", text: "3. Choisissez le trajet" },
      {
        type: "ul",
        items: [
          "Le long de la plinthe ou derrière les meubles : un câble plat y est le plus discret.",
          "Vers un autre étage : c'est souvent possible par l'armoire électrique, une gaine existante ou une goulotte le long de l'escalier.",
          "Évitez les plis serrés et les endroits où l'on marche sur le câble.",
        ],
      },
      {
        type: "p",
        text: "Nos câbles réseau ont un connecteur RJ45 fixe à chaque extrémité et sont prévus pour l'intérieur. Vérifiez donc aussi que le connecteur passe par l'ouverture prévue.",
      },
      { type: "h", text: "4. Mesurez la longueur" },
      {
        type: "p",
        text: `Mesurez le trajet réel du câble, y compris les montées et les angles. Prenez ensuite la longueur supérieure la plus proche. Nos câbles existent en ${LONGUEURS}.`,
      },
      { type: "h", text: "5. Choisissez la catégorie" },
      {
        type: "ul",
        items: [
          "CAT6 : jusqu'à 1000 Mbps. Suffisant pour Internet, le streaming, le jeu et le télétravail dans la plupart des maisons.",
          "CAT8 : jusqu'à 40 Gbps. Utile seulement si votre routeur, votre switch et vos appareils dépassent aussi 1 Gbps, ou si vous voulez garder de la marge pour plus tard.",
        ],
      },
      {
        type: "p",
        text: "La connexion fonctionne toujours à la vitesse de l'élément le plus lent. Un câble rapide derrière un switch lent n'apporte donc rien.",
      },
      { type: "h", text: "6. Testez avant de tout fixer" },
      {
        type: "p",
        text: "Posez d'abord le câble sans le fixer, branchez les deux extrémités et vérifiez que l'appareil est connecté. Fixez-le ensuite seulement. Une étiquette à chaque extrémité vous aidera plus tard à retrouver le bon câble.",
      },
      { type: "link", text: "Voir tous les câbles réseau", href: "/categories/netwerkkabels" },
      { type: "link", text: "Voir les coupleurs", href: "/categories/rj45-koppelstukken", variant: "secondary" },
    ],
  },
  "internetkabel-werkt-niet": {
    title: "Câble Internet qui ne fonctionne pas : 7 points à vérifier",
    description:
      "Pas d'Internet par câble, ou une connexion lente ? Ces sept points vous aident à savoir si cela vient du câble, du port, du routeur ou des réglages.",
    blocks: [
      {
        type: "p",
        text: "Vous avez branché un câble Internet, mais votre PC, votre téléviseur ou votre console ne trouve pas de connexion. Vérifiez les points ci-dessous dans cet ordre. La plupart des causes se trouvent en quelques minutes.",
      },
      { type: "h", text: "1. Les deux connecteurs sont-ils bien enclenchés ?" },
      {
        type: "p",
        text: "Un connecteur RJ45 doit s'enclencher avec un clic. Débranchez les deux extrémités, puis rebranchez-les. Si le connecteur ressort tout seul, son ergot est probablement cassé.",
      },
      { type: "h", text: "2. Un voyant s'allume-t-il près du port ?" },
      {
        type: "p",
        text: "Beaucoup de routeurs, de switchs et d'ordinateurs ont un voyant près du port réseau. S'il est allumé ou clignote, les deux appareils se voient. S'il reste éteint, le problème vient du câble, du port ou de l'appareil à l'autre bout.",
      },
      { type: "h", text: "3. Le câble est-il dans le bon port ?" },
      {
        type: "p",
        text: "Raccordez votre appareil à un port réseau normal du routeur, souvent marqué LAN. Le port marqué WAN ou Internet sert à la liaison avec votre modem ou votre fournisseur.",
      },
      { type: "h", text: "4. Essayez un autre port et un autre câble" },
      {
        type: "p",
        text: "Vous saurez vite quel élément est en cause. Si cela fonctionne avec un autre câble, le premier câble est le problème. Si aucun câble ne fonctionne sur ce port, le problème vient du port ou de l'appareil.",
      },
      { type: "h", text: "5. L'appareil est-il réglé sur filaire ?" },
      {
        type: "ul",
        items: [
          "Téléviseur ou console : dans les réglages réseau, choisissez filaire ou LAN au lieu du Wi-Fi.",
          "Windows : ouvrez les paramètres, choisissez Réseau et Internet, puis Ethernet. Vous y voyez si la connexion est établie.",
          "Ordinateur portable sans port réseau : il vous faut un adaptateur, par exemple USB vers Ethernet.",
        ],
      },
      { type: "h", text: "6. Redémarrez le routeur et l'appareil" },
      {
        type: "p",
        text: "Débranchez le routeur pendant une demi-minute, puis attendez que tous les voyants soient revenus à la normale. Si le Wi-Fi n'a pas Internet non plus, votre câble n'est pas en cause. Vérifiez alors si votre fournisseur signale une panne.",
      },
      { type: "h", text: "7. Utilisez-vous un coupleur ou un répartiteur ?" },
      {
        type: "p",
        text: "Pour le test, branchez l'appareil directement, sans pièce intermédiaire. Un coupleur 1 vers 2 ne crée pas deux connexions : si vous y utilisez deux appareils en même temps, ils se gênent.",
      },
      { type: "h", text: "Connecté, mais lent ?" },
      {
        type: "p",
        text: "Si la connexion reste bloquée à 100 Mbps, l'un des huit fils du câble a souvent un mauvais contact. Vérifiez les connecteurs et essayez un autre câble. Vérifiez aussi que les ports des deux côtés dépassent 100 Mbps.",
      },
      {
        type: "p",
        text: "Le problème vient d'un câble acheté chez nous ? Contactez-nous.",
      },
      { type: "link", text: "Voir tous les câbles réseau", href: "/categories/netwerkkabels" },
      { type: "link", text: "Voir les câbles CAT6", href: "/categories/cat6", variant: "secondary" },
    ],
  },
  "displayport-of-hdmi": {
    title: "DisplayPort ou HDMI : quelle connexion choisir ?",
    description:
      "DisplayPort et HDMI transmettent tous deux l'image et le son. La différence, le bon choix pour un moniteur ou un téléviseur, et la solution s'ils diffèrent.",
    blocks: [
      {
        type: "p",
        text: "Votre PC ou votre moniteur a souvent deux connexions qui se ressemblent : DisplayPort et HDMI. À la base, elles font la même chose : transmettre une image et un son numériques. Le choix dépend surtout de votre écran.",
      },
      { type: "h", text: "Comment les reconnaître ?" },
      {
        type: "ul",
        items: [
          "HDMI : plat, avec les deux côtés biseautés vers le bas.",
          "DisplayPort : presque rectangulaire, avec un seul coin biseauté.",
          "Mini DisplayPort : une version plus petite de DisplayPort, presque carrée.",
        ],
      },
      {
        type: "p",
        text: "Ces connecteurs n'entrent pas dans le port de l'autre. Un port USB-C est encore autre chose, même s'il peut transmettre une image.",
      },
      { type: "h", text: "Quand choisir HDMI ?" },
      {
        type: "p",
        text: "Pour un téléviseur, HDMI est le choix logique : presque tous en ont. Les consoles de jeux, les lecteurs multimédias et beaucoup de projecteurs utilisent aussi HDMI. Il permet également, via le téléviseur, de renvoyer le son vers une barre de son, si les deux appareils le prennent en charge.",
      },
      { type: "h", text: "Quand choisir DisplayPort ?" },
      {
        type: "p",
        text: "Pour un PC avec un moniteur, DisplayPort est souvent un bon choix. Beaucoup de cartes graphiques ont plus de sorties DisplayPort que HDMI. Avec certains moniteurs, DisplayPort permet de chaîner un deuxième moniteur, si le moniteur et la carte graphique le prennent en charge.",
      },
      { type: "h", text: "L'un est-il meilleur que l'autre ?" },
      {
        type: "p",
        text: "Pas en général. Tout dépend de la version des ports, de votre écran et du câble. Regardez dans le manuel quelle résolution et combien de hertz votre écran accepte sur chaque entrée. Si les deux entrées offrent la même chose, vous ne verrez aucune différence.",
      },
      { type: "h", text: "Votre PC a DisplayPort et votre écran HDMI" },
      {
        type: "p",
        text: "Utilisez alors un câble DisplayPort vers HDMI, ou un adaptateur avec votre propre câble HDMI. Faites attention à deux points :",
      },
      {
        type: "ul",
        items: [
          "Le sens : ces câbles et adaptateurs fonctionnent uniquement d'une source DisplayPort vers un écran HDMI.",
          "L'image : le maximum est indiqué pour chaque produit, par exemple 4K 30Hz ou 4K 60Hz. Votre PC et votre écran doivent aussi le prendre en charge.",
        ],
      },
      { type: "h", text: "Votre écran n'a que VGA" },
      {
        type: "p",
        text: "Pour un ancien moniteur ou projecteur, il existe un câble adaptateur DisplayPort vers VGA, pour du Full HD à 60Hz. VGA transmet uniquement l'image, pas le son.",
      },
      { type: "link", text: "Voir DisplayPort vers HDMI", href: "/categories/displayport-naar-hdmi" },
      { type: "link", text: "Voir tout avec DisplayPort", href: "/categories/displayport", variant: "secondary" },
    ],
  },
}
