// CONCEPT: Engelse koopgidsen, nog niet nagelezen door een moedertaalspreker.
// Sleutel = slug uit ../guides.ts. Zelfde blokken, volgorde en links als de Nederlandse gidsen.
import type { ContentPage } from "../pages"

const LENGTHS = "0.5, 1, 1.5, 2, 3, 5, 10, 15, 20, 25 and 30 metres"

// Zie CAT6_10G_STANDAARD en CAT6_10G_ONZE_KABELS in ../category-texts.ts.
const CAT6_10G_STANDARD =
  "CAT6 delivers 1 Gbps. Over short distances, up to about 55 metres, the CAT6 standard can also handle up to 10 Gbps, if the devices at both ends support it."
const CAT6_10G_OUR_CABLES =
  "Our CAT6 cables are rated for up to 1000 Mbps: use that figure when you choose."

export const enGuides: Record<string, ContentPage> = {
  "welke-netwerkkabel-heb-ik-nodig": {
    title: "Which network cable do I need?",
    description:
      "The right network cable in three steps: category (CAT6, CAT7 or CAT8), flat or round, and length. With a quick guide to choosing.",
    blocks: [
      {
        type: "p",
        text: "You choose a network cable in three steps: the category, the shape and the length. You do not need to choose the plug. All network cables in our shop have an RJ45 plug at both ends, the standard connection on modems, routers, switches, PCs, laptops, smart TVs, games consoles and access points.",
      },
      { type: "h", text: "Step 1: choose the category" },
      {
        type: "p",
        text: "The category (CAT) tells you the maximum speed the cable supports.",
      },
      {
        type: "ul",
        items: [
          "CAT6: up to 1000 Mbps. For internet, streaming, gaming and working from home.",
          "CAT7: up to 10 Gbps. For anyone who wants more headroom than 1 Gbps.",
          "CAT8: up to 40 Gbps. The fastest cable in our range.",
        ],
      },
      {
        type: "p",
        text: "A faster cable does not automatically make your internet faster. The speed you get depends on your subscription, your modem or router and the device you connect. The cable simply must not be the weakest link.",
      },
      { type: "h", text: "Step 2: flat or round" },
      {
        type: "ul",
        items: [
          "Flat: thin and flexible. Easy to tuck away along a skirting board, a wall or behind a desk. Flat cables are available in CAT6, CAT7 and CAT8.",
          "Round: the classic version, for a fixed spot near your router, switch or desk. Round is available in CAT8.",
        ],
      },
      {
        type: "p",
        text: "With our cables, the shape makes no difference to the speed: the flat and round CAT8 cables both support up to 40 Gbps.",
      },
      { type: "h", text: "Step 3: the length" },
      {
        type: "p",
        text: `Measure the route the cable will actually take: along the skirting board, around the door frame and up to the device. That is almost always longer than the straight line. Then choose the next length up. Our cables are available in ${LENGTHS}.`,
      },
      {
        type: "p",
        text: "A cable that is pulled tight puts strain on the plugs and on the ports of your equipment. Half a metre too long is better than ten centimetres too short. The cables are intended for indoor use.",
      },
      { type: "h", text: "Quick choice" },
      {
        type: "ul",
        items: [
          "Connecting a TV, games console or PC to the modem: CAT6, flat, in the length you measured.",
          "A cable you are tucking away for years: CAT7 or CAT8, so there is headroom if your network gets faster later.",
          "A short cable between modem, router and switch: CAT8, 0.5 or 1 metre long.",
          "White skirting boards or door frames: CAT6 in white.",
        ],
      },
      { type: "h", text: "Cable too short after all?" },
      {
        type: "p",
        text: "With a 1 to 1 RJ45 coupler you can click two network cables together. You do not need a power supply or software.",
      },
      { type: "link", text: "View all network cables", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "View couplers",
        href: "/categories/rj45-koppelstukken",
        variant: "secondary",
      },
    ],
  },

  "verschil-cat6-cat7-cat8": {
    title: "CAT6, CAT7 or CAT8: what is the difference?",
    description:
      "CAT6, CAT7 and CAT8 side by side: speed, shape and when to choose which. The same RJ45 plug, but a different maximum speed.",
    blocks: [
      {
        type: "p",
        text: "CAT6, CAT7 and CAT8 are categories of network cable. The higher the number, the higher the maximum speed the cable supports. The plug is the same on all three: RJ45. So you connect them to the same devices and you can mix them.",
      },
      { type: "h", text: "The differences at a glance" },
      {
        type: "ul",
        items: [
          "CAT6: up to 1000 Mbps. Flat, in black or white.",
          "CAT7: up to 10 Gbps. Flat, in black.",
          "CAT8: up to 40 Gbps. Flat or round, in black.",
        ],
      },
      {
        type: "p",
        text: "All three are available in lengths from 0.5 to 30 metres.",
      },
      { type: "h", text: "CAT6 and 10 Gbps" },
      { type: "p", text: CAT6_10G_STANDARD },
      {
        type: "p",
        text: `${CAT6_10G_OUR_CABLES} If you want to be certain of more than 1 Gbps, choose CAT7 or CAT8.`,
      },
      { type: "h", text: "What will you notice?" },
      {
        type: "p",
        text: "A network is as fast as its slowest link. That link is usually your internet subscription, your modem or the device itself, not the cable. If you have a subscription of up to 1 Gbps, a CAT6 cable is not the limiting factor. A CAT8 cable does not change that.",
      },
      {
        type: "p",
        text: "The higher categories become worth considering if your equipment can handle more than 1 Gbps, for example a router, switch or PC with a faster network port. Even then, you only get the high speed if the devices at both ends of the cable support it.",
      },
      { type: "h", text: "When should you choose which?" },
      {
        type: "ul",
        items: [
          "CAT6: internet, streaming, gaming and working from home on a network of up to 1 Gbps. Also the one to choose if you want a white cable.",
          "CAT7: you want headroom above 1 Gbps, or you are tucking the cable away and want to leave it in place for a long time.",
          "CAT8: you want the fastest cable, or you want a round cable.",
        ],
      },
      { type: "h", text: "Can you mix categories?" },
      {
        type: "p",
        text: "Yes. Because the plug is the same, you can run a CAT6 cable to the TV and a CAT8 cable to your PC. Each connection works at the speed that the cable and the devices at both ends can handle.",
      },
      { type: "h", text: "A common misconception" },
      {
        type: "p",
        text: "\"A CAT8 cable will make my Wi-Fi faster.\" That is not correct. A network cable replaces Wi-Fi for the one device you connect with it. That device gets a stable wired connection. For the devices that stay on Wi-Fi, nothing changes.",
      },
      { type: "link", text: "View all network cables", href: "/categories/netwerkkabels" },
      { type: "link", text: "View CAT6 cables", href: "/categories/cat6", variant: "secondary" },
      {
        type: "link",
        text: "View CAT8 cables",
        href: "/categories/cat8",
        variant: "secondary",
      },
    ],
  },

  "netwerkkabel-verlengen": {
    title: "Extending a network cable: how a coupler works",
    description:
      "Network cable too short? With an RJ45 coupler you click two cables together. How it works, and the difference between 1 to 1 and 1 to 2.",
    blocks: [
      {
        type: "p",
        text: "Your Ethernet cable is slightly too short, or the TV has moved to the other side of the room. You then have two options: run a longer cable, or extend the existing cable with a coupler. The second option is quick: click the cables in and you are done.",
      },
      { type: "h", text: "How to extend a network cable" },
      {
        type: "ul",
        items: [
          "Click the existing cable firmly into one side of the coupler.",
          "Click a second network cable into the other side.",
          "Connect the end of the second cable to your device.",
        ],
      },
      {
        type: "p",
        text: "You then have one longer connection. You do not need a power supply or software.",
      },
      { type: "h", text: "What do you need?" },
      {
        type: "ul",
        items: [
          "A 1 to 1 RJ45 coupler.",
          "A second network cable for the length you are missing.",
        ],
      },
      {
        type: "p",
        text: "Our couplers are compact and black and come in packs of 2. That is handy for a second spot in the house or as a spare. They are made for standard RJ45 network cables; all our CAT6, CAT7 and CAT8 cables fit.",
      },
      { type: "h", text: "1 to 1 or 1 to 2?" },
      {
        type: "p",
        text: "To extend a cable you need the 1 to 1 coupler: it connects two cables to each other. The 1 to 2 coupler is intended for cable management. It is not a network switch and does not turn one internet port into two simultaneous internet connections. If you want to connect two devices to one port at the same time, you need a network switch.",
      },
      { type: "h", text: "Extend it or use a longer cable?" },
      {
        type: "ul",
        items: [
          "Extending is handy if the first cable is already tucked away and you are only missing the last stretch.",
          `A new, longer cable is neater if you are redoing the route anyway: one cable, without a joint. Our cables are available in ${LENGTHS}.`,
        ],
      },
      { type: "h", text: "Three tips" },
      {
        type: "ul",
        items: [
          "Put the coupler somewhere you can reach it, for example behind the TV unit or in the modem cupboard.",
          "Choose a second cable that is slightly longer than you need, so there is no strain on the plugs.",
          "For the extension, preferably use the same category as the first cable. The connection works at the speed of the slowest cable.",
        ],
      },
      { type: "link", text: "View the couplers", href: "/categories/rj45-koppelstukken" },
      {
        type: "link",
        text: "All network cables",
        href: "/categories/netwerkkabels",
        variant: "secondary",
      },
    ],
  },

  "platte-of-ronde-netwerkkabel": {
    title: "Flat or round network cable: which should you choose?",
    description:
      "Flat or round: with our cables the speed is the same. When to choose a flat network cable, when a round one, and how to tuck it away neatly.",
    blocks: [
      {
        type: "p",
        text: "A network cable comes in two shapes: flat and round. With our cables this makes no difference to the speed. The choice depends on where the cable will go.",
      },
      { type: "h", text: "What is the difference?" },
      {
        type: "ul",
        items: [
          "Flat: thin and flexible. The cable lies flat against a skirting board or wall and follows corners easily.",
          "Round: the classic version, for a fixed spot near your desk, router, switch or other network equipment.",
        ],
      },
      {
        type: "p",
        text: "The plug is the same on both: RJ45. So flat and round cables fit the same modems, routers, switches, PCs, laptops, smart TVs, games consoles and access points.",
      },
      { type: "h", text: "Is a flat cable as fast as a round one?" },
      {
        type: "p",
        text: "With our cables, yes. The category determines the maximum speed, not the shape. Our flat and round CAT8 cables both support up to 40 Gbps. You only get that speed if your modem, router, switch and the connected device support it too.",
      },
      { type: "h", text: "When should you choose flat?" },
      {
        type: "ul",
        items: [
          "You want to tuck the cable away along a skirting board or wall.",
          "The cable runs behind a desk or piece of furniture, or through cable trunking.",
          "You want a white cable along a white skirting board or door frame: the flat CAT6 cable is available in white and in black.",
          "You want to choose between CAT6, CAT7 and CAT8: all three are available as a flat cable.",
        ],
      },
      { type: "h", text: "When should you choose round?" },
      {
        type: "ul",
        items: [
          "The cable will have a fixed spot near your desk, router or switch.",
          "You are connecting network equipment that is close together, such as a router to a switch or an access point.",
          "You want CAT8: the round cable is available in CAT8, in black.",
        ],
      },
      { type: "h", text: "Which categories and colours are available?" },
      {
        type: "ul",
        items: [
          "CAT6: up to 1000 Mbps. Flat, in black or white.",
          "CAT7: up to 10 Gbps. Flat, in black.",
          "CAT8: up to 40 Gbps. Flat or round, in black.",
        ],
      },
      {
        type: "p",
        text: `All versions are available in ${LENGTHS}.`,
      },
      { type: "h", text: "How to tuck the cable away neatly" },
      {
        type: "ul",
        items: [
          "Measure the route the cable will actually take, so along the skirting board and around the corner, and choose the next length up.",
          "Avoid sharp bends and make sure the cable does not get trapped anywhere.",
          "Do not leave the cable under a door or under heavy furniture for long periods.",
          "Make sure there is no strain on the plugs.",
          "The cables are intended for indoor use.",
        ],
      },
      { type: "link", text: "View the flat network cables", href: "/categories/platte-netwerkkabels" },
      { type: "link", text: "View CAT8 cables", href: "/categories/cat8", variant: "secondary" },
    ],
  },

  "displayport-naar-hdmi-kabel-of-adapter": {
    title: "DisplayPort to HDMI: cable or adapter?",
    description:
      "PC or laptop with DisplayPort, screen with HDMI: do you choose a cable, a compact adapter or an adapter cable? The difference, and what to check.",
    blocks: [
      {
        type: "p",
        text: "Your PC, laptop or graphics card has a DisplayPort output and your monitor, TV or projector has HDMI. You can connect them in three ways: with a cable, with a compact adapter or with an adapter cable. All three are plug & play: you usually do not need to install software.",
      },
      { type: "h", text: "The three options" },
      {
        type: "ul",
        items: [
          "Cable: DisplayPort male to HDMI male. One cable from your PC to your screen.",
          "Compact adapter: DisplayPort male to HDMI female. A small connecting piece that you plug your own HDMI cable into.",
          "Adapter cable: the same connections as the adapter, with a short, flexible piece of cable in between.",
        ],
      },
      { type: "h", text: "When should you choose a cable?" },
      {
        type: "p",
        text: "Choose a cable if you do not have an HDMI cable yet, or if you prefer to use one cable without separate connecting pieces. The DisplayPort end goes into your PC or laptop, the HDMI end into the screen. The cables are available in 1, 1.8, 2 and 3 metres.",
      },
      { type: "h", text: "When should you choose an adapter?" },
      {
        type: "p",
        text: "Choose an adapter if you already have an HDMI cable, for example a cable that already runs to your TV or projector. With an adapter you always need a separate HDMI cable.",
      },
      {
        type: "ul",
        items: [
          "The compact adapter is one small block.",
          "The adapter cable is flexible. That puts less pressure on the port of your PC or laptop.",
        ],
      },
      { type: "h", text: "Check the direction" },
      {
        type: "p",
        text: "A DisplayPort to HDMI cable or adapter works in one direction: from a DisplayPort source to an HDMI screen. If you want the reverse, an HDMI source on a DisplayPort screen, you need an HDMI to DisplayPort cable or an active adapter. The active cable and adapter cable are powered via USB.",
      },
      { type: "h", text: "Resolution and refresh rate" },
      {
        type: "p",
        text: "The maximum resolution and refresh rate are listed with every product. The cables are available for 4K 30Hz, 4K 60Hz, 4K 120Hz and 8K 60Hz. The compact adapter is available for 4K 30Hz and 4K 60Hz, the adapter cable for 4K 30Hz, 4K 60Hz and 8K 60Hz.",
      },
      {
        type: "p",
        text: "You only get that resolution if your source, your screen and the settings support it. With an adapter, your HDMI cable must be able to handle it too.",
      },
      { type: "h", text: "Picture and sound" },
      {
        type: "p",
        text: "Via HDMI, picture and sound travel together to your screen, if both devices support this.",
      },
      { type: "h", text: "Does it fit your PC or laptop?" },
      {
        type: "p",
        text: "These cables and adapters have a standard DisplayPort plug. It does not fit a USB-C or Mini DisplayPort port. If your laptop has Mini DisplayPort, the small version, there are separate cables and adapters for that.",
      },
      { type: "link", text: "View DisplayPort to HDMI", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "View Mini DisplayPort",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "4k-30hz-of-60hz-displayport-naar-hdmi": {
    title: "4K at 30Hz or 60Hz: which DisplayPort to HDMI cable?",
    description:
      "4K 30Hz and 4K 60Hz have the same resolution, but a different number of frames per second. What you notice and which cable or adapter to choose.",
    blocks: [
      {
        type: "p",
        text: "A DisplayPort to HDMI cable may say 4K 30Hz or 4K 60Hz, for example. The resolution is the same: 4K. The difference is the refresh rate, in hertz.",
      },
      { type: "h", text: "What does hertz mean?" },
      {
        type: "p",
        text: "Hertz (Hz) is the number of frames per second that your screen shows. At 30Hz that is 30, at 60Hz it is 60. The more frames per second, the smoother moving images look.",
      },
      { type: "h", text: "What difference do you notice?" },
      {
        type: "p",
        text: "At 60Hz, mouse movements, sport and games look smoother than at 30Hz. With a still image, such as a slide in a presentation, you do not see the difference: the picture is just as sharp.",
      },
      { type: "h", text: "When should you choose 60Hz?" },
      {
        type: "ul",
        items: [
          "You work at the screen all day with a mouse and keyboard.",
          "You watch sport or play games.",
          "Your screen and your PC or laptop support 4K 60Hz and you want to use it.",
        ],
      },
      { type: "h", text: "The whole chain counts" },
      {
        type: "p",
        text: "You only get 4K 60Hz if your source, the cable or adapter, the screen and the settings all support it. If you use an adapter with a separate HDMI cable, that HDMI cable must be able to handle it too.",
      },
      {
        type: "p",
        text: "The weakest link determines the picture. A 4K 30Hz cable limits a 4K 60Hz screen to 30 frames per second. A cable for a higher resolution also works on a screen with a lower resolution.",
      },
      { type: "h", text: "Which versions are available?" },
      {
        type: "ul",
        items: [
          "4K 30Hz cable: 1.8 and 3 metres.",
          "4K 60Hz cable: 1.8 and 3 metres.",
          "4K 120Hz and 8K 60Hz cables: 1, 2 and 3 metres, with a strong, flexible nylon sleeve.",
          "Compact adapter: 4K 30Hz or 4K 60Hz.",
          "Adapter cable: 4K 30Hz, 4K 60Hz or 8K 60Hz.",
        ],
      },
      { type: "h", text: "Not sure?" },
      {
        type: "p",
        text: "Check the specifications of your screen and of your PC or laptop to see which resolution and refresh rate they support. If you are not sure, 4K 60Hz gives you more headroom: that cable also works on a screen that can handle less.",
      },
      { type: "h", text: "And the direction?" },
      {
        type: "p",
        text: "All versions work from a DisplayPort source to an HDMI screen, not the other way round. For an HDMI source on a DisplayPort screen there is an active HDMI to DisplayPort cable or adapter cable with USB power, up to 4K 60Hz.",
      },
      { type: "link", text: "View DisplayPort to HDMI", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "All DisplayPort cables",
        href: "/categories/displayport",
        variant: "secondary",
      },
    ],
  },

  "laptop-aansluiten-op-tv-of-monitor": {
    title: "Connecting a laptop or PC with DisplayPort to a TV or monitor",
    description:
      "Does your laptop or PC have a DisplayPort or Mini DisplayPort output? How to choose the cable or adapter to a TV, monitor or projector with HDMI or VGA.",
    blocks: [
      {
        type: "p",
        text: "A second screen, a presentation on the projector or a film on the TV: you connect your laptop or PC with one cable or adapter. This guide is for laptops and PCs with a DisplayPort or Mini DisplayPort output. If yours only has an HDMI or USB-C output, you need a different cable.",
      },
      { type: "h", text: "Step 1: which output does your laptop or PC have?" },
      {
        type: "ul",
        items: [
          "DisplayPort: found on many PCs and graphics cards, on docking stations and on some laptops.",
          "Mini DisplayPort: the small version of DisplayPort. A standard DisplayPort plug does not fit into it.",
        ],
      },
      {
        type: "p",
        text: "Please note: Mini DisplayPort is not the same as USB-C. Look closely at the port before you order. The cables and adapters in this guide do not fit a USB-C port.",
      },
      { type: "h", text: "Step 2: which input does your screen have?" },
      {
        type: "ul",
        items: [
          "HDMI: the connection on TVs and on many monitors and projectors.",
          "VGA: found on older monitors and projectors.",
        ],
      },
      { type: "h", text: "Step 3: choose the cable or adapter" },
      {
        type: "ul",
        items: [
          "DisplayPort to HDMI, without separate parts: a cable with DisplayPort at one end and HDMI at the other. For 4K 60Hz, choose 1.8 or 3 metres; for 4K 30Hz there is a 3-metre cable.",
          "DisplayPort to HDMI with your own HDMI cable: a compact adapter for 4K 60Hz, or an adapter cable for 4K 30Hz.",
          "DisplayPort to VGA: an adapter cable for Full HD at 60Hz. You also need a separate VGA cable.",
          "Mini DisplayPort to HDMI: an adapter cable for 4K 30Hz. You use it with your own HDMI cable.",
        ],
      },
      { type: "h", text: "Cable or adapter: which is more convenient?" },
      {
        type: "p",
        text: "With a cable you are done in one go: DisplayPort into your laptop or PC, HDMI into the screen. An adapter is handy if you already have an HDMI cable, or if there is a fixed HDMI cable coming from the projector or the desk. The adapter cable has a short, flexible piece of cable. That puts less pressure on the port of your laptop than a rigid block does.",
      },
      { type: "h", text: "4K 30Hz or 4K 60Hz?" },
      {
        type: "p",
        text: "At 60Hz your screen gets twice as many frames per second as at 30Hz. Mouse movements, sport and games then look smoother. You only get 4K 60Hz if your laptop or PC, your screen and the settings support it too. If you use an adapter, the same goes for your HDMI cable.",
      },
      { type: "h", text: "How to connect it" },
      {
        type: "ul",
        items: [
          "Plug the cable or adapter into the output of your laptop or PC.",
          "Connect the other end to your screen. With an adapter, you do this with your own HDMI or VGA cable.",
          "On the screen, select the input you plugged the cable into.",
        ],
      },
      {
        type: "p",
        text: "The cables and adapters are plug & play: you usually do not need to install software or drivers.",
      },
      { type: "h", text: "Do you get sound too?" },
      {
        type: "p",
        text: "Via HDMI the sound can travel to the screen as well, if both devices support this. VGA only carries the picture. The sound then comes from your laptop, your PC or separate speakers.",
      },
      { type: "h", text: "Check the direction" },
      {
        type: "p",
        text: "All these cables and adapters work in one direction: from your laptop or PC to the screen. You cannot use them to connect a games console or laptop with an HDMI output to a monitor that only has DisplayPort.",
      },
      { type: "link", text: "View the DisplayPort cables", href: "/categories/displayport" },
      {
        type: "link",
        text: "View Mini DisplayPort",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "mini-displayport-naar-hdmi-waar-op-letten": {
    title: "Mini DisplayPort to HDMI: what should you check?",
    description:
      "Mini DisplayPort to HDMI: check your port first, choose between a cable and an adapter cable, and check whether it is 4K 30Hz or 4K 60Hz.",
    blocks: [
      {
        type: "p",
        text: "With a Mini DisplayPort to HDMI cable or adapter cable you connect a laptop, PC or Mac with Mini DisplayPort to a monitor, TV or projector with HDMI. Five things to check before you order.",
      },
      { type: "h", text: "1. Do you really have Mini DisplayPort?" },
      {
        type: "p",
        text: "Mini DisplayPort is the small version of DisplayPort. The plug does not fit a standard DisplayPort port, and a standard DisplayPort plug does not fit a Mini DisplayPort port. It is not USB-C either. So check which output your laptop or PC has.",
      },
      { type: "h", text: "2. Cable or adapter cable?" },
      {
        type: "ul",
        items: [
          "Cable: you go straight from your laptop to the screen. The cables are available in 1.8 and 3 metres.",
          "Adapter cable: with an HDMI port (Mini DisplayPort male to HDMI female). You plug a separate HDMI cable into it. Handy if you already have an HDMI cable.",
        ],
      },
      { type: "h", text: "3. 4K 30Hz or 4K 60Hz?" },
      {
        type: "p",
        text: "The resolution is 4K for both. The difference is the number of frames per second: 30 or 60. At 60Hz, mouse movements, sport and games look smoother. The adapter cable for 4K 60Hz has a strong, flexible nylon sleeve.",
      },
      {
        type: "p",
        text: "You only get 4K 30Hz or 4K 60Hz if your device, your screen and your HDMI cable support it.",
      },
      { type: "h", text: "4. It works in one direction" },
      {
        type: "p",
        text: "The signal goes from Mini DisplayPort to HDMI, not the other way round. So you cannot use it to connect an HDMI source to a screen with Mini DisplayPort.",
      },
      { type: "h", text: "5. Picture and sound" },
      {
        type: "p",
        text: "The cables and adapters are suitable for picture and sound, if your device supports audio via Mini DisplayPort.",
      },
      { type: "h", text: "How to connect it" },
      {
        type: "ul",
        items: [
          "Insert the Mini DisplayPort plug into your laptop or PC.",
          "Connect the HDMI end to your screen. With the adapter cable, you do this with a separate HDMI cable.",
          "On the screen, select the correct HDMI input.",
        ],
      },
      {
        type: "p",
        text: "You do not need a driver or software.",
      },
      { type: "h", text: "Screen with DisplayPort?" },
      {
        type: "p",
        text: "If your monitor has a DisplayPort input, there is a Mini DisplayPort to DisplayPort cable, available in 1, 2 or 3 metres.",
      },
      { type: "link", text: "View Mini DisplayPort", href: "/categories/mini-displayport" },
      {
        type: "link",
        text: "All DisplayPort cables",
        href: "/categories/displayport",
        variant: "secondary",
      },
    ],
  },

  "displayport-naar-vga-oude-monitor-of-beamer": {
    title: "Connecting an old monitor or projector: DisplayPort to VGA",
    description:
      "Connect an older monitor or projector with VGA to a PC or laptop with DisplayPort. What you need, how to connect it and what VGA does not do.",
    blocks: [
      {
        type: "p",
        text: "You have an older monitor or a projector with only a VGA port, and a PC, laptop or graphics card with DisplayPort. With a DisplayPort to VGA adapter cable you can keep using that screen, without buying a new one.",
      },
      { type: "h", text: "What do you need?" },
      {
        type: "ul",
        items: [
          "A DisplayPort to VGA adapter cable: DisplayPort male to VGA female, approx. 0.15 metres long.",
          "A separate VGA cable between the adapter and the screen. This is not included.",
        ],
      },
      {
        type: "p",
        text: "The adapter cable is compact and black, and is also available with a strong, flexible nylon sleeve. At one end is the DisplayPort plug for your PC or laptop, at the other end the VGA port that you plug your screen's VGA cable into. So you cover the distance to the screen with your own VGA cable.",
      },
      { type: "h", text: "How to connect it" },
      {
        type: "ul",
        items: [
          "Insert the DisplayPort plug into your PC, laptop or graphics card.",
          "Connect the VGA cable of your monitor or projector to the adapter.",
          "On the screen, select the VGA input.",
        ],
      },
      {
        type: "p",
        text: "The adapter is plug & play: you do not need software or a driver.",
      },
      { type: "h", text: "What picture quality do you get?" },
      {
        type: "p",
        text: "The adapter supports Full HD 1080p at 60Hz. You get that if your device, your screen and your VGA cable support it too.",
      },
      { type: "h", text: "And the sound?" },
      {
        type: "p",
        text: "VGA only carries the picture, not the sound. The sound comes from your computer, your laptop or separate speakers. Keep this in mind for a presentation with video.",
      },
      { type: "h", text: "Check the direction" },
      {
        type: "p",
        text: "The adapter only works from DisplayPort to VGA. You cannot use it to connect a VGA source to a DisplayPort screen. It is not an HDMI, USB-C or Mini DisplayPort adapter either.",
      },
      { type: "h", text: "When is this useful?" },
      {
        type: "ul",
        items: [
          "An old VGA monitor as an extra screen in your workspace.",
          "A presentation on a VGA projector.",
          "Reusing a screen you still have with a modern PC or graphics card.",
        ],
      },
      { type: "h", text: "Does your screen also have HDMI?" },
      {
        type: "p",
        text: "Then DisplayPort to HDMI is the better choice: via HDMI, picture and sound travel together to the screen, if both devices support this. The DisplayPort to HDMI cables and adapters start at 4K 30Hz.",
      },
      { type: "link", text: "View the DisplayPort cables", href: "/categories/displayport" },
      {
        type: "link",
        text: "View DisplayPort to HDMI",
        href: "/categories/displayport-naar-hdmi",
        variant: "secondary",
      },
    ],
  },

  "wifi-of-kabel": {
    title: "Wi-Fi or cable for gaming, streaming and working from home?",
    description:
      "Wi-Fi is easy, a network cable gives you a stable wired connection. Read which devices are worth connecting with a cable and which cable to choose.",
    blocks: [
      {
        type: "p",
        text: "Wi-Fi is easy: no cables and you can sit anywhere. A network cable gives one device a stable wired connection. Which devices are worth connecting with a cable?",
      },
      { type: "h", text: "What is the difference?" },
      {
        type: "ul",
        items: [
          "Wi-Fi: wireless. Handy for devices you carry around, such as your phone, tablet and laptop.",
          "Cable: a direct connection between your modem or router and one device. That device then no longer depends on Wi-Fi.",
        ],
      },
      { type: "h", text: "Gaming" },
      {
        type: "p",
        text: "A games console or gaming PC usually has a fixed spot. If it has a network port, you connect it directly to the modem or router with a cable.",
      },
      { type: "h", text: "Streaming" },
      {
        type: "p",
        text: "A smart TV or media player also stays in one place, often near the modem. With a network cable you connect it directly. You can tuck a flat cable away along the skirting board or behind the TV unit.",
      },
      { type: "h", text: "Working from home" },
      {
        type: "p",
        text: "If you work from home at a fixed desk, you can connect your PC or laptop with a network cable. The device does need to have an RJ45 network port.",
      },
      { type: "h", text: "When is Wi-Fi fine?" },
      {
        type: "ul",
        items: [
          "For phones and tablets: they usually do not have a network port.",
          "For devices you move around the house.",
          "In places where you cannot or do not want to run a cable.",
        ],
      },
      {
        type: "p",
        text: "You do not have to choose. You can use them side by side: a cable for the devices that stay in one place and Wi-Fi for the rest.",
      },
      { type: "h", text: "Which cable should you choose?" },
      {
        type: "ul",
        items: [
          "CAT6: up to 1000 Mbps. For internet, streaming, gaming and working from home.",
          "CAT7: up to 10 Gbps. For anyone who wants more headroom than 1 Gbps.",
          "CAT8: up to 40 Gbps. The fastest cable in our range.",
        ],
      },
      {
        type: "p",
        text: `Measure the route the cable will take and choose the next length up. The cables are available in ${LENGTHS}.`,
      },
      { type: "h", text: "Does a cable make your internet faster?" },
      {
        type: "p",
        text: "A cable does not make your internet subscription faster. The speed you get depends on your subscription, your modem or router and the device you connect. The cable gives you a wired connection and, with the right category, is not the weakest link.",
      },
      { type: "link", text: "View all network cables", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "View flat network cables",
        href: "/categories/platte-netwerkkabels",
        variant: "secondary",
      },
    ],
  },

  "displayport-naar-hdmi-geen-beeld": {
    title: "DisplayPort to HDMI: no picture?",
    description:
      "Black screen or 'no signal' with a DisplayPort to HDMI cable or adapter? Work through these seven checks, from the quickest to the settings.",
    blocks: [
      {
        type: "p",
        text: "You have connected your PC or laptop with DisplayPort to an HDMI screen, but it stays black or says 'no signal'. The cause is often something small. Work through the points below in this order and check after each step whether you have a picture.",
      },
      { type: "h", text: "1. Is the screen set to the right input?" },
      {
        type: "p",
        text: "A TV or monitor often has several HDMI inputs. Use the remote control or the menu button to choose exactly the input the cable is plugged into, for example HDMI 2.",
      },
      { type: "h", text: "2. Is the direction right?" },
      {
        type: "p",
        text: "Our DisplayPort to HDMI cables and adapters work in one direction: from a DisplayPort source to an HDMI screen. If you connect an HDMI source to a DisplayPort screen, you will not get a picture. For that you need an HDMI to DisplayPort cable or an active adapter.",
      },
      { type: "h", text: "3. Are you using the right output on your PC?" },
      {
        type: "p",
        text: "A PC with a separate graphics card sometimes also has video outputs on the motherboard. Those are then often switched off. Connect the cable to the graphics card itself: those are usually the outputs lower down on the back, at right angles to the others.",
      },
      { type: "h", text: "4. Are both plugs firmly in place?" },
      {
        type: "ul",
        items: [
          "Unplug both ends and push them back in firmly.",
          "Are you using an adapter? Then check your own HDMI cable too. Try another HDMI cable if you have one.",
          "Try another HDMI input on the screen.",
        ],
      },
      { type: "h", text: "5. Is your computer sending a picture to this screen?" },
      {
        type: "p",
        text: "In Windows, press the Windows key and P. Choose 'Duplicate' to see the same picture on both screens, or 'Extend' for an extra screen. If it says 'PC screen only', the second screen stays black.",
      },
      { type: "h", text: "6. Is the resolution or refresh rate too high?" },
      {
        type: "p",
        text: "If the picture drops out or flickers, lower the resolution or refresh rate in the display settings, for example from 60Hz to 30Hz. Your PC, the screen and the cable must all support the setting. A cable for 4K 30Hz cannot do 4K 60Hz. The maximum resolution and refresh rate are listed with every product.",
      },
      { type: "h", text: "7. Find out which part it is" },
      {
        type: "ul",
        items: [
          "Restart your computer with the cable connected.",
          "Connect another screen to the same cable.",
          "Connect another computer to the same cable.",
          "Update your graphics card software from the manufacturer's website.",
        ],
      },
      {
        type: "p",
        text: "If the cable works with another computer, the problem is in the first computer or its settings. If it does not work anywhere, the cable or adapter is probably the problem. Did you buy it from us? Then get in touch.",
      },
      { type: "h", text: "Does the plug not fit?" },
      {
        type: "p",
        text: "Your laptop may not have a standard DisplayPort. Mini DisplayPort is smaller and USB-C is a different connection. We have separate cables and adapters for Mini DisplayPort.",
      },
      { type: "link", text: "View DisplayPort to HDMI", href: "/categories/displayport-naar-hdmi" },
      {
        type: "link",
        text: "View Mini DisplayPort",
        href: "/categories/mini-displayport",
        variant: "secondary",
      },
    ],
  },

  "maximale-lengte-netwerkkabel": {
    title: "How long can a network cable be?",
    description:
      "According to the standard, a network connection can be 100 metres long. At high speeds it is less. Per category, with tips for longer distances.",
    blocks: [
      {
        type: "p",
        text: "According to the standard, a network connection over copper cable can be up to 100 metres long. That covers the whole route between two devices, so from router to PC, including any couplers in between. In an ordinary home you will almost never reach that.",
      },
      { type: "h", text: "The faster, the shorter" },
      {
        type: "p",
        text: "At 1 Gbps you can use the full 100 metres. If you want higher speeds, the distance depends on the category. This is what the standard says:",
      },
      {
        type: "ul",
        items: [
          "CAT6: 1 Gbps up to 100 metres. 10 Gbps up to about 55 metres, and less if many cables are packed closely together.",
          "CAT7: 10 Gbps up to 100 metres.",
          "CAT8: 40 Gbps up to 30 metres. Beyond that, the connection runs at a lower speed.",
        ],
      },
      { type: "p", text: CAT6_10G_OUR_CABLES },
      { type: "h", text: "Does a longer cable slow down your internet?" },
      {
        type: "p",
        text: "Not noticeably, as long as you stay under the maximum length. A 20-metre cable gives the same speed as a 2-metre cable. If you go over the limit, the connection can drop to a lower speed or fail.",
      },
      { type: "h", text: "Which length do you need?" },
      {
        type: "ul",
        items: [
          "Measure the route the cable will actually take: along the skirting board, around the corner and up to the device.",
          "Then choose the next length up, so there is no strain on the plugs.",
          "Do not get much more than you need. A big coil of spare cable mostly gets in the way.",
        ],
      },
      {
        type: "p",
        text: `Our network cables are available in ${LENGTHS}. So they all stay well within the 100 metres.`,
      },
      { type: "h", text: "Joining two cables" },
      {
        type: "p",
        text: "With an RJ45 coupler you turn two cables into one longer cable. Add the lengths together: combined, they must not be longer than the maximum length above. The connection runs at the speed of the slowest cable.",
      },
      { type: "h", text: "Further than 100 metres?" },
      {
        type: "p",
        text: "Then put a network switch halfway. It passes the signal on again, so you get up to another 100 metres. A coupler does not do that: it only connects the cables. For long distances outdoors or between buildings, fibre is usually the better choice. Our network cables are intended for indoor use.",
      },
      { type: "link", text: "View all network cables", href: "/categories/netwerkkabels" },
      {
        type: "link",
        text: "View the couplers",
        href: "/categories/rj45-koppelstukken",
        variant: "secondary",
      },
    ],
  },

  "netwerkkabel-splitsen": {
    title: "Splitting a network cable: can a coupler do it?",
    description:
      "Two devices on one network cable? A 1 to 2 coupler does not give you two connections. Read what it does do and when you need a switch.",
    blocks: [
      {
        type: "p",
        text: "There is one network cable in the room, but you want to connect a TV and a games console. A splitter seems logical. But a network cable does not work like an extension lead: you cannot simply divide one connection in two.",
      },
      { type: "h", text: "The short answer" },
      {
        type: "p",
        text: "A 1 to 2 coupler does not let two devices use the internet at the same time through one port. If that is what you want, you need a network switch.",
      },
      { type: "h", text: "Why does splitting not work?" },
      {
        type: "p",
        text: "A network port talks to one device at the other end of the cable. A coupler only connects the wires and does not manage traffic. If you connect two devices at once, they get in each other's way and the connection is not reliable.",
      },
      { type: "h", text: "So what does a 1 to 2 coupler do?" },
      {
        type: "p",
        text: "It is meant to keep cables neatly in place. For example, you have a laptop and a games console in the same spot, and you never use them on the cable at the same time. You then do not have to keep crawling behind the furniture. The coupler needs no power or software.",
      },
      { type: "h", text: "Which solution suits you?" },
      {
        type: "ul",
        items: [
          "Your router is close by and still has a free port: run a second network cable. That is the simplest solution.",
          "You want two or more devices online at the same time on one cable: use a network switch.",
          "Your cable is too short: use a 1 to 1 coupler and a second cable.",
          "You want to leave cables in place and use one device at a time: a 1 to 2 coupler is suitable.",
        ],
      },
      { type: "h", text: "How to connect a switch" },
      {
        type: "ul",
        items: [
          "Plug the cable that comes from your router into a port on the switch.",
          "Connect each device to another port with its own network cable.",
          "Power the switch. A simple switch for home use usually works without any settings.",
        ],
      },
      {
        type: "p",
        text: "The devices share the speed of that one cable to your router. For browsing, streaming and gaming at home that is usually not a problem. We do not sell switches; we do sell the network cables to connect one.",
      },
      { type: "h", text: "What to check before you buy" },
      {
        type: "p",
        text: "Couplers are often called splitters. That word does not tell you whether you get two connections. So always read the description. We state it clearly: the 1 to 2 coupler is not a network switch. It comes in a set of 2, in black.",
      },
      { type: "link", text: "View the couplers", href: "/categories/rj45-koppelstukken" },
      { type: "link", text: "View all network cables", href: "/categories/netwerkkabels", variant: "secondary" },
    ],
  },

  "cat6-snelheid": {
    title: "How fast is a CAT6 cable?",
    description:
      "Our CAT6 cables go up to 1000 Mbps. What does that mean in practice, why do you sometimes get less and when should you choose a faster cable?",
    blocks: [
      {
        type: "p",
        text: "Our CAT6 cables support speeds of up to 1000 Mbps. That is the same as 1 Gbps. For internet, streaming, gaming and working from home, that is more than enough in most homes.",
      },
      { type: "h", text: "What is 1000 Mbps in practice?" },
      {
        type: "p",
        text: "Mbps stands for megabits per second. Files are measured in megabytes, and one byte is eight bits. So on paper, 1000 Mbps is 125 megabytes per second. In practice it is slightly lower, because part of the connection is needed to manage the traffic.",
      },
      { type: "h", text: "Can CAT6 go faster?" },
      { type: "p", text: CAT6_10G_STANDARD },
      { type: "p", text: CAT6_10G_OUR_CABLES },
      { type: "h", text: "Why do you sometimes get less?" },
      {
        type: "ul",
        items: [
          "Your internet subscription is below 1000 Mbps. The cable does not make your subscription faster.",
          "A port on your modem, router, switch or device is slower. Some TVs, for example, have a port of up to 100 Mbps.",
          "The server you are downloading from is the bottleneck.",
          "There is an older or damaged cable somewhere along the way.",
        ],
      },
      { type: "h", text: "Is your connection stuck at 100 Mbps?" },
      {
        type: "p",
        text: "Then one of the links is not running at full speed. A network cable contains eight wires. For 1 Gbps all of them are needed, for 100 Mbps only half. If a single wire makes poor contact, the connection often drops back. Click both plugs in again, then try another cable and another port.",
      },
      { type: "h", text: "How to check the speed" },
      {
        type: "p",
        text: "In Windows, open Settings, choose Network & internet and then Ethernet. There you see the speed of the connection between your PC and your router. That is not the same as an internet speed test, which also measures your subscription and the rest of the route.",
      },
      { type: "h", text: "When should you choose a faster cable?" },
      {
        type: "p",
        text: "If your router, switch and PC have ports faster than 1 Gbps, our CAT6 cable becomes the limit. Then choose CAT8: those cables go up to 40 Gbps, if all your equipment supports it. Without that equipment you will not notice any difference.",
      },
      { type: "link", text: "View CAT6 cables", href: "/categories/cat6" },
      { type: "link", text: "View CAT8 cables", href: "/categories/cat8", variant: "secondary" },
    ],
  },

  "netwerkkabel-wegwerken": {
    title: "Hiding a network cable neatly: how to do it",
    description:
      "A network cable through the room without the mess. How to choose the route, the length and the colour, and how to avoid damaging the cable.",
    blocks: [
      {
        type: "p",
        text: "A wired connection is great, a cable across the room is not. With a good route and a flat cable you hardly see it. This order works best: first the route, then the length and only then the cable.",
      },
      { type: "h", text: "Step 1: choose the route" },
      {
        type: "ul",
        items: [
          "Follow the edges of the room: along the skirting board, behind cupboards and behind the TV unit.",
          "Take a detour rather than crossing a walkway.",
          "Keep the plugs within reach, so you can change devices later.",
        ],
      },
      { type: "h", text: "Step 2: measure and choose the length" },
      {
        type: "p",
        text: `Measure the whole route, including the corners and the stretch up to your device. Then choose the next length up. Our flat cables come in ${LENGTHS}. A cable that is pulled tight strains the plugs.`,
      },
      { type: "h", text: "Step 3: choose the cable" },
      {
        type: "p",
        text: "A flat cable is thin and flexible and sits close to the skirting board. For a white skirting board there is CAT6 in white, up to 1000 Mbps. In black there are CAT6, CAT7 and CAT8. Black stands out less behind dark furniture or a TV.",
      },
      { type: "h", text: "Step 4: fix the cable in place" },
      {
        type: "ul",
        items: [
          "In cable trunking: the neatest option, and it protects the cable straight away.",
          "With cable clips that suit a flat cable. Do not press them so tight that the cable deforms.",
          "Never put a nail or staple through the cable itself.",
          "Test the connection before you fix everything in place.",
        ],
      },
      { type: "h", text: "What should you avoid?" },
      {
        type: "ul",
        items: [
          "Sharp kinks. Take corners with a wide bend.",
          "Trapping the cable in a door or under heavy furniture.",
          "Running the cable outdoors. Our network cables are intended for indoor use.",
        ],
      },
      { type: "h", text: "Cable too long or too short?" },
      {
        type: "p",
        text: "If you have cable left over, leave it in a loose loop behind a cupboard rather than in a tight bundle. If the cable is slightly too short, add a second cable with a 1 to 1 RJ45 coupler. Put the coupler somewhere you can reach it.",
      },
      { type: "link", text: "View the flat network cables", href: "/categories/platte-netwerkkabels" },
      { type: "link", text: "View the couplers", href: "/categories/rj45-koppelstukken", variant: "secondary" },
    ],
  },

  "displayport-naar-hdmi-geen-geluid": {
    title: "DisplayPort to HDMI: no sound?",
    description:
      "Picture but no sound via DisplayPort to HDMI? Usually the sound is going to the wrong output. Work through these six points.",
    blocks: [
      {
        type: "p",
        text: "Your display works, but you hear nothing. The good news: if there is a picture, the cable is connected properly. Our DisplayPort to HDMI cables and adapters also carry sound, if both devices support it. Usually it is a setting.",
      },
      { type: "h", text: "1. Choose the display as the sound output" },
      {
        type: "p",
        text: "This is often the cause. Your computer is still sending the sound to its own speakers. In Windows, click the speaker icon at the bottom right and open the list of outputs. Choose the name of your TV or monitor. On a Mac you will find this in the system settings under sound.",
      },
      { type: "h", text: "2. Does your display have speakers?" },
      {
        type: "p",
        text: "A TV almost always has speakers, a monitor often does not. Check the manual. If your monitor only has a headphone socket, connect speakers or headphones to it.",
      },
      { type: "h", text: "3. Is the volume right?" },
      {
        type: "ul",
        items: [
          "Turn up the volume on the TV or monitor itself.",
          "Check that the sound is not muted, on the display and on the computer.",
          "Look in the program as well. A video player or meeting app can have its own sound output.",
        ],
      },
      { type: "h", text: "4. Is the display missing from the list?" },
      {
        type: "p",
        text: "Unplug the cable, wait a moment and plug it back in with the display switched on. Then restart the computer. If the display is still not among the sound outputs, update your graphics card software from the manufacturer's website.",
      },
      { type: "h", text: "5. Does your computer send sound via DisplayPort?" },
      {
        type: "p",
        text: "Most computers do, but not all. The manual of your computer or graphics card will tell you. If it is not possible, use your computer's sound output for separate speakers.",
      },
      { type: "h", text: "6. Rule out the cable" },
      {
        type: "p",
        text: "Test the display with another device, or test the cable on another display with speakers. That tells you which part is the cause. If you use an adapter, try another HDMI cable too. If you bought the cable or adapter from us and it carries no sound anywhere, please contact us.",
      },
      { type: "h", text: "Are you using DisplayPort to VGA?" },
      {
        type: "p",
        text: "Then it is normal that you hear nothing. VGA only carries the picture. The sound goes through your computer or separate speakers.",
      },
      { type: "link", text: "View DisplayPort to HDMI", href: "/categories/displayport-naar-hdmi" },
      { type: "link", text: "View all DisplayPort cables", href: "/categories/displayport", variant: "secondary" },
    ],
  },
  "netwerkbekabeling-in-huis": {
    title: "Network cabling at home: what do you need?",
    description:
      "How to plan network cables at home: which devices to connect, where to run the cable, which category and length to choose, and when you need a switch.",
    blocks: [
      {
        type: "p",
        text: "With a few network cables you give the devices that stay in one place their own stable connection. You do not have to open up walls. With a good plan and cables that already have plugs, you can get a long way in most homes.",
      },
      { type: "h", text: "1. List your devices" },
      {
        type: "p",
        text: "Walk through your home and note which devices stay in one place and have a network port (RJ45). For example:",
      },
      {
        type: "ul",
        items: [
          "Smart TV, media player and games console.",
          "Desktop PC, docking station and network printer.",
          "An extra Wi-Fi access point on another floor.",
        ],
      },
      {
        type: "p",
        text: "Leave phones and tablets on Wi-Fi: they usually have no network port.",
      },
      { type: "h", text: "2. Count the ports on your router" },
      {
        type: "p",
        text: "Every device needs its own port. If you have more devices than free ports, add a network switch. That is also handy in the living room: one cable from the router to the switch, and short cables from there to the TV and the console. We do not sell switches.",
      },
      { type: "h", text: "3. Choose the route" },
      {
        type: "ul",
        items: [
          "Along the skirting board or behind furniture: a flat cable is least noticeable there.",
          "To another floor: this is often possible through the meter cupboard, an existing conduit or cable trunking along the stairs.",
          "Avoid sharp bends and places where people walk on the cable.",
        ],
      },
      {
        type: "p",
        text: "Our network cables have a fixed RJ45 plug at both ends and are meant for indoor use. So also check that the plug fits through the opening the cable has to go through.",
      },
      { type: "h", text: "4. Measure the length" },
      {
        type: "p",
        text: `Measure the route the cable really takes, including going up and around corners. Then choose the next length up. Our cables come in ${LENGTHS}.`,
      },
      { type: "h", text: "5. Choose the category" },
      {
        type: "ul",
        items: [
          "CAT6: up to 1000 Mbps. Enough for internet, streaming, gaming and working from home in most homes.",
          "CAT8: up to 40 Gbps. Only useful if your router, switch and devices are also faster than 1 Gbps, or if you want room for later.",
        ],
      },
      {
        type: "p",
        text: "The connection always runs at the speed of the slowest part. So a fast cable behind a slow switch gains you nothing.",
      },
      { type: "h", text: "6. Test before you fix everything in place" },
      {
        type: "p",
        text: "Lay the cable loosely first, connect both ends and check that the device is online. Only then tuck it away. A label at both ends helps you find the right cable later.",
      },
      { type: "link", text: "View all network cables", href: "/categories/netwerkkabels" },
      { type: "link", text: "View the couplers", href: "/categories/rj45-koppelstukken", variant: "secondary" },
    ],
  },
  "internetkabel-werkt-niet": {
    title: "Internet cable not working? Check these 7 points",
    description:
      "No internet over the cable, or a slow connection? These seven points show you whether it is the cable, the port, your router or the settings.",
    blocks: [
      {
        type: "p",
        text: "You have connected an internet cable, but your PC, TV or console cannot find a connection. Go through the points below in this order. You will find most causes within a few minutes.",
      },
      { type: "h", text: "1. Are both plugs firmly in place?" },
      {
        type: "p",
        text: "An RJ45 plug should click into place. Unplug both ends and plug them in again. If the plug slides straight out, its clip has probably broken off.",
      },
      { type: "h", text: "2. Is there a light on at the port?" },
      {
        type: "p",
        text: "Many routers, switches and computers have a light next to the network port. If it is on or flashing, the two devices can see each other. If it stays off, the problem is in the cable, the port or the device at the other end.",
      },
      { type: "h", text: "3. Is the cable in the right port?" },
      {
        type: "p",
        text: "Connect your device to a normal network port on your router, often marked LAN. The port marked WAN or internet is for the link to your modem or provider.",
      },
      { type: "h", text: "4. Try another port and another cable" },
      {
        type: "p",
        text: "This quickly shows you which part it is. If it works with another cable, the first cable is the problem. If no cable works in that port, it is the port or the device.",
      },
      { type: "h", text: "5. Is the device set to wired?" },
      {
        type: "ul",
        items: [
          "TV or console: choose wired or LAN instead of Wi-Fi in the network settings.",
          "Windows: open Settings, choose Network & internet and then Ethernet. There you can see whether you are connected.",
          "Laptop without a network port: you need an adapter, for example USB to Ethernet.",
        ],
      },
      { type: "h", text: "6. Restart your router and your device" },
      {
        type: "p",
        text: "Unplug the router for half a minute and then wait until all the lights are back to normal. If Wi-Fi has no internet either, your cable is not the cause. Check whether your provider reports a fault.",
      },
      { type: "h", text: "7. Are you using a coupler or splitter?" },
      {
        type: "p",
        text: "For the test, connect the device directly, without anything in between. A 1 to 2 coupler does not give you two connections: if you use two devices on it at the same time, they get in each other's way.",
      },
      { type: "h", text: "Connected, but slow?" },
      {
        type: "p",
        text: "If the connection is stuck at 100 Mbps, one of the eight wires in the cable often has poor contact. Check the plugs and try another cable. Also check that the ports at both ends are faster than 100 Mbps.",
      },
      {
        type: "p",
        text: "Is a cable you bought from us the problem? Please contact us.",
      },
      { type: "link", text: "View all network cables", href: "/categories/netwerkkabels" },
      { type: "link", text: "View CAT6 cables", href: "/categories/cat6", variant: "secondary" },
    ],
  },
  "displayport-of-hdmi": {
    title: "DisplayPort or HDMI: which connection should you use?",
    description:
      "DisplayPort and HDMI both carry picture and sound. Read what the difference is, which to choose for a monitor or TV, and what to do if they do not match.",
    blocks: [
      {
        type: "p",
        text: "Your PC or monitor often has two connections that look alike: DisplayPort and HDMI. They basically do the same thing: carry digital picture and sound. Which one you use mainly depends on your screen.",
      },
      { type: "h", text: "How do you recognise them?" },
      {
        type: "ul",
        items: [
          "HDMI: flat, with both sides sloping in towards the bottom.",
          "DisplayPort: almost rectangular, with one slanted corner.",
          "Mini DisplayPort: a smaller, almost square version of DisplayPort.",
        ],
      },
      {
        type: "p",
        text: "The plugs do not fit in each other's port. A USB-C port is something else again, even if it can carry a picture.",
      },
      { type: "h", text: "When do you choose HDMI?" },
      {
        type: "p",
        text: "For a TV, HDMI is the logical choice: almost every TV has it. Games consoles, media players and many projectors also use HDMI. Through your TV you can also use features such as sending sound back to a soundbar, if both devices support it.",
      },
      { type: "h", text: "When do you choose DisplayPort?" },
      {
        type: "p",
        text: "For a PC with a monitor, DisplayPort is often a good choice. Many graphics cards have more DisplayPort than HDMI outputs. With some monitors you can use DisplayPort to daisy-chain a second monitor, if the monitor and the graphics card support it.",
      },
      { type: "h", text: "Is one better than the other?" },
      {
        type: "p",
        text: "Not in general. It comes down to the version of the ports, your screen and the cable. Check which resolution and how many hertz your screen accepts on each input: the manual tells you. If both inputs can do the same, you will not see a difference.",
      },
      { type: "h", text: "Your PC has DisplayPort and your screen has HDMI" },
      {
        type: "p",
        text: "Then use a DisplayPort to HDMI cable, or an adapter with your own HDMI cable. Watch two things:",
      },
      {
        type: "ul",
        items: [
          "The direction: these cables and adapters only work from a DisplayPort source to an HDMI screen.",
          "The picture: each product states its maximum, for example 4K 30Hz or 4K 60Hz. Your PC and your screen must support it too.",
        ],
      },
      { type: "h", text: "Your screen only has VGA" },
      {
        type: "p",
        text: "For an older monitor or projector there is a DisplayPort to VGA adapter cable, for Full HD at 60Hz. VGA only carries picture, no sound.",
      },
      { type: "link", text: "View DisplayPort to HDMI", href: "/categories/displayport-naar-hdmi" },
      { type: "link", text: "View everything with DisplayPort", href: "/categories/displayport", variant: "secondary" },
    ],
  },
}
