import { MetadataRoute } from "next"

import { CONTENT_PAGES } from "@lib/content/pages"
import { publishedGuideSlugs } from "@lib/content/guides"
import { listCategories, listOrderableCategoryIds } from "@lib/data/categories"
import { listProducts } from "@lib/data/products"
import { SITE_INDEXABLE } from "@lib/seo"
import { buildSitemap } from "@lib/seo/sitemap"
import { getBaseURL } from "@lib/util/env"

// Sitemap staat pas aan bij livegang (NEXT_PUBLIC_SITE_INDEXABLE=true).
// Tot die tijd een lege sitemap, zodat staging niet geïndexeerd wordt.
// Inhoud: zie buildSitemap (alleen bestelbaar, NL en BE, met hreflang).
// De collectie "alle-producten" staat er bewust niet in: dubbel met /store.
export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!SITE_INDEXABLE) {
    return []
  }

  let categories: Awaited<ReturnType<typeof listCategories>> = []
  let orderableCategoryIds: Set<string> | null = null
  const products: Parameters<typeof buildSitemap>[0]["products"] = []

  try {
    ;[categories, orderableCategoryIds] = await Promise.all([
      listCategories(),
      listOrderableCategoryIds(),
    ])

    let page: number | null = 1
    while (page) {
      const { response, nextPage } = await listProducts({
        pageParam: page,
        countryCode: "nl",
        queryParams: {
          limit: 100,
          fields:
            "handle,updated_at,+variants.manage_inventory,+variants.allow_backorder,+variants.inventory_quantity",
        } as any,
      })
      products.push(...(response.products as any[]))
      page = nextPage
    }
  } catch (e) {
    console.error("Sitemap: kon producten/categorieën niet ophalen", e)
  }

  return buildSitemap({
    base: getBaseURL(),
    contentSlugs: [...Object.keys(CONTENT_PAGES), ...publishedGuideSlugs()],
    categories: categories ?? [],
    orderableCategoryIds,
    products,
  })
}
