import Image from "next/image"
import { ArrowRight, ChevronRight } from "lucide-react"

import { listCategories } from "@lib/data/categories"
import { listProducts } from "@lib/data/products"
import { getProductPhoto, hasProductPhoto } from "@lib/util/product-photo"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

// Eigen id plus alle onderliggende categorieën, zodat producten in een
// subcategorie ook meetellen.
const collectIds = (c: HttpTypes.StoreProductCategory): string[] => [
  c.id,
  ...(c.category_children ?? []).flatMap((child) =>
    collectIds(child as HttpTypes.StoreProductCategory)
  ),
]

export default async function Categories({
  region,
}: {
  region: HttpTypes.StoreRegion
}) {
  const all = await listCategories()
  const top = (all ?? []).filter((c) => !c.parent_category)

  if (!top.length) {
    return null
  }

  // Per categorie: aantal producten en een echte productfoto (eerste product
  // met foto). Zonder foto toont de tegel geen beeld, nooit een verzonnen foto.
  const info = await Promise.all(
    top.map((c) =>
      listProducts({
        regionId: region.id,
        queryParams: {
          category_id: collectIds(c),
          limit: 12,
          order: "-created_at",
          fields: "id,title,thumbnail,*images",
        },
      })
        .then(({ response }) => ({
          count: response.count as number | null,
          photo: (() => {
            const withPhoto = response.products.find(hasProductPhoto)
            return withPhoto ? getProductPhoto(withPhoto) : null
          })(),
        }))
        .catch(() => ({ count: null, photo: null }))
    )
  )

  return (
    <section className="bg-paper" aria-labelledby="home-categories-title">
      <div className="content-container py-10 small:py-20">
        <p className="eyebrow mb-2">Categorieën</p>
        <h2
          id="home-categories-title"
          className="mb-5 text-h2 text-ink small:mb-10"
        >
          Shop op categorie
        </h2>
        {/* Mobiel: compacte rijen met kleine foto. Vanaf small: tegels. */}
        <ul className="grid grid-cols-1 gap-3 xsmall:grid-cols-2 small:grid-cols-3 small:gap-6">
          {top.map((category, i) => {
            const { count, photo } = info[i]
            return (
              <li key={category.id}>
                <LocalizedClientLink
                  href={`/categories/${category.handle}`}
                  className="group grid h-full grid-cols-[5rem_1fr_auto] items-center gap-4 rounded-card bg-surface p-2 pr-4 ring-1 ring-inset ring-line transition-[box-shadow,ring-color] duration-200 hover:shadow-card-hover hover:ring-ink/20 focus-visible:outline-none focus-visible:shadow-focus small:flex small:flex-col small:items-stretch small:gap-0 small:overflow-hidden small:p-0"
                  data-testid="home-category"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-field bg-bone small:aspect-[4/3] small:rounded-none">
                    {photo && (
                      <Image
                        src={photo}
                        alt=""
                        fill
                        quality={60}
                        sizes="(max-width: 1024px) 80px, 460px"
                        className="object-contain object-center p-2 mix-blend-multiply transition-transform duration-500 group-hover:scale-105 small:p-8"
                      />
                    )}
                  </div>
                  <div className="min-w-0 small:flex small:items-end small:justify-between small:gap-4 small:p-6">
                    <div className="min-w-0">
                      <span className="block text-h3 text-ink small:text-xl">
                        {category.name}
                      </span>
                      {count !== null && (
                        <span className="mt-0.5 block text-small text-muted">
                          {count} {count === 1 ? "product" : "producten"}
                        </span>
                      )}
                    </div>
                    <span
                      className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-colors group-hover:bg-gold group-hover:text-ink small:flex"
                      aria-hidden="true"
                    >
                      <ArrowRight size={18} />
                    </span>
                  </div>
                  <ChevronRight
                    size={20}
                    className="text-muted small:hidden"
                    aria-hidden="true"
                  />
                </LocalizedClientLink>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
