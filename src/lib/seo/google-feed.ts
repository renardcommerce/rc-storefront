import { validGtin } from "./product-jsonld"
import { localProductText } from "../content/local"
import { localCategory, omschrijvingPast, ownProduct, titelPast } from "../i18n/catalog"
import { countryOf, langOf, type Lang } from "../i18n/markets"
import { LEVERING } from "../util/levering"

// Productfeed voor Google Merchant Center (gratis vermeldingen), RSS 2.0 met g:-namespace.
// Puur (geen fetch), zodat het testbaar is; de route staat in src/app/feeds/[file]/route.ts.
//
// - Eén feed per land (NL en BE): de link gaat naar /nl of /be, zodat de klant in de
//   checkout van zijn eigen land uitkomt.
// - Alleen varianten met aantoonbare voorraad (strenger dan de sitemap: "onbekend" telt
//   hier niet als bestelbaar, anders gaat een uitverkocht product als in_stock naar Google).
// - Prijs = calculated_amount van de regio, incl. btw (zelfde bron als pagina en JSON-LD).
// - Geen g:shipping: verzendkosten (€ 6,95, gratis vanaf € 20) en levertijd staan in
//   Merchant Center op accountniveau. Een prijs in de feed zou die per product overschrijven.
// - Zonder geldige GTIN, prijs of foto komt een item er niet in (liever weglaten dan
//   afgekeurd), en het staat in `skipped` voor de log.

/** Bestandsnaam in de URL -> adres van de markt (/nl, /be, /fr). Andere namen geven een 404. */
export const GOOGLE_FEED_FILES: Record<string, string> = {
  "google-nl.xml": "nl",
  "google-be.xml": "be",
  // België in het Frans: zelfde product-ID's, prijzen en voorraad als google-be.xml. Zie docs/seo/feed-be-frans.md.
  "google-be-fr.xml": "fr",
}

export const FEED_BRAND = "RC Choice"
const TITLE_MAX = 150
const DESCRIPTION_MAX = 5000
const EXTRA_IMAGES_MAX = 10

type FeedVariant = {
  id?: string | null
  title?: string | null
  sku?: string | null
  barcode?: string | null
  ean?: string | null
  manage_inventory?: boolean | null
  allow_backorder?: boolean | null
  inventory_quantity?: number | null
  calculated_price?: {
    calculated_amount?: number | null
    currency_code?: string | null
  } | null
}

export type FeedCategory = {
  id: string
  name?: string | null
  handle?: string | null
  parent_category_id?: string | null
}

export type FeedProduct = {
  id: string
  title?: string | null
  handle?: string | null
  description?: string | null
  thumbnail?: string | null
  images?: { url?: string | null }[] | null
  categories?: FeedCategory[] | null
  variants?: FeedVariant[] | null
}

export type FeedSkip = { id: string; reason: string }

/** true = op voorraad, false = uitverkocht, null = onbekend (voorraadvelden niet opgehaald). */
export function feedStock(v: FeedVariant): boolean | null {
  if (v.allow_backorder === true || v.manage_inventory === false) return true
  if (v.manage_inventory === true && typeof v.inventory_quantity === "number") {
    return v.inventory_quantity > 0
  }
  return null
}

// Tekens die in XML 1.0 niet mogen (behalve tab, LF, CR).
const INVALID_XML = /[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g

export function xmlEscape(value: string): string {
  return value
    .replace(INVALID_XML, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  euro: "€",
}

function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const code = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ""
    }
    return ENTITIES[e.toLowerCase()] ?? m
  })
}

function cut(s: string, max: number): string {
  if (s.length <= max) return s
  const part = s.slice(0, max - 1)
  const space = part.lastIndexOf(" ")
  return `${(space > max * 0.6 ? part.slice(0, space) : part).trimEnd()}…`
}

/** HTML-omschrijving naar platte tekst (Google: "Plain text", max 5000 tekens). */
export function plainText(html: string | null | undefined, max = DESCRIPTION_MAX): string {
  const text = decodeEntities(
    (html || "")
      .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "")
      .replace(/<br\s*\/?>|<\/(p|div|li|h[1-6]|tr)>/gi, "\n")
      .replace(/<li[^>]*>/gi, "- ")
      .replace(/<[^>]+>/g, "")
  )
    .replace(/[ \t ]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim()
  return cut(text, max)
}

/**
 * Categoriepad van hoofd- naar subcategorie ("Audio & Video > DisplayPort"),
 * voor de diepste categorie van het product. `all` vult ontbrekende ouders aan.
 */
export function categoryPath(productCats: FeedCategory[], all: FeedCategory[] = []): string {
  if (!productCats.length) return ""
  const byId = new Map<string, FeedCategory>()
  for (const c of [...all, ...productCats]) byId.set(c.id, { ...byId.get(c.id), ...c })
  const parents = new Set(productCats.map((c) => c.parent_category_id).filter(Boolean))
  const depth = (c: FeedCategory) => {
    let d = 0
    let cur: FeedCategory | undefined = c
    while (cur?.parent_category_id && d < 10) {
      cur = byId.get(cur.parent_category_id)
      d++
    }
    return d
  }
  const leaf = [...productCats]
    .filter((c) => !parents.has(c.id))
    .sort((a, b) => depth(b) - depth(a))[0] ?? productCats[0]

  const names: string[] = []
  let cur: FeedCategory | undefined = byId.get(leaf.id)
  const seen = new Set<string>()
  while (cur && !seen.has(cur.id) && names.length < 10) {
    seen.add(cur.id)
    if (cur.name) names.unshift(cur.name.trim())
    cur = cur.parent_category_id ? byId.get(cur.parent_category_id) : undefined
  }
  return names.join(" > ")
}

/**
 * Google-productcategorie (taxonomie 2021-09-21, id's uit taxonomy-with-ids.nl-NL.txt).
 * Bepaald uit onze categorie-handles en de titel; onbekend = de algemene categorie Kabels.
 *   1480   Kabels > Netwerkkabels
 *   1867   Kabels > Audio- en videokabels
 *   500035 Kabels > Opslag- en gegevensoverdrachtkabels
 *   4463   Adapters > Audio- en videoadapters (Engels: "… Cable Adapters & Couplers")
 *   7182   Adapters > USB-adapters
 *   258    Adapters
 *   259    Kabels
 */
const NETWORK = ["netwerkkabels", "cat6", "cat7", "cat8", "platte-netwerkkabels"]
const VIDEO = [
  "audio-video", "hdmi", "displayport", "displayport-naar-hdmi", "mini-displayport",
  "micro-hdmi", "mini-hdmi", "usb-c-video",
]
const USB = ["usb-kabels", "usb-2", "usb-3", "usb-c"]

export function googleCategoryId(handles: string[], title: string): number {
  const has = (list: string[]) => handles.some((h) => list.includes(h))
  const adapter = /\badapter\b/i.test(title)
  if (handles.includes("rj45-koppelstukken")) return 258
  if (has(NETWORK)) return 1480
  if (has(VIDEO)) return adapter ? 4463 : 1867
  if (has(USB)) return adapter ? 7182 : 500035
  return 259
}

const HIGHLIGHT_MAX = 150
const HIGHLIGHTS_MAX = 6

/**
 * Productkenmerken (g:product_highlight): de punten onder "Belangrijkste voordelen" in
 * de omschrijving. Google: 2 tot 100 stuks, elk max 150 tekens; aanbevolen 4 tot 6.
 * Minder dan 2 bruikbare punten = geen kenmerken.
 */
export function productHighlights(html: string | null | undefined, kop = "Belangrijkste voordelen"): string[] {
  const m = (html || "").match(new RegExp(`${kop}[\\s\\S]*?<ul[^>]*>([\\s\\S]*?)</ul>`, "i"))
  if (!m) return []
  const list = [...m[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((li) => plainText(li[1], 1000))
    .filter((t) => t.length > 0 && t.length <= HIGHLIGHT_MAX)
    .slice(0, HIGHLIGHTS_MAX)
  return list.length >= 2 ? list : []
}

export type FeedSpec = { name: string; value: string }

/**
 * Specificaties uit de producttitel (g:product_detail). Onze titels zijn opgebouwd uit
 * delen met " - " ertussen; alleen delen die we herkennen worden een specificatie.
 */
export function titleSpecs(title: string | null | undefined): FeedSpec[] {
  const specs: FeedSpec[] = []
  const add = (name: string, value: string) => {
    if (!specs.some((s) => s.name === name)) specs.push({ name, value })
  }
  for (const raw of (title || "").split(" - ")) {
    const part = raw.replace(/\s+/g, " ").trim()
    let m: RegExpMatchArray | null
    if ((m = part.match(/\bCAT ?(\d)\b/i))) add("Categorie", `CAT${m[1]}`)
    if ((m = part.match(/\btot (\d+) ?(Gbps|Mbps)\b/i))) add("Snelheid", `tot ${m[1]} ${m[2]}`)
    if (/\bPlatte\b/i.test(part)) add("Uitvoering", "Plat")
    if (/\bRonde\b/i.test(part)) add("Uitvoering", "Rond")
    if ((m = part.match(/^(\d+K|Full HD) ?(\d+) ?Hz$/i))) add("Beeld", `${m[1]} ${m[2]}Hz`)
    if ((m = part.match(/^(\d+(?:[.,]\d+)?) meter$/i))) add("Lengte", `${m[1].replace(".", ",")} meter`)
    if ((m = part.match(/^(Zwart|Wit)$/i))) add("Kleur", m[1][0].toUpperCase() + m[1].slice(1).toLowerCase())
    if (/\b(Male|Female)\b/.test(part) || /^RJ45 naar RJ45$/i.test(part)) add("Aansluiting", part)
    if ((m = part.match(/^(\d+) stuks$/i))) add("Aantal", `${m[1]} stuks`)
    if (/\bnylon\b/i.test(part)) add("Mantel", "Nylon")
    if (/^aluminium$/i.test(part)) add("Behuizing", "Aluminium")
  }
  return specs
}

/** Vaste woorden per taal; de kop is die uit onze eigen omschrijvingen. */
const WOORDEN: Partial<Record<Lang, { specs: string; voordelen: string; kleur: string }>> = {
  nl: { specs: "Specificaties", voordelen: "Belangrijkste voordelen", kleur: "Kleur" },
  fr: { specs: "Spécifications", voordelen: "Points forts", kleur: "Couleur" },
}

const detailTag = (spec: FeedSpec, section: string) =>
  "      <g:product_detail>\n" +
  `        <g:section_name>${xmlEscape(section)}</g:section_name>\n` +
  `        <g:attribute_name>${xmlEscape(spec.name)}</g:attribute_name>\n` +
  `        <g:attribute_value>${xmlEscape(spec.value)}</g:attribute_value>\n` +
  "      </g:product_detail>\n"

const tag = (name: string, value: string | null | undefined) =>
  value ? `      <g:${name}>${xmlEscape(value)}</g:${name}>\n` : ""

/** Google krijgt gewone spaties; op de site staan vaste spaties voor Franse leestekens. */
const gewoneSpaties = (s: string) => s.replace(/[\u00a0\u202f]/g, " ")

/**
 * Teksten van een product in de taal van de feed. null: geen eigen vertaling die nog klopt; dan hoort het
 * product niet in deze feed, want Google eist feed en pagina in dezelfde taal.
 */
function feedTexts(p: FeedProduct, all: FeedCategory[], lang: Lang) {
  const woorden = WOORDEN[lang]
  if (!woorden) return null
  if (lang === "nl") {
    const specs = titleSpecs(p.title)
    return {
      title: p.title ?? "",
      description: plainText(p.description),
      productType: categoryPath(p.categories ?? [], all),
      highlights: productHighlights(p.description),
      specs,
      woorden,
    }
  }
  const own = ownProduct(p.handle, lang)
  const specs = localProductText(p.handle, lang)?.specs
  if (!own?.title || !own.description || !specs) return null
  if (!titelPast(p.title, own.title) || !omschrijvingPast(p.handle, p.description)) return null
  return {
    title: gewoneSpaties(own.title),
    description: plainText(gewoneSpaties(own.description)),
    productType: categoryPath((p.categories ?? []).map((c) => localCategory(c, lang)), all.map((c) => localCategory(c, lang))),
    highlights: productHighlights(gewoneSpaties(own.description), woorden.voordelen),
    specs: specs.map((s) => ({ name: gewoneSpaties(s.label), value: gewoneSpaties(s.value) })),
    woorden,
  }
}

/** De feed als XML, plus hoeveel items erin staan en wat er (met reden) niet in staat. */
export function buildGoogleFeed(input: {
  base: string
  countryCode: string
  products: FeedProduct[]
  categories?: FeedCategory[]
}): { xml: string; items: number; skipped: FeedSkip[] } {
  const base = input.base.replace(/\/$/, "")
  const cc = input.countryCode.toLowerCase()
  const lang = langOf(cc)
  const naam = lang === "nl" ? cc.toUpperCase() : `${countryOf(cc).toUpperCase()}, ${lang}`
  const skipped: FeedSkip[] = []
  const seenIds = new Set<string>()
  let body = ""
  let items = 0

  for (const p of input.products) {
    if (!p.handle) continue
    const variants = p.variants ?? []
    const images = (p.images ?? []).map((i) => i.url).filter((u): u is string => !!u)
    if (!images.length && p.thumbnail) images.push(p.thumbnail)
    const texts = feedTexts(p, input.categories ?? [], lang)
    const handles = (p.categories ?? []).map((c) => c.handle).filter((h): h is string => !!h)
    const googleCategory = googleCategoryId(handles, p.title ?? "")
    const color = texts?.specs.find((s) => s.name === texts.woorden.kleur)?.value

    for (const v of variants) {
      const id = (v.sku || v.id || "").trim()
      if (!id || seenIds.has(id)) continue
      const stock = feedStock(v)
      if (stock === false) continue
      if (stock === null) {
        skipped.push({ id, reason: "voorraad onbekend" })
        continue
      }
      const amount = v.calculated_price?.calculated_amount
      const currency = v.calculated_price?.currency_code?.toUpperCase()
      const gtin = validGtin(v.barcode || v.ean)
      const reason =
        amount == null || !(Number(amount) > 0) || !currency
          ? "geen prijs"
          : !gtin
            ? "geen geldige GTIN"
            : !images.length
              ? "geen foto"
              : !p.title
                ? "geen titel"
                : !texts
                  ? `geen kloppende vertaling (${lang})`
                  : null
      if (reason || !texts) {
        skipped.push({ id, reason: reason ?? "" })
        continue
      }
      seenIds.add(id)

      const variantTitle =
        variants.length > 1 && v.title && !/^default/i.test(v.title) ? ` - ${v.title}` : ""
      const title = cut(`${texts.title}${variantTitle}`.replace(/\s+/g, " ").trim(), TITLE_MAX)

      body +=
        "    <item>\n" +
        tag("id", id) +
        tag("title", title) +
        tag("description", texts.description || title) +
        tag("link", `${base}/${cc}/products/${p.handle}`) +
        tag("image_link", images[0]) +
        images
          .slice(1, 1 + EXTRA_IMAGES_MAX)
          .map((u) => tag("additional_image_link", u))
          .join("") +
        tag("availability", "in_stock") +
        tag("price", `${Number(amount).toFixed(2)} ${currency}`) +
        tag("gtin", gtin!.value) +
        tag("brand", FEED_BRAND) +
        tag("condition", "new") +
        tag("min_handling_time", String(LEVERING.verwerking.min)) +
        tag("max_handling_time", String(LEVERING.verwerking.max)) +
        tag("google_product_category", String(googleCategory)) +
        tag("product_type", texts.productType) +
        tag("color", color) +
        texts.highlights.map((h) => tag("product_highlight", h)).join("") +
        texts.specs.map((s) => detailTag(s, texts.woorden.specs)).join("") +
        (variants.length > 1 ? tag("item_group_id", p.id) : "") +
        "    </item>\n"
      items++
    }
  }

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n' +
    "  <channel>\n" +
    `    <title>${xmlEscape(`${FEED_BRAND} (${naam})`)}</title>\n` +
    `    <link>${xmlEscape(`${base}/${cc}`)}</link>\n` +
    `    <description>${xmlEscape(`Productfeed ${FEED_BRAND} voor Google Merchant Center, land ${naam}`)}</description>\n` +
    body +
    "  </channel>\n" +
    "</rss>\n"

  return { xml, items, skipped }
}
