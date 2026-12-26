import { HttpTypes } from "@medusajs/types"
import { LEVERING } from "../util/levering"
import { RETOUR } from "../util/retour"
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from "../util/shipping"

// schema.org Product voor de productpagina. Puur (geen fetch), zodat het testbaar is.
// Beschikbaarheid volgt dezelfde regel als de knop "In winkelwagen": voorraad niet
// beheerd, nabestellen toegestaan, of voorraad > 0. Anders OutOfStock; Google toont
// anders "op voorraad" bij een product dat niet te bestellen is.
//
// Verzending en retour (Google: "merchant listing") komen uit dezelfde constanten als
// de site en de feed: shipping.ts, levering.ts en retour.ts.

type Variant = HttpTypes.StoreProductVariant

/** Landen waar we leveren; andere landcodes krijgen geen verzend- of retourgegevens. */
const COUNTRIES = ["NL", "BE"]

export function variantInStock(v?: Partial<Variant> | null): boolean {
  if (!v) return false
  if (v.manage_inventory === false) return true
  if (v.allow_backorder) return true
  return (v.inventory_quantity ?? 0) > 0
}

/** Alleen geldige GTIN's (8/12/13/14 cijfers) met juiste controlecijfer; anders weglaten. */
export function validGtin(raw?: string | null): { key: string; value: string } | null {
  const code = (raw || "").replace(/\s/g, "")
  if (!/^(\d{8}|\d{12}|\d{13}|\d{14})$/.test(code)) return null
  const digits = code.split("").map(Number)
  const check = digits.pop()!
  const sum = digits
    .reverse()
    .reduce((acc, d, i) => acc + d * (i % 2 === 0 ? 3 : 1), 0)
  if ((10 - (sum % 10)) % 10 !== check) return null
  return { key: `gtin${code.length}`, value: code }
}

const days = (min: number, max: number) => ({
  "@type": "QuantitativeValue",
  minValue: min,
  maxValue: max,
  unitCode: "DAY",
})

/**
 * Verzendkosten als je alleen dit product bestelt: gratis vanaf de drempel, anders het
 * vaste tarief. Levertijd = verwerking + transport uit levering.ts.
 */
export function shippingDetailsJsonLd(price: number, currency: string, country: string) {
  return {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: price >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST,
      currency,
    },
    shippingDestination: { "@type": "DefinedRegion", addressCountry: country },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: days(LEVERING.verwerking.min, LEVERING.verwerking.max),
      transitTime: days(LEVERING.transport.min, LEVERING.transport.max),
    },
  }
}

/** Retourbeleid: termijn en kosten uit retour.ts. `returnUrl` = de retourpagina. */
export function returnPolicyJsonLd(country: string | string[], returnUrl?: string) {
  return {
    "@type": "MerchantReturnPolicy",
    applicableCountry: country,
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: RETOUR.dagen,
    returnMethod: "https://schema.org/ReturnByMail",
    // Retourpagina: "we betalen alle betalingen terug, inclusief standaardverzending".
    refundType: "https://schema.org/FullRefund",
    returnFees: RETOUR.kostenVoorKlant
      ? "https://schema.org/ReturnFeesCustomerResponsibility"
      : "https://schema.org/FreeReturn",
    // De klant regelt en betaalt het label; retouren gaan altijd naar het adres in Nederland.
    ...(RETOUR.kostenVoorKlant ? { returnLabelSource: "https://schema.org/ReturnLabelCustomerResponsibility" } : {}),
    returnPolicyCountry: RETOUR.land,
    ...(returnUrl ? { merchantReturnLink: returnUrl } : {}),
  }
}

export function productJsonLd(
  product: HttpTypes.StoreProduct,
  opts: {
    url: string
    description: string
    /** Landcode van de pagina ("nl" of "be"): bepaalt verzending en retour. */
    countryCode?: string
    /** Adres van de pagina ("fr", "en", …): de retourlink gaat naar dezelfde taal. Zonder: het land. */
    market?: string
    /** Basis-URL zonder slash aan het eind, voor de link naar de retourpagina. */
    baseUrl?: string
  }
) {
  const variants = product.variants ?? []
  // Goedkoopste geprijsde variant als aanbieding (de meeste producten hebben er één).
  const priced = variants
    .filter((v) => v.calculated_price?.calculated_amount != null)
    .sort(
      (a, b) =>
        Number(a.calculated_price!.calculated_amount) -
        Number(b.calculated_price!.calculated_amount)
    )
  const variant = priced[0] ?? variants[0]
  const price = variant?.calculated_price?.calculated_amount
  const currency = variant?.calculated_price?.currency_code?.toUpperCase()
  const gtin = validGtin(variant?.barcode || variant?.ean)
  const inStock = variants.some((v) => variantInStock(v))
  const country = (opts.countryCode || "").toUpperCase()
  const delivers = COUNTRIES.includes(country)
  const returnUrl =
    opts.baseUrl && delivers
      ? `${opts.baseUrl.replace(/\/$/, "")}/${opts.market ?? country.toLowerCase()}${RETOUR.pad}`
      : undefined

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: opts.description,
    url: opts.url,
    image: (product.images || []).map((i) => i.url).slice(0, 8),
    sku: variant?.sku || undefined,
    ...(gtin ? { [gtin.key]: gtin.value } : {}),
    brand: { "@type": "Brand", name: "RC Choice" },
    ...(product.categories?.[0]?.name ? { category: product.categories[0].name } : {}),
    offers:
      price != null && currency
        ? {
            "@type": "Offer",
            url: opts.url,
            price: Number(price).toFixed(2),
            priceCurrency: currency,
            availability: inStock
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@type": "Organization", name: "RC Choice" },
            ...(delivers
              ? {
                  shippingDetails: shippingDetailsJsonLd(Number(price), currency, country),
                  hasMerchantReturnPolicy: returnPolicyJsonLd(country, returnUrl),
                }
              : {}),
          }
        : undefined,
  }
}
