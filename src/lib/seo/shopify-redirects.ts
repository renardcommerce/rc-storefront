/**
 * 301-redirects voor oude Shopify-URL's (rcchoice.nl draaide tot 2026 op Shopify).
 *
 * Google crawlt nog paden als /products/<oude-handle>, /collections/<x>, /pages/<x> en /policies/<x>.
 * Zonder deze regels gaan die via de landredirect (307) naar /nl/... en eindigen ze in een 404.
 *
 * Regels:
 * - Bestemming is altijd een definitief pad in de NL-shop (geen keten): /nl/products/…, /nl/categories/…,
 *   /nl/content/…, /nl/store, /nl/account of /nl/cart.
 * - De query (bv. ?pr_prod_strat=…, ?variant=…) wordt weggegooid door de middleware.
 * - Oud product dat nog bestaat → dat product (match op type, specificatie en EAN, zie OLD_PRODUCTS).
 *   Bestaat het niet meer → de best passende categorie, nooit de homepage.
 * - Handle van een product dat nu in de shop staat (/products/<huidige handle>) → dat product. Google haalt
 *   zulke paden zonder landcode uit de paginadata. De middleware vraagt Medusa of de handle bestaat
 *   (zie unmappedProductHandle).
 *
 * Bron van de oude paden: Search Console (404-rapport) en het Wayback Machine-archief van rcchoice.nl.
 * Controle tegen een draaiende shop: node scripts/shopify-redirect-check.mjs --shop <url>
 */

export const LEGACY_COUNTRY = "nl"

const P = (handle: string) => `/${LEGACY_COUNTRY}/products/${handle}`
const C = (handle: string) => `/${LEGACY_COUNTRY}/categories/${handle}`
const PAGE = (slug: string) => `/${LEGACY_COUNTRY}/content/${slug}`
const STORE = `/${LEGACY_COUNTRY}/store`

/** Oude Shopify-handle → huidige Medusa-bestemming (product of categorie). EAN in het commentaar. */
export const OLD_PRODUCTS: Record<string, string> = {
  // DisplayPort → HDMI
  "displayport-naar-hdmi-kabel-4k-60hz": P("displayport-naar-hdmi-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male"), // 8720648987823
  "displayport-naar-hdmi-4k-ultra-hd-30hz-dp-male-naar-hdmi-female-adapter": P("displayport-naar-hdmi-adapter-4k-30hz-dp-male-naar-hdmi-female-compact"), // 8720648987007
  "displayport-naar-hdmi-4k-ultra-hd-30hz-dp-male-naar-hdmi-female-kabel-adapter": P("displayport-naar-hdmi-adapter-kabel-4k-30hz-dp-male-naar-hdmi-female"), // 8720648987014
  "displayport-naar-hdmi-4k-ultra-hd-30hz-dp-male-naar-hdmi-male-kabel": P("displayport-naar-hdmi-kabel-4k-30hz-1-8-meter-dp-male-naar-hdmi-male"), // 8720648987120
  "displayport-naar-hdmi-4k-ultra-hd-60hz-dp-m-naar-hdmi-v-adapter": P("displayport-naar-hdmi-adapter-4k-60hz-dp-male-naar-hdmi-female-compact"), // 8720648987946
  "displayport-naar-hdmi-4k-ultra-hd-60hz-dp-m-naar-hdmi-v-kabel-adapter": P("displayport-naar-hdmi-adapter-kabel-4k-60hz-dp-male-naar-hdmi-female"), // 8720648987953
  // 15 cm adapterkabel = de 4K 30Hz-adapterkabel (bevestigd door Renard, 21-12)
  "rc-choice-displayport-naar-hdmi-adapter-15-cm-kabel-hoge-kwaliteit-4-k-1080-p-1": P("displayport-naar-hdmi-adapter-kabel-4k-30hz-dp-male-naar-hdmi-female"), // 8720648987014
  "rc-choice-displayport-naar-hdmi-adapter-15-cm-kabel-hoge-kwaliteit-4-k-1080-p": P("displayport-naar-hdmi-adapter-kabel-4k-30hz-dp-male-naar-hdmi-female"), // 8720648987014
  // DisplayPort → VGA
  "displayport-naar-vga-dp-m-naar-vga-v-full-hd-1080p-60hz-kabel-adapter": P("displayport-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female"), // 8720648987908
  // HDMI → DisplayPort / VGA
  "hdmi-naar-displayport-met-usb-adapter-4k-60hz": P("hdmi-naar-displayport-adapter-kabel-4k-60hz-usb-voeding-actieve-adapter"), // 8720648987847
  "hdmi-naar-displayport-met-usb-kabel-4k-60hz-1-8-meter": P("hdmi-naar-displayport-kabel-4k-60hz-1-8-meter-usb-voeding-actieve-kabel"), // 8720648987854
  "hdmi-naar-vga-hdmi-m-naar-vga-v-full-hd-1080p-60hz-kabel-adapter": P("hdmi-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female"), // 8720648987915
  // HDMI 2.1 nylon: lengte onbekend → categorie
  "hdmi-kabel-2-1-8k-60hz-of-4k-120hz-nylon-kabel": C("hdmi"),
  // Mini DisplayPort
  "mini-displayport-naar-hdmi-4k-ultra-hd-30hz-mini-dp-male-naar-hdmi-female-kabel-adapter": P("mini-displayport-naar-hdmi-adapter-kabel-4k-30hz-mini-dp-male-naar-hdmi-female"), // 8720648987786
  "mini-displayport-naar-hdmi-4k-ultra-hd-30hz-mini-dp-male-naar-hdmi-male-kabel-1-8-meter": P("mini-displayport-naar-hdmi-kabel-4k-30hz-1-8-meter-mini-dp-male-naar-hdmi-female"), // 8720648987793
  "mini-displayport-naar-vga-full-hd-1080p-60hz-mini-dp-male-naar-vga-female-kabel-adapter": C("mini-displayport"), // niet meer in het assortiment
  // Search Console 21-12 ("Gecrawld - niet geïndexeerd"): kabel 4K 30Hz zonder lengte (1,8 m en 3 m bestaan) → categorie
  "rc-choice-mini-displayport-naar-hdmi-kabel-4k-x-2k-30hz": C("mini-displayport"),
  // USB-C video
  "usb-c-naar-displayport-4k-ultra-hd-60hz-usb-type-c-male-naar-dp-female-kabel-adapter": P("usb-c-naar-displayport-adapter-kabel-4k-60hz-usb-c-male-naar-dp-female"), // 8720648987700
  "usb-c-naar-displayport-4k-ultra-hd-60hz-usb-type-c-male-naar-dp-male-kabel-1-8-meter": P("usb-c-naar-displayport-kabel-4k-60hz-1-8-meter-usb-c-male-naar-dp-male"), // 8720648987717
  "rc-choice-usb-c-naar-displayport-kabel-4k-60hz-1-8-meter": P("usb-c-naar-displayport-kabel-4k-60hz-1-8-meter-usb-c-male-naar-dp-male"), // 8720648987717
  "usb-c-naar-hdmi-4k-ultra-hd-30hz-usb-type-c-male-naar-hdmi-female-kabel-adapter": P("usb-c-naar-hdmi-adapter-kabel-4k-30hz-usb-c-male-naar-hdmi-female"), // 8720648987724
  "rc-choice-usb-c-naar-hdmi-adapter-kabel-4k-30hz": P("usb-c-naar-hdmi-adapter-kabel-4k-30hz-usb-c-male-naar-hdmi-female"), // 8720648987724
  "usb-c-naar-hdmi-4k-ultra-hd-30hz-usb-type-c-male-naar-hdmi-male-kabel-1-8-meter": P("usb-c-naar-hdmi-kabel-4k-30hz-1-8-meter-usb-c-male-naar-hdmi-male"), // 8720648987731
  "usb-c-naar-vga-usb-type-c-m-naar-vga-v-full-hd-1080p-60hz-kabel-adapter": C("usb-c-video"), // niet meer in het assortiment
  // USB → HDMI / VGA
  "usb-2-0-naar-hdmi-full-hd-60hz-usb-male-naar-hdmi-female-kabel-adapter": P("usb-2-0-naar-hdmi-adapter-kabel-full-hd-60hz-usb-male-naar-hdmi-female"), // 8721042980892
  "usb-2-0-naar-hdmi-full-hd-60hz-usb-male-naar-hdmi-female-kabel-adapter-1": P("usb-2-0-naar-hdmi-adapter-kabel-full-hd-60hz-usb-male-naar-hdmi-female"), // 8721042980892
  // Oude titel "4K 30 Hz": dezelfde USB 3.0→HDMI-adapterkabel (bevestigd door Renard, 21-12)
  "usb-3-0-naar-hdmi-adapter-kabel-4k-30-hz": P("usb-3-0-naar-hdmi-adapter-kabel-full-hd-60hz-usb-male-naar-hdmi-female"), // 8720648987885
  "usb-3-0-naar-vga-full-hd-1080p-60hz-usb-3-0-male-naar-vga-female-kabel-adapter": C("audio-video"), // niet meer in het assortiment
  // USB-verlengkabels
  "usb-2-0-verlengkabel-usb-2-0-male-naar-usb-2-0-female": C("usb-kabels"), // geen USB 2.0-verlengkabel meer
  "usb-3-0-verlengkabel-usb-3-0-male-naar-usb-3-0-female-hoge-snelheid": C("usb-3"), // lengte onbekend
  // Netwerk
  "internet-kabel-koppelstuk-1-naar-1-rj45-naar-rj45-verlengstuk-2-stuks": P("internet-kabel-koppelstuk-1-naar-1-rj45-naar-rj45-verlengstuk-2-stuks"), // 8720648987274
  "internet-kabel-koppelstuk-verlengstuk-1-naar-1": P("internet-kabel-koppelstuk-1-naar-1-rj45-naar-rj45-verlengstuk-2-stuks"), // 8720648987274
  "internetkabel-0-5m-cat8-ethernet-netwerk-kabel-tot-40gbps-rj45-ronde-utp-kabel": P("internetkabel-cat8-ethernet-netwerk-tot-40gbps-rj45-ronde-utp-kabel-zwart-0-5-meter"), // 8721042980045
  "advertentie-advertentie-home-elektronica-kabels-netwerkkabels-internetkabels-internetkabel-cat8-ethernet-netwerk-kabel-tot-40gbps-rj45-ronde-utp-kabel-zwart": C("cat8"),
  "netwerkkabel-cat8-ethernet-kabel-tot-40gbps-2000mhz-rj45-ronde-utp-kabel-zwart": C("cat8"),
  "cat-8-ethernet-cable-40gbps-gaming-high-speed-2000mhz-sstp-cat-8-ethernet-cord-rj45-network-for-pc-modem-router-laptop-ps-5-4": C("cat8"),
  "internetkabel-cat7-ethernet-netwerk-kabel-tot-10gbps-rj45-platte-utp-kabel": C("cat7"),
  "50m-30m-20m-15m-10m-cat7-flat-cable-ethernet-cat-7-rj45-plug-lan-network-cable-cat7-patch-cord-for-router-modem-rj45-lan-cable": C("cat7"),
  "internetkabel-cat6-ethernet-kabel-tot-1000mbps-platte-internet-kabel": C("cat6"),
  "internetkabel-cat5-ethernet-netwerk-kabel-tot-100mbps-rj45-rond-utp-kabel-wit-1": C("netwerkkabels"), // geen CAT5 meer
  "10-100-1000mbps-mini-gigabit-network-switch-5-port-ethernet-switch-internet-splitter-desktop-rj45-hub": C("netwerkkabels"),
  "pix-link-sw05-network-switches-5v-mini-ethernet-5-port-10-100mbps-fast-wired-network-expansion-solution-for-home-office": C("netwerkkabels"),
  // Bluetooth, monitoren en projector: niet meer in het assortiment, geen eigen categorie → Audio & Video
  "bluetooth-transmitter-receiver-5-0-aux-adapter-ontvanger-en-zender-auto-handsfree-bellen": C("audio-video"),
  "bluetooth-transmitter-receiver-5-0-aux-adapter-ontvanger-en-zender-auto-handfsree-bellen": C("audio-video"),
  "bluetooth-5-3-transmitter-receiver-3-5mm-jack-aux-draadloze-audio-adapter": C("audio-video"),
  "draagbare-projector-4k-android-11-wifi6-bt5-0-1280-720p": C("audio-video"),
  "arzopa-16inch-2k-portable-monitor-16-10-ips-screen-with-type-c-mini-hdmi-second-display-for-mac-laptop-pc-xbox-ps4-5-switch-z1rc": C("audio-video"),
  "gtmedia-mate-x-portable-dual-screen-monitor-laptop-screen-extender-for-13-17-3-laptop-60hz-refresh-rate-178-viewing-angle": C("audio-video"),
  "hgfrtee-15-6inch-portable-monitor-fhd-ips-panel-second-screen-for-laptop-gaming-extended-display-with-type-c-hdmi": C("audio-video"),
  "new-quality-aluminum-120hz-gaming-portable-monitor-with-stand-16-inch-1200p-external-second-pc-screen-for-phone-laptop-xbox-mac": C("audio-video"),
}

/** Onbekende oude producthandle: categorie op basis van trefwoorden, anders de winkel. Nooit de homepage. */
export function categoryForHandle(handle: string): string {
  const h = `-${handle}-`
  const has = (...words: string[]) => words.some((w) => h.includes(`-${w}-`))
  if (has("koppelstuk", "verlengstuk", "splitter")) return C("rj45-koppelstukken")
  if (has("cat8", "cat-8")) return C("cat8")
  if (has("cat7", "cat-7")) return C("cat7")
  if (has("cat6", "cat-6", "cat6a")) return C("cat6")
  if (has("mini-displayport", "mini-dp")) return C("mini-displayport")
  if (has("usb-c", "type-c", "usb-type-c")) {
    return has("hdmi", "displayport", "dp", "vga") ? C("usb-c-video") : C("usb-c")
  }
  if (has("displayport")) return C("displayport")
  if (has("hdmi", "micro-hdmi", "mini-hdmi")) return C("hdmi")
  if (has("cat5", "cat5e", "cat-5", "ethernet", "netwerkkabel", "internetkabel", "rj45", "lan", "switch")) return C("netwerkkabels")
  if (has("usb-3-0", "usb-3", "usb3")) return C("usb-3")
  if (has("usb", "printerkabel")) return C("usb-kabels")
  if (has("vga", "bluetooth", "aux", "audio", "monitor", "projector", "beamer")) return C("audio-video")
  return STORE
}

export function productRedirect(handle: string): string {
  const h = handle.toLowerCase()
  if (OLD_PRODUCTS[h]) return OLD_PRODUCTS[h]
  // Shopify maakte bij dubbele titels "-1", "-2" achter de handle
  const zonderNummer = h.replace(/-\d$/, "")
  if (OLD_PRODUCTS[zonderNummer]) return OLD_PRODUCTS[zonderNummer]
  return categoryForHandle(h)
}

/**
 * Producthandle uit /products/<h> of /collections/<c>/products/<h> die niet in OLD_PRODUCTS staat.
 * Zo'n handle kan van een huidig product zijn; de aanroeper controleert dat. Anders null.
 */
export function unmappedProductHandle(pathname: string): string | null {
  const seg = pathname.toLowerCase().split("/").filter(Boolean)
  const handle =
    seg[0] === "products" ? seg[1] : seg[0] === "collections" && seg[2] === "products" ? seg[3] : undefined
  if (!handle || handle.length > 200 || !/^[a-z0-9-]+$/.test(handle)) return null
  return Object.prototype.hasOwnProperty.call(OLD_PRODUCTS, handle) ? null : handle
}

/** Pad van een huidig product in de NL-shop. */
export const currentProductPath = P

/** Oude collecties → categorie of winkel. */
export const OLD_COLLECTIONS: Record<string, string> = {
  all: STORE,
  "rc-choice": STORE,
  sale: STORE,
  "sale-7-dagen-levering": STORE,
  "sale-levering-10-dagen": STORE,
  "sale-levering-14-dagen": STORE,
  "sale-levering-21-dagen": STORE,
  "audio-video-kabels": C("audio-video"),
  bluetooth: C("audio-video"),
  "bluetooth-toestellen": C("audio-video"),
  displayport: C("displayport"),
  "mini-displayport": C("mini-displayport"),
  hdmi: C("hdmi"),
  "usb-c": C("usb-c-video"),
  "usb-2-0-3-0": C("usb-kabels"),
  "usb-adapters-hubs": C("usb-kabels"),
  "computer-netwerk-kabels": C("netwerkkabels"),
  "netwerkkaarten-en-adapters": C("netwerkkabels"),
  "cat5-internetkabels": C("netwerkkabels"),
  cat6: C("cat6"),
  cat7: C("cat7"),
  cat8: C("cat8"),
  cameras: STORE,
  computermuizen: STORE,
  "telefoon-accessoires": STORE,
}

/** Oude Shopify-pagina's (/pages/…) → klantenservicepagina's. */
export const OLD_PAGES: Record<string, string> = {
  contact: PAGE("contact"),
  "over-ons": PAGE("contact"),
  klachtenregeling: PAGE("contact"),
  levertijd: PAGE("verzending"),
  verzenden: PAGE("verzending"),
  verzending: PAGE("verzending"),
  retourneren: PAGE("retourneren"),
  retour: PAGE("retourneren"),
  "veelgestelde-vragen": PAGE("faq"),
  faq: PAGE("faq"),
  betaalmethodes: PAGE("faq"),
  "ccpa-opt-out": PAGE("privacybeleid"),
  privacy: PAGE("privacybeleid"),
  sale: STORE,
}

/** Shopify-beleidspagina's (/policies/…). */
export const OLD_POLICIES: Record<string, string> = {
  "refund-policy": PAGE("retourneren"),
  "privacy-policy": PAGE("privacybeleid"),
  "terms-of-service": PAGE("algemene-voorwaarden"),
  "shipping-policy": PAGE("verzending"),
  "contact-information": PAGE("contact"),
  "legal-notice": PAGE("algemene-voorwaarden"),
  "terms-of-sale": PAGE("algemene-voorwaarden"),
}

/** Blogartikels (/blogs/nieuws/…) over kabeltypes → die categorie. */
function blogRedirect(article: string | undefined): string {
  if (!article) return STORE
  return categoryForHandle(article)
}

/**
 * Geeft het nieuwe pad voor een oud Shopify-pad, of null als het pad geen Shopify-pad is.
 * Paden met een landcode (/nl/…, /be/…), /api, /feeds enz. geven altijd null.
 */
export function shopifyRedirect(pathname: string): string | null {
  let path: string
  try {
    path = decodeURIComponent(pathname)
  } catch {
    path = pathname
  }
  path = path.toLowerCase().replace(/\/+$/, "")
  const seg = path.split("/").filter(Boolean)
  if (seg.length === 0) return null

  switch (seg[0]) {
    case "products":
      return seg[1] ? productRedirect(seg[1]) : STORE
    case "collections": {
      // /collections/<c>/products/<handle> was in Shopify hetzelfde product
      if (seg[2] === "products" && seg[3]) return productRedirect(seg[3])
      if (!seg[1]) return STORE
      return OLD_COLLECTIONS[seg[1]] ?? categoryForHandle(seg[1])
    }
    case "pages":
      return (seg[1] && OLD_PAGES[seg[1]]) || PAGE("faq")
    case "policies":
      return (seg[1] && OLD_POLICIES[seg[1]]) || PAGE("algemene-voorwaarden")
    case "blogs":
      return blogRedirect(seg[2])
    case "account":
      return `/${LEGACY_COUNTRY}/account`
    case "cart":
    case "checkouts": // Shopify-checkout (de huidige /checkout blijft ongemoeid)
      return `/${LEGACY_COUNTRY}/cart`
    case "search":
      return STORE
    default:
      return null
  }
}
