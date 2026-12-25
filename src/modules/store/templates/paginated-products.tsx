import { getT } from "@lib/i18n/server"
import { listProductsWithSort } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { PRODUCTS_PER_PAGE } from "@lib/util/pagination"
import {
  Facets,
  FilterKey,
  hasFilters,
  ProductFilters,
} from "@lib/util/product-filters"
import { retryOnce } from "@lib/util/retry-once"
import ProductPreview from "@modules/products/components/product-preview"
import RetryButton from "@modules/store/components/retry-button"
import ProductToolbar from "@modules/store/components/product-toolbar"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Pagination } from "@modules/store/components/pagination"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

const PRODUCT_LIMIT = PRODUCTS_PER_PAGE

type PaginatedProductsParams = {
  limit: number
  collection_id?: string[]
  category_id?: string[]
  id?: string[]
  q?: string
  order?: string
}

export default async function PaginatedProducts({
  sortBy,
  page,
  collectionId,
  categoryId,
  productsIds,
  q,
  countryCode,
  filters,
  hideFilters,
}: {
  sortBy?: SortOptions
  page: number
  collectionId?: string
  categoryId?: string
  productsIds?: string[]
  q?: string
  countryCode: string
  /** Alleen meegeven waar filters horen (winkel, categorie); toont dan de filters. */
  filters?: ProductFilters
  /** Filters die op deze pagina geen zin hebben (bv. categorie op een categoriepagina). */
  hideFilters?: FilterKey[]
}) {
  const t = getT()

  const queryParams: PaginatedProductsParams = {
    limit: PRODUCTS_PER_PAGE,
  }

  if (collectionId) {
    queryParams["collection_id"] = [collectionId]
  }

  if (categoryId) {
    queryParams["category_id"] = [categoryId]
  }

  if (productsIds) {
    queryParams["id"] = productsIds
  }

  if (q) {
    queryParams["q"] = q
  }

  let region
  let products
  let count
  let facets: Facets | undefined
  let exact = true

  try {
    // één nieuwe poging bij 502/503/504 of netwerkfout
    region = await retryOnce(() => getRegion(countryCode))

    if (!region) {
      return null
    }

    const {
      response: { products: list, count: total },
      facets: f,
      exact: e,
    } = await retryOnce(() =>
      listProductsWithSort({ page, queryParams, sortBy, countryCode, filters })
    )
    products = list
    count = total
    facets = f
    exact = e
  } catch (error) {
    console.error("Producten ophalen mislukt na 2 pogingen:", error)
    return (
      <div
        className="rounded-card bg-surface p-6 ring-1 ring-inset ring-line small:p-8"
        role="alert"
        data-testid="products-error"
      >
        <p className="font-semibold text-ink">
          {t("store.loadError")}
        </p>
        <p className="mt-1 text-muted">
          {t("store.loadErrorText")}
        </p>
        <RetryButton />
      </div>
    )
  }

  const totalPages = Math.ceil(count / PRODUCT_LIMIT)

  const toolbar = (
    <ProductToolbar
      sortBy={sortBy ?? "created_at"}
      facets={filters ? facets : undefined}
      filters={filters}
      hide={hideFilters}
      search={!!q}
      count={count}
    />
  )

  if (q && !products.length && !(filters && hasFilters(filters))) {
    return (
      <div
        className="rounded-card bg-bone p-6 small:p-8"
        data-testid="no-results"
      >
        <p className="font-semibold text-ink">
          {t("store.noResults", { q })}
        </p>
        <p className="mt-1 text-muted">
          {t("store.noResultsText")}
        </p>
        <LocalizedClientLink
          href="/store"
          className="mt-4 inline-flex min-h-tap items-center text-small font-semibold text-ink underline underline-offset-4"
        >
          {t("shop.viewAllProducts")}
        </LocalizedClientLink>
      </div>
    )
  }

  if (filters && hasFilters(filters) && !products.length) {
    return (
      <>
        {toolbar}
        <p
          className="rounded-card bg-bone p-6 text-muted"
          data-testid="no-filter-results"
        >
          {t("store.noFilterResults")}
        </p>
      </>
    )
  }

  return (
    <>
      {q && !exact && (
        <p
          className="mb-6 rounded-card bg-bone p-4 text-ink"
          data-testid="search-close-match"
        >
          {t("store.closeMatch", { q })}
        </p>
      )}
      {toolbar}
      <ul
        className="grid w-full grid-cols-2 gap-x-4 gap-y-8 small:grid-cols-3 small:gap-x-6 small:gap-y-10 medium:grid-cols-4"
        data-testid="products-list"
      >
        {products.map((p, i) => {
          return (
            <li key={p.id}>
              {/* eerste rij (2 mobiel, 4 desktop) direct laden: snellere LCP */}
              <ProductPreview product={p} region={region} priority={i < 4} />
            </li>
          )
        })}
      </ul>
      {totalPages > 1 && (
        <Pagination
          data-testid="product-pagination"
          page={page}
          totalPages={totalPages}
        />
      )}
    </>
  )
}
