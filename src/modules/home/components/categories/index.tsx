import { homeIntro } from "@lib/content/home"
import { getLang, getT } from "@lib/i18n/server"
import Image from "next/image"
import { ArrowRight, ChevronRight } from "lucide-react"

import { listCategories, listOrderableCategoryIds } from "@lib/data/categories"
import { visibleTopCategories } from "@lib/util/menu-categories"
import { orderableFirst } from "@lib/util/stock"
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
  const t = getT()

  const [all, orderable] = await Promise.all([
    listCategories(),
    listOrderableCategoryIds(),
  ])
  // Alleen categorieën met minstens één bestelbaar product
  const top = visibleTopCategories(all ?? [], orderable)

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
          limit: 100, // ruim, zodat er een bestelbaar product met foto tussen zit
          order: "-created_at",
          fields:
            "id,title,handle,thumbnail,*images,+variants.manage_inventory,+variants.allow_backorder,+variants.inventory_quantity",
        },
      })
        .then(({ response }) => ({
          count: response.count as number | null,
          photo: (() => {
            // foto van een bestelbaar product als dat kan
            const withPhoto = orderableFirst(response.products).filter(
              hasProductPhoto
            )
            // liever een kabel dan een koppelstuk of adapter: dat zegt meer over de categorie
            const pick =
              withPhoto.find((p) => !/koppelstuk|splitter|adapter/.test(p.handle ?? "")) ??
              withPhoto[0]
            return pick ? getProductPhoto(pick) : null
          })(),
        }))
        .catch(() => ({ count: null, photo: null }))
    )
  )

  return (
    <section className="bg-paper" aria-labelledby="home-categories-title">
      <div className="content-container pb-8 pt-6 small:py-20">
        <p className="eyebrow mb-2 hidden small:block">{t("home.categories")}</p>
        <h2
          id="home-categories-title"
          className="mb-3 text-h2 text-ink small:mb-10"
        >
          {t("home.shopByCategory")}
        </h2>
        {/* Overal tegels; op de telefoon twee naast elkaar, met daaronder snelkoppelingen. */}
        {/* Kolommen volgen het aantal zichtbare categorieën (max. 3): geen leeg vak */}
        <ul
          className={
            top.length >= 3
              ? "grid grid-cols-2 gap-3 small:grid-cols-3 small:gap-6"
              : "grid grid-cols-2 gap-3 small:gap-6"
          }
        >
          {top.map((category, i) => {
            const { count, photo } = info[i]
            return (
              <li key={category.id}>
                <LocalizedClientLink
                  href={`/categories/${category.handle}`}
                  className="group flex h-full flex-col overflow-hidden rounded-card bg-surface ring-1 ring-inset ring-line transition-[box-shadow,ring-color] duration-200 hover:shadow-card-hover hover:ring-ink/20 focus-visible:outline-none focus-visible:shadow-focus"
                  data-testid="home-category"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-bone small:aspect-[4/3]">
                    {photo && (
                      <Image
                        src={photo}
                        alt=""
                        fill
                        quality={60}
                        sizes="(max-width: 1023px) 50vw, 460px"
                        className="object-contain object-center p-2 mix-blend-multiply transition-transform duration-500 group-hover:scale-105 small:p-8"
                      />
                    )}
                  </div>
                  <div className="flex min-w-0 grow items-center justify-between gap-2 p-3 small:items-end small:gap-4 small:p-6">
                    <div className="min-w-0">
                      <span className="block break-words text-[0.9375rem] font-semibold leading-tight text-ink min-[640px]:text-h3 small:text-xl">
                        {category.name}
                      </span>
                      {count !== null && (
                        <span className="mt-0.5 block text-small text-muted">
                          {t(count === 1 ? "count.one" : "count.many", { aantal: count })}
                        </span>
                      )}
                    </div>
                    <ChevronRight
                      size={18}
                      className="hidden shrink-0 text-muted min-[640px]:block small:hidden"
                      aria-hidden="true"
                    />
                    <span
                      className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-colors group-hover:bg-gold group-hover:text-ink small:flex"
                      aria-hidden="true"
                    >
                      <ArrowRight size={18} />
                    </span>
                  </div>
                </LocalizedClientLink>
              </li>
            )
          })}
        </ul>
        {/* Alleen op telefoon en tablet; op desktop staan deze links in het blok "Over RC Choice". */}
        <ul className="no-scrollbar -mx-gutter mt-3 flex gap-2 overflow-x-auto px-gutter small:hidden" aria-label={t("home.categories")}>
          {homeIntro(getLang()).groups.flatMap((g) => g.links).map((l) => (
            <li key={l.href} className="shrink-0">
              <LocalizedClientLink
                href={l.href}
                className="inline-flex min-h-tap items-center whitespace-nowrap rounded-full bg-bone px-4 text-small font-medium text-ink focus-visible:outline-none focus-visible:shadow-focus"
                data-testid="home-quick-link"
              >
                {l.label}
              </LocalizedClientLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
