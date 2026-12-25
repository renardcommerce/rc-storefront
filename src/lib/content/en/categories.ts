// CONCEPT: Engelse categorieteksten, nog niet nagelezen door een moedertaalspreker.
// Zelfde sleutels (handle in Medusa), opbouw en feiten als ../categories.ts en ../category-texts.ts.
import { levertijdTekst } from "../../util/levering"
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from "../../util/shipping"
import type { CategoryContent, CategoryFaq } from "../categories"

const verzendVraag = (wat: string): CategoryFaq => ({
  q: `How much does delivery cost and how soon will I get my ${wat}?`,
  a: `Delivery to the Netherlands and Belgium costs €${SHIPPING_COST.toFixed(2)} and is free for orders of €${FREE_SHIPPING_THRESHOLD} or more. The delivery time is ${levertijdTekst(undefined, "en")}. You have a 14-day cooling-off period.`,
})

const CAT6_10G =
  "CAT6 delivers 1 Gbps. Over short distances, up to about 55 metres, the CAT6 standard can also handle up to 10 Gbps, if the devices at both ends support it. Our CAT6 cables are rated for up to 1000 Mbps: use that figure when you choose."

const LENGTES = "0.5, 1, 1.5, 2, 3, 5, 10, 15, 20, 25 and 30 metres"
const LENGTE_TIP =
  "Measure the route the cable will actually take, so along the skirting board and around corners, and choose the next length up."

const RJ45_VRAAG: CategoryFaq = {
  q: "Does this cable fit my modem, TV or games console?",
  a: "Yes, if the device has a network port (RJ45). That is the standard connection on modems, routers, switches, PCs, laptops, smart TVs, games consoles and access points.",
}
const HERTZ_VRAAG: CategoryFaq = {
  q: "What is the difference between 4K 30Hz and 4K 60Hz?",
  a: "The resolution is the same (4K). The difference is the number of frames per second: 30 or 60. At 60Hz, mouse movements, sport and games look smoother. You only get this if your source and your display also support it.",
}
const DRIVER_VRAAG: CategoryFaq = {
  q: "Do I need software or drivers?",
  a: "No. The cables and adapters are plug & play: connect them, choose the right input on your display and you are done.",
}
const RICHTING_VRAAG: CategoryFaq = {
  q: "Can I also use a DisplayPort to HDMI cable the other way round?",
  a: "No. The cable works from a DisplayPort source to an HDMI display. To connect an HDMI source to a DisplayPort display, you need an HDMI to DisplayPort adapter; this is active and powered via USB.",
}
const KOPPELSTUK_1_2_VRAAG: CategoryFaq = {
  q: "Does a 1 to 2 coupler turn one internet port into two connections?",
  a: "No. A 1 to 2 coupler is not a network switch: you cannot use it to get two devices online at the same time on one port. You need a switch for that.",
}
const CAT6_10G_VRAAG: CategoryFaq = {
  q: "Can a CAT6 cable also handle 10 Gbps?",
  a: CAT6_10G,
}

export const enCategories: Record<string, CategoryContent> = {
  netwerkkabels: {
    intro:
      "Ethernet cables with RJ45 plugs for a stable wired connection: CAT6, CAT7 and CAT8, flat or round, 0.5 to 30 metres. Plus couplers to extend cables.",
    sections: [
      {
        heading: "Which network cable do you need?",
        paragraphs: [
          "A network cable (also called an internet cable, Ethernet cable or UTP cable) connects your modem or router directly to a PC, laptop, smart TV, games console or access point. You then do not depend on Wi-Fi.",
          "First choose the category: this determines the maximum speed the cable can handle. Then choose the version (flat or round) and the length. All cables have an RJ45 plug on both ends and work without installation: plug in and you are done.",
        ],
      },
      {
        heading: "Flat or round?",
        items: [
          "Flat cable: thin and flexible, easy to hide along a skirting board, in cable trunking or behind a desk.",
          "Round cable: the classic version, suitable for a fixed spot near your router, switch or desk.",
        ],
      },
      {
        heading: "Choosing the right length",
        paragraphs: [
          "Measure the route the cable will take, so along the skirting board and around corners, not in a straight line. Then choose the next length up: a cable that is pulled tight puts strain on the plugs.",
          "Is a cable slightly too short? With a 1 to 1 coupler you can join two network cables together.",
        ],
      },
    ],
    table: {
      caption: "Our network cables by category",
      head: ["Category", "Speed up to", "Version", "Lengths"],
      rows: [
        ["CAT6", "1000 Mbps", "Flat, black or white", "0.5 to 30 metres"],
        ["CAT7", "10 Gbps", "Flat, black", "0.5 to 30 metres"],
        ["CAT8", "40 Gbps", "Flat or round, black", "0.5 to 30 metres"],
      ],
    },
    faq: [
      {
        q: "What is the difference between CAT6, CAT7 and CAT8?",
        a: "The category shows the maximum speed the cable supports. Our CAT6 cables go up to 1000 Mbps, CAT7 up to 10 Gbps and CAT8 up to 40 Gbps. The plug is the same on all three: RJ45.",
      },
      {
        q: "Will my internet be faster with a CAT8 cable?",
        a: "Only if the rest of your network can also handle that speed. The speed you get depends on your internet subscription, your modem or router and the device you connect. The cable is then no longer the limiting factor.",
      },
      CAT6_10G_VRAAG,
      {
        q: "Does a network cable fit my modem, TV or games console?",
        a: RJ45_VRAAG.a,
      },
      {
        q: "Can I join two network cables together?",
        a: "Yes, with a 1 to 1 RJ45 coupler you can join two cables together. You do not need a power supply or software. The couplers are supplied in sets of 2 pieces.",
      },
      KOPPELSTUK_1_2_VRAAG,
      verzendVraag("cable"),
    ],
    links: [
      { label: "CAT6 cables", href: "/categories/cat6" },
      { label: "CAT7 cables", href: "/categories/cat7" },
      { label: "CAT8 cables", href: "/categories/cat8" },
      { label: "Flat network cables", href: "/categories/platte-netwerkkabels" },
      { label: "Couplers & splitters", href: "/categories/rj45-koppelstukken" },
      { label: "Delivery", href: "/content/verzending" },
    ],
  },

  cat8: {
    intro:
      "CAT8 network cables with RJ45 plugs, up to 40 Gbps. Flat or round, black, 0.5 to 30 metres. For a wired link to your PC, console, TV or access point.",
    sections: [
      {
        heading: "When should you choose CAT8?",
        paragraphs: [
          "CAT8 is the fastest category in our range: the cables support speeds up to 40 Gbps. Choose CAT8 if the cable must not be the weakest link, for example between modem and router, to a gaming PC or to an access point.",
          "You only get that speed if your modem, router, switch and the connected device also support it. If they do not, the cable simply works at the speed of the rest of your network.",
        ],
      },
      {
        heading: "Flat or round?",
        items: [
          "Flat: thin and flexible, fits neatly along walls, skirting boards and desks and in cable trunking.",
          "Round: the classic version, for a fixed spot near your desk, router, switch or other network equipment.",
        ],
      },
      {
        heading: "Lengths",
        paragraphs: [`Both versions are available in ${LENGTES}. ${LENGTE_TIP}`],
      },
    ],
    table: {
      caption: "Our CAT8 cables",
      head: ["Version", "Colour", "Speed up to", "Lengths"],
      rows: [
        ["Flat", "Black", "40 Gbps", "0.5 to 30 metres"],
        ["Round", "Black", "40 Gbps", "0.5 to 30 metres"],
      ],
    },
    faq: [
      {
        q: "Is CAT8 worth it at home?",
        a: "For many home networks, CAT6 (up to 1000 Mbps) is fast enough. Choose CAT8 if you want room for higher speeds, or if you are hiding the cable and do not want to replace it later. It will not be faster than your subscription and equipment allow.",
      },
      {
        q: "Does a CAT8 cable work with an older router or modem?",
        a: "Yes. The plug is RJ45, the same as on CAT6 and CAT7. The cable then works at the speed your router or modem can handle.",
      },
      {
        q: "What is the difference between the flat and the round CAT8 cable?",
        a: "Both support up to 40 Gbps and have RJ45 plugs. The flat cable is thinner and easier to hide; the round one is the classic version for a fixed spot.",
      },
      {
        q: "Can I extend a CAT8 cable?",
        a: "Yes, with a 1 to 1 RJ45 coupler you can join two cables together. You do not need a power supply or software.",
      },
      verzendVraag("cable"),
    ],
    links: [
      { label: "All network cables", href: "/categories/netwerkkabels" },
      { label: "Flat network cables", href: "/categories/platte-netwerkkabels" },
      { label: "CAT6 cables", href: "/categories/cat6" },
      { label: "Couplers & splitters", href: "/categories/rj45-koppelstukken" },
      { label: "Delivery", href: "/content/verzending" },
    ],
  },

  cat6: {
    intro:
      "CAT6 network cables with RJ45 plugs, up to 1000 Mbps. Flat, in black or white, 0.5 to 30 metres. For internet, streaming, gaming and working from home.",
    sections: [
      {
        heading: "When is CAT6 enough?",
        paragraphs: [
          "Our CAT6 cables support speeds up to 1000 Mbps (1 Gbps). For internet, streaming, gaming, video calls and working from home, that is a logical choice.",
          "The speed you actually get depends on your equipment and your internet subscription. If you want more headroom than 1 Gbps, look at CAT7 or CAT8.",
        ],
      },
      {
        heading: "CAT6 and 10 Gbps",
        paragraphs: [
          CAT6_10G,
          "If you want to be sure of more than 1 Gbps, choose CAT7 (up to 10 Gbps) or CAT8 (up to 40 Gbps).",
        ],
      },
      {
        heading: "Black or white?",
        paragraphs: [
          "All CAT6 cables are flat, so they fit neatly along walls, skirting boards and desks. You can choose black or white: white blends in along a white skirting board or door frame, black behind a TV unit or desk.",
        ],
      },
      {
        heading: "Lengths",
        paragraphs: [`Both colours are available in ${LENGTES}. ${LENGTE_TIP}`],
      },
    ],
    table: {
      caption: "Our CAT6 cables",
      head: ["Colour", "Version", "Speed up to", "Lengths"],
      rows: [
        ["Black", "Flat", "1000 Mbps", "0.5 to 30 metres"],
        ["White", "Flat", "1000 Mbps", "0.5 to 30 metres"],
      ],
    },
    faq: [
      {
        q: "Is CAT6 fast enough for my internet subscription?",
        a: "CAT6 supports up to 1000 Mbps. If you have a subscription up to 1 Gbit/s, the cable is not the limiting factor. For faster subscriptions or equipment, choose CAT7 (up to 10 Gbps) or CAT8 (up to 40 Gbps).",
      },
      CAT6_10G_VRAAG,
      {
        q: "What is the difference between CAT6 and CAT8?",
        a: "The maximum speed: CAT6 up to 1000 Mbps, CAT8 up to 40 Gbps. The plug (RJ45) is the same, so both fit the same devices.",
      },
      {
        q: "How do I hide a flat network cable neatly?",
        a: "Run the cable along the skirting board, along the wall, behind your desk or in cable trunking. Because it is flat and flexible, it follows corners easily. Choose white or black to match the surface.",
      },
      RJ45_VRAAG,
      verzendVraag("cable"),
    ],
    links: [
      { label: "All network cables", href: "/categories/netwerkkabels" },
      { label: "Flat network cables", href: "/categories/platte-netwerkkabels" },
      { label: "CAT8 cables", href: "/categories/cat8" },
      { label: "Couplers & splitters", href: "/categories/rj45-koppelstukken" },
      { label: "Delivery", href: "/content/verzending" },
    ],
  },

  "platte-netwerkkabels": {
    intro:
      "Flat network cables in CAT6, CAT7 and CAT8, black or white, 0.5 to 30 metres. Thin and flexible: easy to hide along a skirting board, wall or desk.",
    sections: [
      {
        heading: "Why a flat network cable?",
        paragraphs: [
          "A flat network cable is thin and flexible. You run it along a skirting board or wall, behind a desk or in cable trunking, and it follows corners easily. This gives you a wired connection without a thick cable in view.",
          "Both ends have a standard RJ45 plug. So the cable works with the same devices as a round network cable: plug in and you are done.",
        ],
      },
      {
        heading: "Which category should you choose?",
        items: [
          "CAT6: up to 1000 Mbps, in black or white.",
          "CAT7: up to 10 Gbps, in black.",
          "CAT8: up to 40 Gbps, in black.",
        ],
      },
      {
        heading: "The right length",
        paragraphs: [`All flat cables are available in ${LENGTES}. ${LENGTE_TIP}`],
      },
    ],
    table: {
      caption: "Our flat network cables",
      head: ["Category", "Speed up to", "Colour", "Lengths"],
      rows: [
        ["CAT6", "1000 Mbps", "Black or white", "0.5 to 30 metres"],
        ["CAT7", "10 Gbps", "Black", "0.5 to 30 metres"],
        ["CAT8", "40 Gbps", "Black", "0.5 to 30 metres"],
      ],
    },
    faq: [
      {
        q: "Is a flat network cable as fast as a round one?",
        a: "Ours are: the flat and the round CAT8 cable both support up to 40 Gbps. The category determines the maximum speed, not the shape.",
      },
      {
        q: "Which flat network cable comes in white?",
        a: "The flat CAT6 cable comes in white and in black. CAT7 and CAT8 are black.",
      },
      {
        q: "How do I hide a flat network cable neatly?",
        a: "Run the cable along the skirting board, along the wall, behind your desk or in cable trunking. Because it is flat and flexible, it follows corners easily.",
      },
      RJ45_VRAAG,
      {
        q: "What can I do if the cable is slightly too short?",
        a: "With a 1 to 1 RJ45 coupler you can join two network cables together. You do not need a power supply or software.",
      },
      verzendVraag("cable"),
    ],
    links: [
      { label: "All network cables", href: "/categories/netwerkkabels" },
      { label: "CAT6 cables", href: "/categories/cat6" },
      { label: "CAT7 cables", href: "/categories/cat7" },
      { label: "CAT8 cables", href: "/categories/cat8" },
      { label: "Couplers & splitters", href: "/categories/rj45-koppelstukken" },
    ],
  },

  "rj45-koppelstukken": {
    intro:
      "RJ45 couplers to extend or join network cables. 1 to 1 and 1 to 2, black, in sets of 2 pieces. No power supply or software needed.",
    sections: [
      {
        heading: "What does a coupler do?",
        paragraphs: [
          "A coupler has RJ45 ports that you click your network cables into. You do not need tools, a power supply or software. It is compact and black, and easy to hide behind a desk, TV unit or router.",
        ],
      },
      {
        heading: "1 to 1 or 1 to 2?",
        items: [
          "1 to 1: joins two network cables into one longer cable. Handy if an Ethernet cable is slightly too short.",
          "1 to 2: a compact RJ45 connection for cable management. Please note: this is not a network switch and does not turn one internet port into two simultaneous internet connections.",
        ],
      },
      {
        heading: "Where do you use them?",
        items: [
          "In a home office or at work.",
          "In the modem cupboard or router corner.",
          "Behind the TV unit, near a smart TV or games console.",
        ],
      },
    ],
    table: {
      caption: "Our couplers",
      head: ["Type", "Used for", "Connection", "Per pack"],
      rows: [
        ["1 to 1", "Extending two network cables", "RJ45 to RJ45", "2 pieces"],
        ["1 to 2", "Cable management, not a network switch", "RJ45 to RJ45", "2 pieces"],
      ],
    },
    faq: [
      {
        q: "How do I extend a network cable?",
        a: "Click the existing cable into one side of a 1 to 1 coupler and a second cable into the other side. It then works as one longer cable, without a power supply or software.",
      },
      KOPPELSTUK_1_2_VRAAG,
      {
        q: "Does a coupler need power?",
        a: "No. You can use it straight away, without an adapter, power cable or installation.",
      },
      {
        q: "Does a coupler work with CAT6, CAT7 and CAT8 cables?",
        a: "The couplers are made for standard RJ45 network cables. All our CAT6, CAT7 and CAT8 cables have RJ45 plugs, so they fit.",
      },
      {
        q: "How many couplers are in a pack?",
        a: "Two. Both the 1 to 1 coupler and the 1 to 2 coupler are supplied as a set of 2 pieces, handy for several places or as a spare.",
      },
      verzendVraag("coupler"),
    ],
    links: [
      { label: "All network cables", href: "/categories/netwerkkabels" },
      { label: "Flat network cables", href: "/categories/platte-netwerkkabels" },
      { label: "CAT8 cables", href: "/categories/cat8" },
      { label: "Delivery", href: "/content/verzending" },
    ],
  },

  displayport: {
    intro:
      "DisplayPort cables and adapters: from DisplayPort to HDMI, VGA or DisplayPort. Connect your PC or laptop to a monitor, TV or projector. Plug & play.",
    sections: [
      {
        heading: "Which DisplayPort cable do you need?",
        paragraphs: [
          "First check which connection your display has. Your PC, laptop, docking station or graphics card has the DisplayPort output; the cable or adapter determines what you can connect to.",
        ],
        items: [
          "Display with HDMI: DisplayPort to HDMI, as a cable or an adapter.",
          "Display with DisplayPort: a DisplayPort to DisplayPort cable.",
          "Older display or projector with VGA: a DisplayPort to VGA adapter cable (Full HD, 60Hz).",
        ],
      },
      {
        heading: "Cable or adapter?",
        items: [
          "Cable (male to male): one cable from source to display, with no separate connectors in between.",
          "Adapter or adapter cable (male to female): you use the HDMI or VGA cable you already have.",
        ],
      },
      {
        heading: "Check the direction",
        paragraphs: [
          "A DisplayPort to HDMI cable works from a DisplayPort source to an HDMI display. If you want the reverse, an HDMI source on a DisplayPort display, you need an HDMI to DisplayPort adapter. This is active and powered via USB.",
        ],
      },
      {
        heading: "Resolution and hertz",
        paragraphs: [
          "Each product shows the maximum resolution and the number of hertz (Hz), for example 4K 30Hz or 4K 60Hz. The higher the number of hertz, the smoother moving images look. You only get this if your source and your display also support it.",
        ],
      },
    ],
    table: {
      caption: "Our DisplayPort cables and adapters",
      head: ["Connection", "Picture up to", "Version"],
      rows: [
        ["DisplayPort to HDMI", "4K 30Hz, 4K 60Hz, 4K 120Hz or 8K 60Hz", "Cable from 1 to 3 metres, adapter or adapter cable"],
        ["DisplayPort to DisplayPort", "16K 120Hz", "Cable of 1, 2 or 3 metres"],
        ["DisplayPort to VGA", "Full HD 60Hz", "Adapter cable"],
        ["HDMI to DisplayPort", "4K 60Hz", "Active adapter or cable with USB power"],
      ],
    },
    faq: [
      {
        q: "Does DisplayPort to HDMI also carry sound?",
        a: "Yes. Picture and sound travel together via HDMI, if both devices support this.",
      },
      RICHTING_VRAAG,
      HERTZ_VRAAG,
      DRIVER_VRAAG,
      {
        q: "My laptop has a smaller port. What now?",
        a: "Your laptop may have Mini DisplayPort. A standard DisplayPort plug does not fit that. We have separate Mini DisplayPort cables and adapters for this.",
      },
      verzendVraag("cable or adapter"),
    ],
    links: [
      { label: "DisplayPort to HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Audio & Video", href: "/categories/audio-video" },
      { label: "Delivery", href: "/content/verzending" },
    ],
  },

  "displayport-naar-hdmi": {
    intro:
      "DisplayPort to HDMI cables and adapters. Connect a PC or laptop with DisplayPort to a TV, monitor or projector with HDMI. 4K and 8K, plug & play.",
    sections: [
      {
        heading: "Cable, adapter or adapter cable?",
        items: [
          "Cable (DisplayPort male to HDMI male): all in one. You do not need a separate adapter or extra HDMI cable. Lengths: 1, 1.8, 2 and 3 metres.",
          "Compact adapter (DisplayPort male to HDMI female): a small connector that you plug your own HDMI cable into.",
          "Adapter cable: a short piece of cable with an HDMI port, also for your own HDMI cable.",
        ],
      },
      {
        heading: "Which resolution should you choose?",
        paragraphs: [
          "Our DisplayPort to HDMI products are available for 4K 30Hz, 4K 60Hz, 4K 120Hz and 8K 60Hz. Choose what your display can handle. A higher version also works on a display with a lower resolution; the other way round, a 4K 30Hz cable limits a 4K 60Hz display to 30 frames per second.",
        ],
      },
      {
        heading: "Only from DisplayPort to HDMI",
        paragraphs: [
          "You connect the DisplayPort end to the source (PC, laptop, docking station or graphics card) and the HDMI end to the display. It does not work the other way round: for an HDMI source on a DisplayPort display, there is the HDMI to DisplayPort adapter with USB power.",
        ],
      },
      {
        heading: "Versions",
        paragraphs: [
          "Besides the standard version, there are adapters with an aluminium housing and cables with a strong, flexible nylon sleeve for heavier use.",
        ],
      },
    ],
    table: {
      caption: "DisplayPort to HDMI: our versions",
      head: ["Version", "Picture up to", "Length"],
      rows: [
        ["Cable", "4K 30Hz, 4K 60Hz, 4K 120Hz or 8K 60Hz", "1, 1.8, 2 or 3 metres"],
        ["Compact adapter", "4K 30Hz or 4K 60Hz", "No cable"],
        ["Adapter cable", "4K 30Hz, 4K 60Hz or 8K 60Hz", "Short cable"],
      ],
    },
    faq: [
      {
        q: "Does a DisplayPort to HDMI cable also carry sound?",
        a: "Yes. Picture and sound travel together via HDMI, if both devices support this.",
      },
      RICHTING_VRAAG,
      HERTZ_VRAAG,
      {
        q: "Can I use this to connect my PC to a TV?",
        a: "Yes. The cables and adapters are suitable for monitors, TVs and projectors with an HDMI input. On the TV, choose the HDMI input you plugged the cable into.",
      },
      DRIVER_VRAAG,
      verzendVraag("cable or adapter"),
    ],
    links: [
      { label: "All DisplayPort cables", href: "/categories/displayport" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Audio & Video", href: "/categories/audio-video" },
      { label: "Delivery", href: "/content/verzending" },
    ],
  },

  "mini-displayport": {
    intro:
      "Mini DisplayPort cables and adapters to HDMI and DisplayPort. Connect your laptop or PC with Mini DisplayPort to a monitor, TV or projector.",
    sections: [
      {
        heading: "Do you have Mini DisplayPort?",
        paragraphs: [
          "Mini DisplayPort is the small version of DisplayPort. Check which output your laptop or PC has before you order: a Mini DisplayPort plug does not fit a standard DisplayPort port, and vice versa.",
        ],
      },
      {
        heading: "To HDMI or to DisplayPort?",
        items: [
          "Display with HDMI: a Mini DisplayPort to HDMI cable of 1.8 or 3 metres, or an adapter cable for your own HDMI cable. In 4K 30Hz and 4K 60Hz.",
          "Display with DisplayPort: a Mini DisplayPort to DisplayPort cable of 1, 2 or 3 metres.",
          "Adapter: an aluminium adapter from Mini DisplayPort to DisplayPort, or from DisplayPort to Mini DisplayPort (4K 60Hz).",
        ],
      },
      {
        heading: "Cable or adapter cable?",
        paragraphs: [
          "A cable takes you straight from your laptop to the display. An adapter cable is short and has an HDMI port: you use it with an HDMI display or with a separate HDMI cable you already have.",
        ],
      },
    ],
    table: {
      caption: "Our Mini DisplayPort cables and adapters",
      head: ["Connection", "Picture up to", "Version"],
      rows: [
        ["Mini DisplayPort to HDMI", "4K 30Hz or 4K 60Hz", "Cable of 1.8 or 3 metres, or adapter cable"],
        ["Mini DisplayPort to DisplayPort", "16K 60Hz", "Cable of 1, 2 or 3 metres"],
        ["Mini DisplayPort and DisplayPort, adapter", "4K 60Hz", "Aluminium adapter"],
      ],
    },
    faq: [
      {
        q: "Does Mini DisplayPort to HDMI also carry sound?",
        a: "Yes, the cables and adapters are suitable for picture and sound, if your device supports audio via Mini DisplayPort.",
      },
      {
        q: "Can I use the adapter cable with my own HDMI cable?",
        a: "Yes. The adapter cable has an HDMI port. You plug your own HDMI cable into it, or connect it to a display with a fixed HDMI cable.",
      },
      HERTZ_VRAAG,
      DRIVER_VRAAG,
      verzendVraag("cable or adapter"),
    ],
    links: [
      { label: "All DisplayPort cables", href: "/categories/displayport" },
      { label: "DisplayPort to HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Audio & Video", href: "/categories/audio-video" },
      { label: "Delivery", href: "/content/verzending" },
    ],
  },

  "audio-video": {
    intro:
      "Cables and adapters to connect your PC or laptop to a monitor, TV or projector. From DisplayPort or Mini DisplayPort to HDMI or VGA. Plug & play.",
    sections: [
      {
        heading: "How to find the right cable",
        paragraphs: [
          "Look at two connections: the output of your computer and the input of your display. The cable or adapter bridges the two.",
        ],
        items: [
          "Your computer has DisplayPort and your display HDMI: choose DisplayPort to HDMI.",
          "Your computer has the smaller Mini DisplayPort and your display HDMI: choose Mini DisplayPort to HDMI.",
          "Your computer has DisplayPort and your older monitor or projector VGA: choose DisplayPort to VGA.",
        ],
      },
      {
        heading: "Cable, adapter or adapter cable?",
        items: [
          "Cable: runs straight from your computer to the display.",
          "Adapter: a small piece that you plug your own HDMI cable into.",
          "Adapter cable: the same idea, but with a short length of cable. That puts less pressure on your laptop's port.",
        ],
      },
      {
        heading: "Check resolution, hertz and direction",
        paragraphs: [
          "Each product shows the highest picture quality it supports, such as 4K 30Hz or 4K 60Hz. Your computer and your display must support that too.",
          "The cables work in one direction: from the computer to the display. So check which end is DisplayPort and which end is HDMI or VGA.",
        ],
      },
    ],
    table: {
      caption: "From your computer to your display",
      head: ["Connection", "Picture up to", "Sound", "Version"],
      rows: [
        ["DisplayPort to HDMI", "4K 30Hz, 4K 60Hz, 4K 120Hz or 8K 60Hz", "Yes, if your devices support it", "Cable, adapter or adapter cable"],
        ["Mini DisplayPort to HDMI", "4K 30Hz or 4K 60Hz", "Yes, if your devices support it", "Cable or adapter cable"],
        ["DisplayPort to VGA", "Full HD 60Hz", "No", "Adapter cable"],
      ],
    },
    faq: [
      {
        q: "How do I know whether I have DisplayPort or HDMI?",
        a: "A DisplayPort plug has one angled corner, an HDMI plug tapers on both sides. The name is often printed next to the port. Mini DisplayPort is much smaller and almost square.",
      },
      {
        q: "Will I also get sound on my TV or monitor?",
        a: "Via HDMI, yes, if your computer and your display support it. Then choose the display as the sound output on your computer. VGA only carries the picture.",
      },
      {
        q: "Can I still use an old monitor or projector with VGA?",
        a: "Yes, with a DisplayPort to VGA adapter cable. It goes up to Full HD at 60Hz. You also need a separate VGA cable, which is not included.",
      },
      HERTZ_VRAAG,
      DRIVER_VRAAG,
      verzendVraag("cable or adapter"),
    ],
    links: [
      { label: "DisplayPort", href: "/categories/displayport" },
      { label: "DisplayPort to HDMI", href: "/categories/displayport-naar-hdmi" },
      { label: "Mini DisplayPort", href: "/categories/mini-displayport" },
      { label: "Delivery", href: "/content/verzending" },
    ],
  },
}
