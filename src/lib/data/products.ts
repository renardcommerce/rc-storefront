"use server"

import { categoryName, localProduct } from "@lib/i18n/catalog"
import { getLang } from "@lib/i18n/server"
import { specValue } from "@lib/i18n/specs"
import { sdk } from "@lib/config"
import { fetchAllUnique, paginate } from "@lib/util/fetch-all"
import { searchProducts } from "@lib/util/product-search"
import { sortProducts } from "@lib/util/sort-products"
import { applyFilters, buildFacets, Facets, hasFilters, ProductFilters } from "@lib/util/product-filters"
import { HttpTypes } from "@medusajs/types"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { getAuthHeaders, getCacheOptions } from "./cookies"
import { getRegion, retrieveRegion } from "./regions"

/** Zoals Medusa ze geeft (Nederlands): voor filters en specificaties, die uit de titel lezen. */
const fetchProducts = async ({
  pageParam = 1,
  queryParams,
  countryCode,
  regionId,
}: {
  pageParam?: number
  queryParams?: HttpTypes.FindParams & HttpTypes.StoreProductListParams
  countryCode?: string
  regionId?: string
}): Promise<{
  response: { products: HttpTypes.StoreProduct[]; count: number }
  nextPage: number | null
  queryParams?: HttpTypes.FindParams & HttpTypes.StoreProductListParams
}> => {
  if (!countryCode && !regionId) {
    throw new Error("Landcode of regio-ID is verplicht")
  }

  const limit = queryParams?.limit || 12
  const _pageParam = Math.max(pageParam, 1)
  const offset = _pageParam === 1 ? 0 : (_pageParam - 1) * limit

  let region: HttpTypes.StoreRegion | undefined | null

  if (countryCode) {
    region = await getRegion(countryCode)
  } else {
    region = await retrieveRegion(regionId!)
  }

  if (!region) {
    return {
      response: { products: [], count: 0 },
      nextPage: null,
    }
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  const next = {
    revalidate: 300,
    ...(await getCacheOptions("products")),
  }

  return sdk.client
    .fetch<{ products: HttpTypes.StoreProduct[]; count: number }>(
      `/store/products`,
      {
        method: "GET",
        query: {
          limit,
          offset,
          region_id: region?.id,
          fields:
            "*variants.calculated_price,+variants.inventory_quantity,*variants.images,*images,+metadata,+tags,*categories,",
          ...queryParams,
        },
        headers,
        next,
        cache: "force-cache",
        // Time-out, en schakelt bovendien Next's request-memoization uit: anders
        // krijgt een nieuwe poging binnen dezelfde render de mislukte response terug.
        signal: AbortSignal.timeout(10_000),
      }
    )
    .then(({ products, count }) => {
      const nextPage = count > offset + limit ? pageParam + 1 : null

      return {
        response: {
          products,
          count,
        },
        nextPage: nextPage,
        queryParams,
      }
    })
}

/** Producten in de taal van dit verzoek. */
export const listProducts = async (args: Parameters<typeof fetchProducts>[0]): ReturnType<typeof fetchProducts> => {
  const result = await fetchProducts(args)
  const lang = getLang()
  if (lang === "nl") return result
  const products = result.response.products.map((p) => localProduct(p, lang))
  return { ...result, response: { ...result.response, products } }
}

const API_PAGE_SIZE = 100

/**
 * Productlijst met sortering + paginering.
 *
 * De store-API pagineert met offset en kan niet op berekende prijs sorteren. Pagineren met
 * offset op "-created_at" gaf bovendien dubbele en ontbrekende producten: veel producten hebben
 * dezelfde created_at, dus de volgorde kan per verzoek verschillen. Daarom worden voor elke
 * sortering alle producten van de lijst in één keer opgehaald (pagina's van 100, de rest
 * parallel, 5 min in de Next-fetchcache), op id ontdubbeld, deterministisch gesorteerd
 * (zie sortProducts: created_at aflopend, dan id) en daarna lokaal gepagineerd.
 *
 * Zoeken (`q`) gebeurt ook hier, over de Nederlandse titels: zie searchProducts.
 */
export const listProductsWithSort = async ({
  page = 1,
  queryParams,
  sortBy = "created_at",
  countryCode,
  filters,
}: {
  page?: number
  queryParams?: HttpTypes.FindParams & HttpTypes.StoreProductListParams
  sortBy?: SortOptions
  countryCode: string
  /** Winkelfilters (categorie/lengte/aansluiting); facetten komen dan mee terug. */
  filters?: ProductFilters
}): Promise<{
  response: { products: HttpTypes.StoreProduct[]; count: number }
  nextPage: number | null
  queryParams?: HttpTypes.FindParams & HttpTypes.StoreProductListParams
  facets?: Facets
  /** false: geen product had alle zoekwoorden; dit is het beste alternatief. */
  exact: boolean
}> => {
  const { q, ...listParams } = queryParams ?? {}
  const limit = queryParams?.limit || 12
  const safePage = Math.max(page, 1)

  const { products: all, count, complete } = await fetchAllUnique<HttpTypes.StoreProduct>(
    async (offset, size) => {
      const { response } = await fetchProducts({
        pageParam: Math.floor(offset / size) + 1,
        // vaste volgorde, zodat producten met dezelfde prijs stabiel blijven
        queryParams: { ...listParams, limit: size, order: "-created_at" },
        countryCode,
      })
      return { products: response.products, count: response.count }
    },
    API_PAGE_SIZE
  )

  if (!complete) {
    console.warn(
      `Productlijst onvolledig: ${all.length} van ${count} producten opgehaald`
    )
  }

  const { products, exact } = q ? searchProducts(all, q) : { products: all, exact: true }
  const facets = filters ? buildFacets(products, filters) : undefined
  const filtered = filters ? applyFilters(products, filters) : products
  // Bij zoeken of filteren telt de lijst zelf; anders het totaal van de API.
  const total = q || (filters && hasFilters(filters)) ? filtered.length : count
  const sorted = sortProducts(filtered, sortBy)
  const lang = getLang()
  const start = (safePage - 1) * limit

  return {
    response: {
      products: paginate(sorted, safePage, limit).map((p) => localProduct(p, lang)),
      count: total,
    },
    nextPage: total > start + limit ? safePage + 1 : null,
    queryParams,
    facets: facets && {
      ...facets,
      categorie: facets.categorie.map((o) => ({ ...o, label: categoryName(o.value, o.label, lang) })),
      lengte: facets.lengte.map((o) => ({ ...o, label: specValue(o.label, lang) })),
      aansluiting: facets.aansluiting.map((o) => ({ ...o, label: specValue(o.label, lang) })),
    },
    exact,
  }
}
