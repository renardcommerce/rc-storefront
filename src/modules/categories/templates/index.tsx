import { localTitles } from "@lib/content/local"
import { getLang, getT } from "@lib/i18n/server"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { stripBrand } from "@lib/util/brand"
import { ProductFilters } from "@lib/util/product-filters"
import { CategoryContent as Content } from "@lib/content/categories"
import { guidesForCategory } from "@lib/content/guides"
import CategoryContent from "@modules/categories/components/category-content"
import PageHeader from "@modules/store/components/page-header"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import { parseSort, SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

export default function CategoryTemplate({
  category,
  sortBy,
  page,
  countryCode,
  filters,
  content,
}: {
  category: HttpTypes.StoreProductCategory
  sortBy?: SortOptions
  page?: string
  countryCode: string
  filters?: ProductFilters
  /** Eigen tekst (intro, uitleg, FAQ); alleen op pagina 1 zonder filters. */
  content?: Content | null
}) {
  const pageNumber = page ? parseInt(page) : 1
  const t = getT()

  const sort = parseSort(sortBy, false)

  if (!category || !countryCode) notFound()

  const parents = [] as HttpTypes.StoreProductCategory[]

  const getParents = (category: HttpTypes.StoreProductCategory) => {
    if (category.parent_category) {
      parents.push(category.parent_category)
      getParents(category.parent_category)
    }
  }

  getParents(category)

  return (
    <div
      className="content-container py-6 small:py-12"
      data-testid="category-container"
    >
      <PageHeader
        eyebrow={
          parents.length ? parents.map((p) => p.name).join(" / ") : t("filter.categorie")
        }
        title={stripBrand(category.name)}
        titleTestId="category-page-title"
      >
        {(content?.intro || category.description) && (
          <p
            className="mt-3 max-w-2xl text-body text-muted"
            data-testid="category-intro"
          >
            {content?.intro || category.description}
          </p>
        )}
      </PageHeader>
      {category.category_children && category.category_children.length > 0 && (
        <ul className="-mx-gutter mb-5 flex gap-2 overflow-x-auto px-gutter [scrollbar-width:none] small:mx-0 small:mb-6 small:flex-wrap small:px-0 [&::-webkit-scrollbar]:hidden">
          {category.category_children.map((c) => (
            <li key={c.id} className="shrink-0">
              <LocalizedClientLink
                href={`/categories/${c.handle}`}
                className="inline-flex h-11 items-center rounded-full bg-bone px-4 text-small font-medium text-ink transition-colors hover:bg-line focus-visible:outline-none focus-visible:shadow-focus"
              >
                {c.name}
              </LocalizedClientLink>
            </li>
          ))}
        </ul>
      )}
      <Suspense
        fallback={
          <SkeletonProductGrid
            numberOfProducts={category.products?.length ?? 8}
          />
        }
      >
        <PaginatedProducts
          sortBy={sort}
          page={pageNumber}
          categoryId={category.id}
          countryCode={countryCode}
          filters={filters ?? {}}
          hideFilters={["categorie"]}
        />
      </Suspense>
      {content && (
        <CategoryContent
          name={stripBrand(category.name)}
          content={content}
          guides={localTitles(guidesForCategory(category.handle), getLang())}
        />
      )}
    </div>
  )
}
