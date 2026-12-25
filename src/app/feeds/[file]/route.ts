// Google Merchant Center-feed: GET /feeds/google-nl.xml, google-be.xml en google-be-fr.xml.
// Inhoud en regels: zie buildGoogleFeed (src/lib/seo/google-feed.ts).
// De middleware laat paden met een punt ongemoeid, dus geen landredirect.
//
// - Indexering uit (NEXT_PUBLIC_SITE_INDEXABLE): een lege feed, zoals de sitemap.
// - Ophalen mislukt: 503 en geen lege feed. Een lege feed zou Google alle producten
//   laten verwijderen; bij een 503 houdt Merchant Center de vorige versie.

import { listCategories } from "@lib/data/categories"
import { listProducts } from "@lib/data/products"
import { countryOf } from "@lib/i18n/markets"
import { SITE_INDEXABLE } from "@lib/seo"
import { buildGoogleFeed, FeedProduct, GOOGLE_FEED_FILES } from "@lib/seo/google-feed"
import { getBaseURL } from "@lib/util/env"

export const dynamic = "force-dynamic"

const FIELDS = [
  "id",
  "title",
  "handle",
  "description",
  "thumbnail",
  "*images",
  "*categories",
  "*variants",
  "*variants.calculated_price",
  "+variants.inventory_quantity",
  "+variants.manage_inventory",
  "+variants.allow_backorder",
].join(",")

const HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=900",
  "X-Robots-Tag": "noindex",
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const { file } = await params
  const countryCode = GOOGLE_FEED_FILES[file]
  if (!countryCode) {
    return new Response("Not found", { status: 404 })
  }

  const base = getBaseURL()
  if (!SITE_INDEXABLE) {
    return new Response(buildGoogleFeed({ base, countryCode, products: [] }).xml, {
      headers: HEADERS,
    })
  }

  try {
    const products: FeedProduct[] = []
    let page: number | null = 1
    while (page) {
      const { response, nextPage } = await listProducts({
        pageParam: page,
        // Altijd de Nederlandse gegevens; buildGoogleFeed vertaalt en controleert of de vertaling nog klopt.
        countryCode: countryOf(countryCode),
        queryParams: { limit: 100, fields: FIELDS } as any,
      })
      products.push(...(response.products as unknown as FeedProduct[]))
      page = nextPage
    }
    if (!products.length) throw new Error("geen producten ontvangen")
    const categories = await listCategories().catch(() => [])

    const feed = buildGoogleFeed({
      base,
      countryCode,
      products,
      categories: (categories ?? []) as any,
    })
    if (feed.skipped.length) {
      console.warn(
        `Google-feed ${countryCode}: ${feed.skipped.length} niet opgenomen`,
        feed.skipped
      )
    }
    return new Response(feed.xml, { headers: HEADERS })
  } catch (e) {
    console.error(`Google-feed ${countryCode}: ophalen mislukt`, e)
    return new Response("Feed tijdelijk niet beschikbaar", {
      status: 503,
      headers: { "Retry-After": "600", "Cache-Control": "no-store" },
    })
  }
}
