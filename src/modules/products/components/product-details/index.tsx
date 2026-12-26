import { specLabel, specValue } from "@lib/i18n/specs"
import { getLang, getT } from "@lib/i18n/server"
import { HttpTypes } from "@medusajs/types"
import { localProductText } from "@lib/content/local"
import { getProductSpecs } from "@lib/util/product-specs"

/** Alle productgegevens in één tabel; lege velden worden niet getoond. */
export function getProductDetails(product: HttpTypes.StoreProduct) {
  const t = getT()

  const variant = product.variants?.length === 1 ? product.variants[0] : undefined
  const ean = variant?.barcode || undefined
  const weight = variant?.weight ?? product.weight
  const brand =
    (product.metadata?.brand as string | undefined) ||
    (product.metadata?.merk as string | undefined) ||
    "RC Choice"

  // Eigen specificaties (product-texts.ts) gaan voor de afgeleide rijen.
  const rows: { label: string; value: string }[] = [
    ...(localProductText(product.handle, getLang())?.specs ?? getProductSpecs(product).map((s) => ({ label: specLabel(s.label, getLang()), value: specValue(s.value, getLang()) }))),
    { label: t("spec.brand"), value: brand },
  ]
  if (ean) rows.push({ label: "EAN", value: ean })
  if (product.material) rows.push({ label: t("spec.material"), value: product.material })
  if (weight) rows.push({ label: t("spec.weight"), value: `${weight} g` })
  if (product.length && product.width && product.height) {
    rows.push({
      label: t("spec.packaging"),
      value: `${product.length} × ${product.width} × ${product.height} mm`,
    })
  }
  if (product.origin_country) {
    rows.push({ label: t("spec.origin"), value: product.origin_country.toUpperCase() })
  }
  return rows
}

export default function ProductDetails({
  product,
}: {
  product: HttpTypes.StoreProduct
}) {
  const t = getT()

  const rows = getProductDetails(product)
  return (
    <section data-testid="specs-block" aria-labelledby="specs-title">
      <h2 id="specs-title" className="text-h3 text-ink">{t("product.specs")}
      </h2>
      <dl className="mt-4 divide-y divide-line overflow-hidden rounded-card bg-surface ring-1 ring-inset ring-line">
        {rows.map(({ label, value }) => (
          <div
            key={label}
            className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-x-4 px-4 py-3 text-small small:px-5"
          >
            <dt className="hyphens-auto break-words text-muted">{label}</dt>
            <dd className="break-words font-semibold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
