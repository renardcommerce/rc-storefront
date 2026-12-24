import { translatorFor } from "@lib/i18n"
import { setMarket } from "@lib/i18n/server"
import { Metadata } from "next"

import Categories from "@modules/home/components/categories"
import Hero from "@modules/home/components/hero"
import Intro from "@modules/home/components/intro"
import Popular from "@modules/home/components/popular"
import Usps from "@modules/home/components/usps"
import { listHomeProducts } from "@lib/data/home"
import { getRegion } from "@lib/data/regions"
import { withSeo } from "@lib/seo"
import { organizationJsonLd, websiteJsonLd } from "@lib/seo/organization-jsonld"
import { getBaseURL } from "@lib/util/env"
import JsonLd from "@modules/seo/json-ld"



export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const { countryCode } = await props.params
  const t = translatorFor(countryCode)
  const base: Metadata = {
    title: t("home.metaTitle"),
    description: t("home.metaDescription"),
  }
  return withSeo(base, () => ({
    alternates: { canonical: `/${countryCode}` },
  }))
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params
  setMarket(countryCode)

  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  const { products, curated } = await listHomeProducts(region).catch(() => ({
    products: [] as Awaited<ReturnType<typeof listHomeProducts>>["products"],
    curated: false,
  }))

  return (
    <>
      <JsonLd data={organizationJsonLd(getBaseURL())} />
      <JsonLd data={websiteJsonLd(getBaseURL())} />
      <Hero product={products[0]} />
      <Usps />
      <Categories region={region} />
      <Popular products={products.slice(1)} region={region} curated={curated} />
      <Intro />
    </>
  )
}
