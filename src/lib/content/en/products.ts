// CONCEPT: Engelse productteksten, nog niet nagelezen door een moedertaalspreker. Sleutel = handle in Medusa.
// Zelfde regels als product-texts.ts: elke waarde komt uit onze eigen productdata; geen prijzen,
// voorraad of levertijd. In Medusa zelf wijzigt er niets: titel en omschrijving staan hier.
import type { CategoryFaq } from "../categories"
import type { LocalProductText } from "../fr/products"
import type { ProductSpecRow } from "../product-texts"

const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`
const html = (intro: string, voordelen: string[], letOp: string[]) =>
  `<p>${intro}</p><p><strong>Key features</strong></p>${ul(voordelen)}<p><strong>Good to know</strong></p>${ul(letOp)}`

// ---------- netwerkkabels ----------

const NETWERK_GESCHIKT = [
  "Modem, router and switch",
  "PC and laptop",
  "Smart TV, games console and media player",
  "Access point",
  "At home and in the office, indoors",
]
const NETWERK_NIET = ["Devices without an RJ45 network port", "Outdoor use"]

const RJ45_VRAAG: CategoryFaq = {
  q: "Does this cable fit my modem, TV or games console?",
  a: "Yes, if the device has an RJ45 network port. The cable works with modems, routers, switches, PCs, laptops, games consoles, smart TVs and access points. Plug it into two network ports and it works.",
}
const BINNEN_VRAAG: CategoryFaq = {
  q: "Can I run this cable outdoors or under a door?",
  a: "The cable is intended for indoor use. Avoid sharp bends and pinching, and do not leave it under a door or heavy furniture for long periods.",
}
const CAT8_SNELHEID_VRAAG: CategoryFaq = {
  q: "Will I get 40 Gbps with this cable?",
  a: "Only if your modem, router, switch and the connected device also support that speed. Your internet speed still depends on your subscription and provider. The cable is then not the limiting factor.",
}

const METRES: Record<string, string> = { "0.5": "0.5 metres", "1": "1 metre", "2": "2 metres", "3": "3 metres" }
const LENGTE_TIP = "Measure the route the cable will actually take and make sure there is no strain on the plugs."
const LENGTE_GEBRUIK: Record<string, string> = {
  "0.5": "For devices right next to or above each other, such as a modem, router and switch grouped together.",
  "1": "For devices that are close together, for example from router to switch or to a PC on the same desk.",
  "2": "For a PC, laptop, TV or games console a short distance from the modem or router, for example in the same piece of furniture.",
  "3": "For a device in the same room as the modem or router, when the cable runs along the skirting board or behind furniture.",
}

type Netwerk = {
  cat: "CAT6" | "CAT8"
  snelheid: string
  vorm: "Flat" | "Round"
  lengte: "0.5" | "1" | "2" | "3"
}

const netwerkMeta = (n: Netwerk): string => {
  const begin = `${n.vorm} black ${n.cat} network cable, ${METRES[n.lengte]}, up to ${n.snelheid}`
  if (n.cat === "CAT6") return `${begin}. For internet, streaming, gaming and work. Easy to hide along a skirting board.`
  return n.vorm === "Flat"
    ? `${begin}. Easy to hide along a skirting board or desk. For modem, router, PC, TV and console.`
    : `${begin}, with RJ45 plugs. For a fixed spot near your desk, router, switch or access point.`
}

const netwerk = (n: Netwerk): LocalProductText => {
  const plat = n.vorm === "Flat"
  const specs: ProductSpecRow[] = [
    { label: "Type", value: "Network cable (Ethernet cable)" },
    { label: "Category", value: n.cat },
    { label: "Speed", value: `up to ${n.snelheid}` },
    { label: "Version", value: n.vorm },
    { label: "Cable type", value: "UTP" },
    { label: "Connection", value: "RJ45 to RJ45" },
    { label: "Length", value: `${n.lengte} m` },
    { label: "Colour", value: "Black" },
    { label: "Use", value: "Indoors" },
  ]
  const lengteVraag: CategoryFaq = {
    q: `What is a ${n.lengte}-metre network cable useful for?`,
    a: `${LENGTE_GEBRUIK[n.lengte]} ${LENGTE_TIP}`,
  }
  return {
    title: `${n.cat} network cable - Ethernet up to ${n.snelheid} - ${n.vorm} RJ45 UTP cable - Black - ${METRES[n.lengte]}`,
    meta: netwerkMeta(n),
    description: html(
      `This ${n.cat} network cable from RC Choice gives your devices a stable wired connection, so you rely less on Wi-Fi. ${
        plat
          ? "The flat black cable is easy to hide along a skirting board, behind a desk or in cable trunking."
          : "The round black cable suits a fixed spot near your desk, router or switch."
      }`,
      [
        `Supports speeds up to ${n.snelheid}, if your modem, router, switch and device support them.`,
        "An RJ45 plug on each end: plug it in and you are done, no installation needed.",
        "For modem, router, switch, PC, laptop, smart TV, games console and access point.",
      ],
      [
        "Only suitable for devices with an RJ45 network port.",
        "Your internet speed also depends on your subscription and provider.",
        "Intended for indoor use. Avoid sharp bends, pinching and leaving it under furniture or a door for long periods.",
        "Choose a cable that is long enough, so there is no strain on the plugs.",
      ]
    ),
    specs,
    suitableFor: [
      ...NETWERK_GESCHIKT,
      plat
        ? "Hiding along a skirting board, wall or desk, or in cable trunking"
        : "A fixed spot near a desk, router or switch",
    ],
    notFor: NETWERK_NIET,
    faq:
      n.cat === "CAT6"
        ? [
            {
              q: "Is this CAT6 cable fast enough for my internet?",
              a: "The cable supports speeds up to 1000 Mbps. It is intended for internet, streaming, gaming and work. The speed you get also depends on your modem, router, switch, device and internet subscription.",
            },
            lengteVraag,
            RJ45_VRAAG,
            BINNEN_VRAAG,
          ]
        : plat
          ? [lengteVraag, CAT8_SNELHEID_VRAAG, RJ45_VRAAG, BINNEN_VRAAG]
          : [
              {
                q: "When should you choose the round CAT8 cable instead of the flat one?",
                a: "The speed is the same: both support up to 40 Gbps. Round is the version for a fixed spot near your desk, router, switch or other network equipment. Flat is thinner and easier to hide along a skirting board.",
              },
              CAT8_SNELHEID_VRAAG,
              lengteVraag,
              RJ45_VRAAG,
            ],
  }
}

const cat8 = (vorm: Netwerk["vorm"], lengte: Netwerk["lengte"]) => netwerk({ cat: "CAT8", snelheid: "40 Gbps", vorm, lengte })

// ---------- koppelstuk ----------

const KOPPELSTUK_1_NAAR_2: LocalProductText = {
  title: "Network cable coupler - 1 to 2 - RJ45 to RJ45 - 2 pieces",
  meta: "Black RJ45 coupler, 1 to 2, set of 2 pieces. Click your network cables neatly into place, no power or software needed. Please note: it is not a network switch.",
  description: html(
    "This compact 1 to 2 RJ45 coupler from RC Choice lets you connect your network cables. It is a handy way to keep your cables tidy and in place. Important: this coupler is not a network switch and does not turn one internet port into two simultaneous connections.",
    [
      "RJ45 to RJ45 connection for standard network cables.",
      "Compact and black, easy to place behind furniture, a desk or a router.",
      "No power or software needed: click the plugs into place and you are done.",
      "Supplied as a set of 2 pieces.",
    ],
    [
      "This product is not a switch, router or signal booster.",
      "To get two devices online at the same time, use a network switch.",
      "The final speed depends on your cables, devices and subscription.",
      "Check that the RJ45 plugs are firmly clicked into place.",
    ]
  ),
  specs: [
    { label: "Type", value: "RJ45 coupler" },
    { label: "Version", value: "1 to 2" },
    { label: "Connection", value: "RJ45 to RJ45" },
    { label: "Quantity", value: "2 pieces" },
    { label: "Colour", value: "Black" },
    { label: "Length", value: "approx. 0.04 m" },
    { label: "Power supply", value: "Not needed" },
    { label: "Installation", value: "Plug & play, no software" },
  ],
  suitableFor: [
    "Standard RJ45 network cables",
    "Cable management in a home office or at work",
    "Modem cupboard or router corner",
    "Behind a TV, media box, computer or games console",
  ],
  notFor: ["Getting two devices online at the same time on one port: you need a network switch for that"],
  faq: [
    {
      q: "Can I use this to get two devices online at the same time on one port?",
      a: "No. This coupler is not a network switch, router or signal booster. It does not turn one internet port into two simultaneous internet connections. To connect two devices by cable at the same time, use a network switch.",
    },
    {
      q: "So what do you use a 1 to 2 coupler for?",
      a: "For cable management: it is a compact RJ45 connection that you click your network cables into, so they stay neatly connected and you do not have to keep unplugging them.",
    },
    {
      q: "Does the coupler need power or software?",
      a: "No. Click the RJ45 plugs firmly into place and the coupler is ready to use, with no adapter, power cable or installation program.",
    },
    {
      q: "How many couplers are in the pack?",
      a: "Two. The coupler is supplied as a set of 2 pieces, in a compact black version.",
    },
  ],
}

// ---------- DisplayPort ----------

type Wat = "cable" | "adapter" | "adapter cable"

const richtingVraag = (wat: Wat): CategoryFaq => ({
  q: `Can I also use this ${wat} from HDMI to DisplayPort?`,
  a: "No. The signal goes in one direction: from a DisplayPort source to an HDMI display. To connect an HDMI source to a DisplayPort display, you need an HDMI to DisplayPort cable or an active adapter.",
})
const anderePoortVraag = (wat: Wat): CategoryFaq => ({
  q: `Does this ${wat} fit a laptop with USB-C or Mini DisplayPort?`,
  a: "No. The plug is a standard DisplayPort plug. It does not fit a USB-C or Mini DisplayPort port. Check which output your PC or laptop has before you order.",
})
const HZ_30_VRAAG: CategoryFaq = {
  q: "What does 4K 30Hz mean?",
  a: "Your display receives a 4K picture at 30 frames per second. With the 4K 60Hz version it is 60, so mouse movements, sport and games look smoother. You only get 4K 30Hz if your source and your display support it.",
}
const hz60Vraag = (wat: Wat, metKabel: boolean): CategoryFaq => ({
  q: `Will I always get 4K 60Hz with this ${wat}?`,
  a: `Only if your source, your display${metKabel ? ", your HDMI cable" : ""} and the settings support 4K 60Hz. So the maximum resolution and refresh rate also depend on your devices.`,
})
const hdmiKabelVraag = (wat: Wat): CategoryFaq => ({
  q: `Do I still need an HDMI cable with this ${wat}?`,
  a: `Yes. The ${wat} has an HDMI port (female). You plug a separate HDMI cable into it and connect that to your monitor, TV or projector.`,
})

const RICHTING_DP = "Works in one direction only: from DisplayPort to HDMI, not the other way round."
const GEEN_USBC = "Not suitable for USB-C or Mini DisplayPort ports."

const dpHdmiKabel = (beeld: "4K 30Hz" | "4K 60Hz", lengte: "1.8" | "3"): LocalProductText => ({
  title: `DisplayPort to HDMI cable - ${beeld} - ${lengte} metres - DP male to HDMI male`,
  meta: `DisplayPort to HDMI cable, ${lengte} metres, picture up to ${beeld}. Straight from a PC or laptop with DisplayPort to a TV, monitor or projector with HDMI.`,
  description: html(
    "This DisplayPort to HDMI cable from RC Choice connects a PC, laptop or graphics card with DisplayPort to a TV, monitor or projector with HDMI. Handy for a second screen, a presentation, working from home, films or games.",
    [
      `Picture up to ${beeld}, if the source, display and settings support it.`,
      "One cable, male to male: no adapter or separate HDMI cable needed.",
      "Can also carry sound, if both devices support it.",
      "Plug & play.",
    ],
    [RICHTING_DP, GEEN_USBC, "The maximum resolution and refresh rate also depend on your devices."]
  ),
  specs: [
    { label: "Type", value: "Cable" },
    { label: "Connection", value: "DisplayPort to HDMI" },
    { label: "Plugs", value: "DisplayPort male to HDMI male" },
    { label: "Picture up to", value: beeld },
    { label: "Length", value: `${lengte} m` },
    { label: "Direction", value: "Only from DisplayPort to HDMI" },
    { label: "Sound", value: "Possible via HDMI, if both devices support it" },
    { label: "Installation", value: "Plug & play" },
  ],
  suitableFor: [
    "PC, laptop or graphics card with DisplayPort output",
    "TV, monitor or projector with HDMI input",
    "A second screen for working from home or the office",
    "Presentations, films, series and games on a bigger screen",
  ],
  notFor: ["An HDMI source on a DisplayPort display", "USB-C or Mini DisplayPort ports"],
  faq: [
    {
      q: "Do I still need an adapter or a separate HDMI cable?",
      a: "No. This is one cable with a DisplayPort plug on one end and an HDMI plug on the other. The DisplayPort end goes into your PC or laptop, the HDMI end into the display.",
    },
    richtingVraag("cable"),
    beeld === "4K 30Hz" ? HZ_30_VRAAG : hz60Vraag("cable", false),
    anderePoortVraag("cable"),
  ],
})

const ADAPTER_GESCHIKT = [
  "PC, laptop, docking station or workstation with DisplayPort output",
  "Monitor, TV or projector with HDMI input",
  "Your own HDMI cable",
  "A second screen, home office or presentation",
]
const ADAPTER_NIET = ["An HDMI source on a DisplayPort display", "USB-C or Mini DisplayPort ports"]

const adapterSpecs = (type: string, beeld: string): ProductSpecRow[] => [
  { label: "Type", value: type },
  { label: "Connection", value: "DisplayPort to HDMI" },
  { label: "Plugs", value: "DisplayPort male to HDMI female" },
  { label: "Picture up to", value: beeld },
  { label: "Direction", value: "Only from DisplayPort to HDMI" },
  { label: "Sound", value: "Via HDMI, if both devices support it" },
  { label: "HDMI cable", value: "Needed separately" },
  { label: "Installation", value: "Plug & play, no driver or software" },
]

const ADAPTER_COMPACT_60: LocalProductText = {
  title: "DisplayPort to HDMI adapter - 4K 60Hz - DP male to HDMI female - Compact",
  meta: "Compact DisplayPort to HDMI adapter, picture up to 4K 60Hz. Use your own HDMI cable between your PC or laptop and a monitor, TV or projector.",
  description: html(
    "This compact adapter from RC Choice connects the DisplayPort output of your PC or laptop to a monitor, TV or projector with HDMI, using your own HDMI cable.",
    [
      "Picture up to 4K 60Hz, if the source, display and HDMI cable support it.",
      "Compact, one-piece design.",
      "Picture and sound via HDMI, if both devices support it.",
      "Plug & play, no driver or software.",
    ],
    ["You need a separate HDMI cable.", RICHTING_DP, GEEN_USBC]
  ),
  specs: adapterSpecs("Compact adapter", "4K 60Hz"),
  suitableFor: ADAPTER_GESCHIKT,
  notFor: ADAPTER_NIET,
  faq: [
    hdmiKabelVraag("adapter"),
    richtingVraag("adapter"),
    hz60Vraag("adapter", true),
    {
      q: "Does the adapter also carry sound?",
      a: "Yes, picture and sound travel together via HDMI, if your source and your display both support this.",
    },
  ],
}

const ADAPTERKABEL_30: LocalProductText = {
  title: "DisplayPort to HDMI adapter cable - 4K 30Hz - DP male to HDMI female",
  meta: "DisplayPort to HDMI adapter cable, picture up to 4K 30Hz. Short and flexible, so less pressure on your PC or laptop port. For use with your own HDMI cable.",
  description: html(
    "This adapter cable from RC Choice connects the DisplayPort output of your PC or laptop to a monitor, TV or projector with HDMI, using your own HDMI cable. The short, flexible cable reduces pressure on your device's port.",
    [
      "Picture up to 4K 30Hz, if the source, display and HDMI cable support it.",
      "Short, flexible cable between the DisplayPort plug and the HDMI port.",
      "Picture and sound via HDMI, if both devices support it.",
      "Plug & play, no driver or software.",
    ],
    ["You need a separate HDMI cable.", RICHTING_DP, GEEN_USBC]
  ),
  specs: adapterSpecs("Adapter cable", "4K 30Hz"),
  suitableFor: ADAPTER_GESCHIKT,
  notFor: ADAPTER_NIET,
  faq: [
    hdmiKabelVraag("adapter cable"),
    {
      q: "What is the difference from the compact adapter?",
      a: "The adapter cable has a short, flexible piece of cable between the DisplayPort plug and the HDMI port. This puts less pressure on the port of your PC or laptop. The compact adapter is one solid block.",
    },
    richtingVraag("adapter cable"),
    HZ_30_VRAAG,
  ],
}

const ADAPTERKABEL_VGA: LocalProductText = {
  title: "DisplayPort to VGA adapter cable - Full HD 60Hz - DP male to VGA female",
  meta: "DisplayPort to VGA adapter cable, Full HD at 60Hz. Connect a PC or laptop to an older VGA display or a projector. VGA cable needed separately.",
  description: html(
    "This adapter cable from RC Choice connects a PC or laptop with DisplayPort to a VGA monitor or projector, so you can keep using an older display.",
    [
      "Picture up to Full HD 1080p at 60Hz, if the device, display and VGA cable support it.",
      "VGA port (female) for your own VGA cable.",
      "Plug & play, no software.",
    ],
    [
      "VGA only carries the picture, not sound.",
      "Works in one direction only: from DisplayPort to VGA, not the other way round.",
      "You need a separate VGA cable.",
    ]
  ),
  specs: [
    { label: "Type", value: "Adapter cable" },
    { label: "Connection", value: "DisplayPort to VGA" },
    { label: "Plugs", value: "DisplayPort male to VGA female" },
    { label: "Picture up to", value: "Full HD 1080p, 60Hz" },
    { label: "Length", value: "approx. 0.15 m" },
    { label: "Colour", value: "Black" },
    { label: "Direction", value: "Only from DisplayPort to VGA" },
    { label: "Sound", value: "No, VGA only carries the picture" },
    { label: "VGA cable", value: "Needed separately, not included" },
    { label: "Installation", value: "Plug & play, no driver or software" },
  ],
  suitableFor: [
    "Laptop, desktop or graphics card with DisplayPort output",
    "Monitor, projector or display with VGA input",
    "Reusing an older VGA display",
    "Presentations with a VGA projector",
  ],
  notFor: ["A VGA source on a DisplayPort display", "HDMI, USB-C or Mini DisplayPort ports"],
  faq: [
    {
      q: "Does this adapter also carry sound?",
      a: "No. VGA only carries the picture, not sound. The sound comes from your computer, your laptop or separate speakers.",
    },
    {
      q: "Is a VGA cable included?",
      a: "No. The adapter has a VGA port (female). You need a separate VGA cable between the adapter and your monitor or projector.",
    },
    {
      q: "Does the adapter also work from VGA to DisplayPort?",
      a: "No. The adapter only works from a DisplayPort source to a VGA display. The reverse direction is not supported.",
    },
    {
      q: "What resolution can I get with this adapter?",
      a: "Up to Full HD 1080p at 60Hz. Your device, your display and your VGA cable must also support this.",
    },
  ],
}

const ADAPTERKABEL_MINI: LocalProductText = {
  title: "Mini DisplayPort to HDMI adapter cable - 4K 30Hz - Mini DP male to HDMI female",
  meta: "Mini DisplayPort to HDMI adapter cable, picture up to 4K 30Hz. Connect your laptop or PC to a monitor, TV or projector with your own HDMI cable.",
  description: html(
    "This adapter cable from RC Choice connects a laptop or PC with Mini DisplayPort to a monitor, TV or projector with HDMI, using your own HDMI cable.",
    [
      "Picture up to 4K 30Hz, if the device, display and HDMI cable support it.",
      "Picture and sound, if your device supports audio via Mini DisplayPort.",
      "Plug & play, no driver or software.",
    ],
    [
      "Works in one direction only: from Mini DisplayPort to HDMI, not the other way round.",
      "This is not a USB-C adapter. Check that your device really has Mini DisplayPort.",
      "You need a separate HDMI cable.",
    ]
  ),
  specs: [
    { label: "Type", value: "Adapter cable" },
    { label: "Connection", value: "Mini DisplayPort to HDMI" },
    { label: "Plugs", value: "Mini DisplayPort male to HDMI female" },
    { label: "Picture up to", value: "4K 30Hz" },
    { label: "Direction", value: "Only from Mini DisplayPort to HDMI" },
    { label: "Sound", value: "Yes, if your device supports audio via Mini DisplayPort" },
    { label: "HDMI cable", value: "Needed separately" },
    { label: "Installation", value: "Plug & play, no driver or software" },
  ],
  suitableFor: [
    "Laptop or PC with Mini DisplayPort output",
    "Monitor, TV or projector with HDMI input",
    "Your own HDMI cable",
    "An extra screen for work, study or presentations",
  ],
  notFor: ["USB-C ports", "A standard DisplayPort output", "An HDMI source on a Mini DisplayPort display"],
  faq: [
    {
      q: "How do I know if my laptop has Mini DisplayPort?",
      a: "Mini DisplayPort is the small version of DisplayPort and is not the same as USB-C. Check the port on your laptop or PC before you order: this adapter cable only fits a Mini DisplayPort output.",
    },
    hdmiKabelVraag("adapter cable"),
    {
      q: "Does the adapter cable also carry sound?",
      a: "Yes, the adapter cable is suitable for picture and sound, if your device supports audio via Mini DisplayPort.",
    },
    {
      q: "Does the adapter cable also work from HDMI to Mini DisplayPort?",
      a: "No. The adapter cable works in one direction: from a Mini DisplayPort source to an HDMI display. It does not work the other way round.",
    },
  ],
}

// ---------- per product ----------

const CAT8_PLAT = "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-platte-utp-kabel-zwart"

export const enProducts: Record<string, LocalProductText> = {
  [`${CAT8_PLAT}-0-5-meter`]: cat8("Flat", "0.5"),
  [`${CAT8_PLAT}-1-meter`]: cat8("Flat", "1"),
  [`${CAT8_PLAT}-2-meter`]: cat8("Flat", "2"),
  [`${CAT8_PLAT}-3-meter`]: cat8("Flat", "3"),
  "internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-ronde-utp-kabel-zwart-1-meter": cat8("Round", "1"),
  "internetkabel-cat6-ethernet-netwerk-tot-1000mbps-rj45-platte-utp-kabel-zwart-2-meter": netwerk({ cat: "CAT6", snelheid: "1000 Mbps", vorm: "Flat", lengte: "2" }),
  "internet-kabel-koppelstuk-1-naar-2-rj45-naar-rj45-verlengstuk-2-stuks": KOPPELSTUK_1_NAAR_2,
  "displayport-naar-hdmi-kabel-4k-30hz-3-meter-dp-male-naar-hdmi-male": dpHdmiKabel("4K 30Hz", "3"),
  "displayport-naar-hdmi-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male": dpHdmiKabel("4K 60Hz", "1.8"),
  "displayport-naar-hdmi-kabel-4k-60hz-3-meter-dp-male-naar-hdmi-male": dpHdmiKabel("4K 60Hz", "3"),
  "displayport-naar-hdmi-adapter-4k-60hz-dp-male-naar-hdmi-female-compact": ADAPTER_COMPACT_60,
  "displayport-naar-hdmi-adapter-kabel-4k-30hz-dp-male-naar-hdmi-female": ADAPTERKABEL_30,
  "displayport-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female": ADAPTERKABEL_VGA,
  "mini-displayport-naar-hdmi-adapter-kabel-4k-30hz-mini-dp-male-naar-hdmi-female": ADAPTERKABEL_MINI,
}
