import { getLang, getT, setMarket } from "@lib/i18n/server"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import { listProducts } from "@lib/data/products"
import { getRegion, listRegions } from "@lib/data/regions"
import ProductTemplate from "@modules/products/templates"
import { HttpTypes } from "@medusajs/types"
import { getBaseURL } from "@lib/util/env"
import { countryOf } from "@lib/i18n/markets"
import { breadcrumbJsonLd, Crumb, withSeo } from "@lib/seo"
import { productJsonLd } from "@lib/seo/product-jsonld"
import { productPageTitle } from "@lib/seo/product-title"
import { faqJsonLd } from "@lib/content/categories"
import { localProductText } from "@lib/content/local"
import JsonLd from "@modules/seo/json-ld"

type Props = {
  params: Promise<{ countryCode: string; handle: string }>
  searchParams: Promise<{ v_id?: string }>
}

export async function generateStaticParams() {
  try {
    const countryCodes = await listRegions().then((regions) =>
      regions?.map((r) => r.countries?.map((c) => c.iso_2)).flat()
    )

    if (!countryCodes) {
      return []
    }

    const promises = countryCodes.map(async (country) => {
      const { response } = await listProducts({
        countryCode: country,
        queryParams: { limit: 100, fields: "handle" },
      })

      return {
        country,
        products: response.products,
      }
    })

    const countryProducts = await Promise.all(promises)

    return countryProducts
      .flatMap((countryData) =>
        countryData.products.map((product) => ({
          countryCode: countryData.country,
          handle: product.handle,
        }))
      )
      .filter((param) => param.handle)
  } catch (error) {
    console.error(
      `Failed to generate static paths for product pages: ${
        error instanceof Error ? error.message : "Unknown error"
      }.`
    )
    return []
  }
}

function getImagesForVariant(
  product: HttpTypes.StoreProduct,
  selectedVariantId?: string
) {
  if (!selectedVariantId || !product.variants) {
    return product.images
  }

  const variant = product.variants!.find((v) => v.id === selectedVariantId)
  if (!variant || !variant.images?.length) {
    return product.images
  }

  const imageIdsMap = new Map(variant.images.map((i) => [i.id, true]))
  return product.images!.filter((i) => imageIdsMap.has(i.id))
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  setMarket(params.countryCode)
  const { handle } = params
  const region = await getRegion(params.countryCode)

  if (!region) {
    notFound()
  }

  const product = await listProducts({
    countryCode: params.countryCode,
    queryParams: { handle },
  }).then(({ response }) => response.products[0])

  if (!product) {
    notFound()
  }

  const description = metaDescription(product)

  // met SEO aan komen hreflang-varianten (nl-NL/nl-BE) mee via withSeo
  return withSeo({
    title: productPageTitle(product, getLang()),
    description,
    alternates: {
      canonical: `/${params.countryCode}/products/${handle}`,
    },
    openGraph: {
      title: `${product.title} | RC Choice`,
      description,
      images: product.thumbnail ? [product.thumbnail] : [],
    },
  }, () => ({}))
}

function metaDescription(product: HttpTypes.StoreProduct) {
  // Eigen tekst als die er is: anders krijgen kabels die alleen in lengte verschillen dezelfde description.
  const own = localProductText(product.handle, getLang())?.meta
  if (own) return own
  const text = (product.description || product.subtitle || product.title || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, " ")
    .trim()
  return text.length > 155 ? `${text.slice(0, 152).trimEnd()}...` : text
}

function productCrumbs(product: HttpTypes.StoreProduct, countryCode: string): Crumb[] {
  const crumbs: Crumb[] = [{ name: getT()("nav.home"), path: `/${countryCode}` }]
  const category = product.categories?.[0]
  if (category?.handle) {
    crumbs.push({
      name: category.name,
      path: `/${countryCode}/categories/${category.handle}`,
    })
  }
  crumbs.push({
    name: product.title,
    path: `/${countryCode}/products/${product.handle}`,
  })
  return crumbs
}

export default async function ProductPage(props: Props) {
  const params = await props.params
  setMarket(params.countryCode)
  const region = await getRegion(params.countryCode)
  const searchParams = await props.searchParams

  const selectedVariantId = searchParams.v_id

  if (!region) {
    notFound()
  }

  const pricedProduct = await listProducts({
    countryCode: params.countryCode,
    queryParams: { handle: params.handle },
  }).then(({ response }) => response.products[0])

  // eerst de 404-check: een onbekende handle gaf hier een 500 (images van undefined)
  if (!pricedProduct) {
    notFound()
  }

  const images = getImagesForVariant(pricedProduct, selectedVariantId) ?? []
  // FAQPage alleen waar de FAQ zichtbaar op de pagina staat.
  const faq = localProductText(pricedProduct.handle, getLang())?.faq

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            productJsonLd(pricedProduct, {
              url: `${getBaseURL()}/${params.countryCode}/products/${pricedProduct.handle}`,
              description: metaDescription(pricedProduct),
              countryCode: countryOf(params.countryCode),
              market: params.countryCode,
              baseUrl: getBaseURL(),
            })
          ).replace(/</g, "\\u003c"),
        }}
      />
      <JsonLd data={breadcrumbJsonLd(productCrumbs(pricedProduct, params.countryCode))} />
      {faq && <JsonLd data={faqJsonLd(faq)} />}
      <ProductTemplate
        product={pricedProduct}
        region={region}
        countryCode={params.countryCode}
        images={images}
      />
    </>
  )
}
