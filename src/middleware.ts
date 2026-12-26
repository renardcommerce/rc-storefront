import { HttpTypes } from "@medusajs/types"
import { NextRequest, NextResponse } from "next/server"
import {
  CHOICE_COOKIE,
  CHOICE_MAX_AGE,
  MARKET_HEADER,
  marketFor,
  isConceptCode,
  marketForVisitor,
} from "@lib/i18n/markets"
import { headersActive, pageCsp } from "@lib/security-headers"
import { isReviewPage, reviewsOn } from "@lib/reviews"
import { headScriptHashes, newNonce } from "@lib/util/inline-scripts"
import {
  currentProductPath,
  shopifyRedirect,
  unmappedProductHandle,
} from "@lib/seo/shopify-redirects"

const BACKEND_URL = process.env.MEDUSA_BACKEND_URL
const PUBLISHABLE_API_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY
const DEFAULT_REGION = process.env.NEXT_PUBLIC_DEFAULT_REGION || "us"

// Staging safety net: block indexing on every response until commercial
// go-live is explicitly approved. Remove/flip this when going live.
const SITE_INDEXABLE = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true"

function withRobotsHeader(res: NextResponse) {
  if (!SITE_INDEXABLE) {
    res.headers.set("X-Robots-Tag", "noindex, nofollow")
  }
  return res
}

/**
 * Pagina doorlaten met een CSP die alleen voor dit verzoek geldt. Next leest de nonce uit de CSP
 * op het binnenkomende verzoek en zet hem op zijn eigen inline-scripts.
 */
async function renderPage(request: NextRequest) {
  const headers = new Headers(request.headers)
  // Voor de 404 buiten [countryCode]: die krijgt van Next geen params en weet anders de taal niet.
  headers.set(MARKET_HEADER, request.nextUrl.pathname.split("/")[1] ?? "")
  if (!headersActive()) {
    return withRobotsHeader(NextResponse.next({ request: { headers } }))
  }
  const csp = pageCsp(newNonce(), await headScriptHashes(), {
    reviews: reviewsOn() && isReviewPage(request.nextUrl.pathname),
  })
  headers.set("Content-Security-Policy", csp)
  const res = NextResponse.next({ request: { headers } })
  res.headers.set("Content-Security-Policy", csp)
  return withRobotsHeader(res)
}

const regionMapCache = {
  regionMap: new Map<string, HttpTypes.StoreRegion>(),
  regionMapUpdated: Date.now(),
}

async function getRegionMap(cacheId: string) {
  const { regionMap, regionMapUpdated } = regionMapCache

  if (!BACKEND_URL) {
    throw new Error(
      "Middleware.ts: Error fetching regions. Did you set up regions in your Medusa Admin and define a MEDUSA_BACKEND_URL environment variable? Note that the variable is no longer named NEXT_PUBLIC_MEDUSA_BACKEND_URL."
    )
  }

  if (
    !regionMap.keys().next().value ||
    regionMapUpdated < Date.now() - 3600 * 1000
  ) {
    // Fetch regions from Medusa. We can't use the JS client here because middleware is running on Edge and the client needs a Node environment.
    const { regions } = await fetch(`${BACKEND_URL}/store/regions`, {
      headers: {
        "x-publishable-api-key": PUBLISHABLE_API_KEY!,
      },
      next: {
        revalidate: 3600,
        tags: [`regions-${cacheId}`],
      },
      cache: "force-cache",
    }).then(async (response) => {
      const json = await response.json()

      if (!response.ok) {
        throw new Error(json.message)
      }

      return json
    })

    if (!regions?.length) {
      throw new Error(
        "No regions found. Please set up regions in your Medusa Admin."
      )
    }

    // Create a map of country codes to regions.
    regions.forEach((region: HttpTypes.StoreRegion) => {
      region.countries?.forEach((c) => {
        regionMapCache.regionMap.set(c.iso_2 ?? "", region)
      })
    })

    regionMapCache.regionMapUpdated = Date.now()
  }

  return regionMapCache.regionMap
}

/**
 * Fetches regions from Medusa and sets the region cookie.
 * @param request
 * @param response
 */
async function getCountryCode(
  request: NextRequest,
  regionMap: Map<string, HttpTypes.StoreRegion | number>
) {
  try {
    let countryCode

    const urlCountryCode = request.nextUrl.pathname.split("/")[1]?.toLowerCase()

    // Een taaladres (/fr, /en) hoort bij een land dat in Medusa bestaat.
    const market = marketFor(urlCountryCode)
    const visitor = marketForVisitor(
      request.cookies.get(CHOICE_COOKIE)?.value,
      request.headers.get("accept-language")
    )

    if (urlCountryCode && market && regionMap.has(market.country)) {
      countryCode = urlCountryCode
    } else if (urlCountryCode && regionMap.has(urlCountryCode)) {
      countryCode = urlCountryCode
    } else if (regionMap.has(visitor.country)) {
      // Adres zonder taal: openen in de eigen keuze, anders in de taal van het toestel.
      countryCode = visitor.code
    } else if (regionMap.has(DEFAULT_REGION)) {
      countryCode = DEFAULT_REGION
    } else if (regionMap.keys().next().value) {
      countryCode = regionMap.keys().next().value
    }

    return countryCode
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error(
        "Middleware.ts: Error getting the country code. Did you set up regions in your Medusa Admin and define a MEDUSA_BACKEND_URL environment variable? Note that the variable is no longer named NEXT_PUBLIC_MEDUSA_BACKEND_URL."
      )
    }
  }
}

/**
 * Staat er nu een product met deze handle in de shop? Alleen gebruikt voor oude paden zonder landcode.
 * Bij twijfel (backend traag of weg): false, dan geldt de categorie-redirect.
 */
async function productExists(handle: string): Promise<boolean> {
  if (!BACKEND_URL) return false
  try {
    const res = await fetch(
      `${BACKEND_URL}/store/products?handle=${encodeURIComponent(handle)}&fields=id&limit=1`,
      {
        headers: { "x-publishable-api-key": PUBLISHABLE_API_KEY! },
        next: { revalidate: 3600 },
        cache: "force-cache",
        signal: AbortSignal.timeout(3000),
      }
    )
    if (!res.ok) return false
    const { products } = await res.json()
    return Array.isArray(products) && products.length > 0
  } catch {
    return false
  }
}

/**
 * Middleware to handle region selection and onboarding status.
 */
export async function middleware(request: NextRequest) {
  // Oude Shopify-URL's (/products/…, /collections/…, /pages/…, /policies/…, /account, /cart):
  // direct 301 naar de nieuwe pagina, zonder query en zonder landredirect ertussen (geen keten).
  const legacy = shopifyRedirect(request.nextUrl.pathname)
  if (legacy) {
    const handle = unmappedProductHandle(request.nextUrl.pathname)
    const url = request.nextUrl.clone()
    url.pathname =
      handle && (await productExists(handle)) ? currentProductPath(handle) : legacy
    url.search = ""
    return withRobotsHeader(NextResponse.redirect(url, 301))
  }

  let redirectUrl = request.nextUrl.href

  let response = NextResponse.redirect(redirectUrl, 307)

  let cacheIdCookie = request.cookies.get("_medusa_cache_id")

  let cacheId = cacheIdCookie?.value || crypto.randomUUID()

  const regionMap = await getRegionMap(cacheId)

  const countryCode = regionMap && (await getCountryCode(request, regionMap))

  const urlHasCountryCode =
    countryCode && request.nextUrl.pathname.split("/")[1].includes(countryCode)

  // if one of the country codes is in the url and the cache id is set, return next
  if (urlHasCountryCode && cacheIdCookie) {
    return renderPage(request)
  }

  // if one of the country codes is in the url and the cache id is not set, set the cache id and render the page.
  // Niet redirecten naar dezelfde URL: een client die cookies niet bewaart (zoekmachine, link-preview,
  // monitoring) krijgt dan bij elk verzoek weer dezelfde redirect en komt nooit bij de pagina.
  if (urlHasCountryCode && !cacheIdCookie) {
    // Ook op het binnenkomende verzoek zetten, zodat server-componenten (getCacheTag) het id al in dit verzoek zien.
    request.cookies.set("_medusa_cache_id", cacheId)

    const next = await renderPage(request)

    next.cookies.set("_medusa_cache_id", cacheId, {
      maxAge: 60 * 60 * 24,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    })

    // Eigen taalkeuze verlengen: Safari bewaart een cookie uit de browser zelf maar 7 dagen.
    const choice = marketFor(request.cookies.get(CHOICE_COOKIE)?.value)
    if (choice) {
      next.cookies.set(CHOICE_COOKIE, choice.code, {
        maxAge: CHOICE_MAX_AGE,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      })
    }

    return next
  }

  // check if the url is a static asset
  if (request.nextUrl.pathname.includes(".")) {
    return withRobotsHeader(NextResponse.next())
  }

  // Een taal die niet live staat (/de): zelfde pagina in een taal die er wel is, tijdelijk (307).
  const [, first, ...rest] = request.nextUrl.pathname.split("/")
  const path = isConceptCode(first?.toLowerCase()) ? `/${rest.join("/")}` : request.nextUrl.pathname
  const redirectPath = path === "/" ? "" : path

  const queryString = request.nextUrl.search ? request.nextUrl.search : ""

  // If no country code is set, we redirect to the relevant region.
  if (!urlHasCountryCode && countryCode) {
    redirectUrl = `${request.nextUrl.origin}/${countryCode}${redirectPath}${queryString}`
    response = NextResponse.redirect(`${redirectUrl}`, 307)
    // Per bezoeker anders: niet bewaren voor een ander.
    response.headers.set("Vary", "Accept-Language, Cookie")
    response.headers.set("Cache-Control", "private, no-store")
  } else if (!urlHasCountryCode && !countryCode) {
    // Handle case where no valid country code exists (empty regions)
    return withRobotsHeader(
      new NextResponse(
        "No valid regions configured. Please set up regions with countries in your Medusa Admin.",
        { status: 500 }
      )
    )
  }

  return withRobotsHeader(response)
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|images|assets|png|svg|jpg|jpeg|gif|webp).*)",
  ],
}
