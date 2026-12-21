import { HttpTypes } from "@medusajs/types"
import { productText } from "@lib/content/product-texts"
import { getProductSpecs } from "@lib/util/product-specs"

/** Alle productgegevens in één tabel; lege velden worden niet getoond. */
export function getProductDetails(product: HttpTypes.StoreProduct) {
  const variant = product.variants?.length === 1 ? product.variants[0] : undefined
  const ean = variant?.barcode || undefined
  const weight = variant?.weight ?? product.weight
  const brand =
    (product.metadata?.brand as string | undefined) ||
    (product.metadata?.merk as string | undefined) ||
    "RC Choice"

  // Eigen specificaties (product-texts.ts) gaan voor de afgeleide rijen.
  const rows: { label: string; value: string }[] = [
    ...(productText(product.handle)?.specs ?? getProductSpecs(product)),
    { label: "Merk", value: brand },
  ]
  if (ean) rows.push({ label: "EAN", value: ean })
  if (product.material) rows.push({ label: "Materiaal", value: product.material })
  if (weight) rows.push({ label: "Gewicht", value: `${weight} g` })
  if (product.length && product.width && product.height) {
    rows.push({
      label: "Afmetingen verpakking",
      value: `${product.length} × ${product.width} × ${product.height} mm`,
    })
  }
  if (product.origin_country) {
    rows.push({ label: "Land van herkomst", value: product.origin_country.toUpperCase() })
  }
  return rows
}

export default function ProductDetails({
  product,
}: {
  product: HttpTypes.StoreProduct
}) {
  const rows = getProductDetails(product)
  return (
    <section data-testid="specs-block" aria-labelledby="specs-title">
      <h2 id="specs-title" className="text-h3 text-ink">
        Specificaties
      </h2>
      <dl className="mt-4 divide-y divide-line overflow-hidden rounded-card bg-surface ring-1 ring-inset ring-line">
        {rows.map(({ label, value }) => (
          <div
            key={label}
            className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-x-4 px-4 py-3 text-small small:px-5"
          >
            <dt className="text-muted">{label}</dt>
            <dd className="break-words font-semibold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
