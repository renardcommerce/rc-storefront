import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ProductPreview from "@modules/products/components/product-preview"

// products: alleen producten met foto (zie listHomeProducts).
// curated: handmatig gekozen (collectie "populair" in Medusa); anders zijn het
// de nieuwste producten en zegt de kop dat ook eerlijk.
export default function Popular({
  products,
  region,
  curated = false,
}: {
  products: HttpTypes.StoreProduct[]
  region: HttpTypes.StoreRegion
  curated?: boolean
}) {
  const picked = products.slice(0, 8)

  if (picked.length < 4) {
    return null
  }

  return (
    <section
      className="bg-paper"
      aria-labelledby="home-products-title"
      data-testid="home-popular"
    >
      <div className="content-container pb-16 pt-2 small:pb-24 small:pt-4">
        <div className="mb-5 flex items-end justify-between gap-4 small:mb-10">
          <div>
            <p className="eyebrow mb-2">{curated ? "Uitgelicht" : "Nieuw"}</p>
            <h2 id="home-products-title" className="text-h2 text-ink">
              {curated ? "Onze favorieten" : "Nieuw in het assortiment"}
            </h2>
          </div>
          <LocalizedClientLink
            href="/store"
            className="-mr-2 inline-flex min-h-tap shrink-0 items-center whitespace-nowrap rounded-field px-2 text-small font-semibold text-ink underline underline-offset-4 hover:text-gold-ink focus-visible:outline-none focus-visible:shadow-focus"
          >
            Bekijk alles
          </LocalizedClientLink>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 small:grid-cols-4 small:gap-x-6 small:gap-y-10">
          {picked.map((product) => (
            <li key={product.id}>
              <ProductPreview product={product} region={region} isFeatured />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
