import { getT } from "@lib/i18n/server"
import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import { parseSort, SortOptions } from "@modules/store/components/refinement-list/sort-products"

import { ProductFilters } from "@lib/util/product-filters"
import PageHeader from "@modules/store/components/page-header"
import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  q,
  countryCode,
  filters,
}: {
  sortBy?: SortOptions
  page?: string
  q?: string
  countryCode: string
  filters?: ProductFilters
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const t = getT()

  const sort = parseSort(sortBy, !!q)

  return (
    <div
      className="content-container py-8 small:py-12"
      data-testid="category-container"
    >
      <PageHeader
        eyebrow={t(q ? "store.results" : "store.range")}
        title={q ? t("store.resultsFor", { q }) : t("nav.allProducts")}
        titleTestId="store-page-title"
      />
      <Suspense fallback={<SkeletonProductGrid />}>
        <PaginatedProducts
          sortBy={sort}
          page={pageNumber}
          q={q}
          countryCode={countryCode}
          filters={filters ?? {}}
        />
      </Suspense>
    </div>
  )
}

export default StoreTemplate
