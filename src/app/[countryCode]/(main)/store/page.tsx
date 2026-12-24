import { translatorFor } from "@lib/i18n"
import { getT, setMarket } from "@lib/i18n/server"
import { Metadata } from "next"

import { resolvePageOrRedirect } from "@lib/data/pagination-redirect"
import { breadcrumbJsonLd, canonicalPath, seoPage, seoTitle, withSeo } from "@lib/seo"
import { hasFilters, parseFilters } from "@lib/util/product-filters"
import JsonLd from "@modules/seo/json-ld"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import StoreTemplate from "@modules/store/templates"


type Params = {
  searchParams: Promise<{
    sortBy?: SortOptions
    page?: string
    q?: string
    categorie?: string
    lengte?: string
    aansluiting?: string
  }>
  params: Promise<{
    countryCode: string
  }>
}



export async function generateMetadata(props: Params): Promise<Metadata> {
  const { countryCode } = await props.params
  const searchParams = await props.searchParams

  const t = translatorFor(countryCode)
  const base: Metadata = {
    title: t("nav.allProducts"),
    description: t("store.metaShort"),
  }
  return withSeo(base, () => {
    const q = searchParams.q?.trim().slice(0, 100)
    const page = seoPage(searchParams.page)
    const filtered = hasFilters(parseFilters(searchParams))
    return {
      title: seoTitle(q ? t("store.metaSearch", { q }) : t("nav.allProducts"), page),
      description: q
        ? t("store.metaSearchText", { q })
        : t("store.meta"),
      // sortering, filters en zoekterm horen niet in de canonical; zoek- en
      // filterresultaten niet indexeren (dunne/dubbele pagina's)
      alternates: { canonical: canonicalPath(`/${countryCode}/store`, q || filtered ? 1 : page) },
      ...(q || filtered ? { robots: { index: false, follow: true } } : {}),
    }
  })
}

export default async function StorePage(props: Params) {
  const params = await props.params
  setMarket(params.countryCode)
  const t = getT()
  const searchParams = await props.searchParams;
  const { sortBy } = searchParams
  const q = searchParams.q?.trim().slice(0, 100) || undefined
  const filters = parseFilters(searchParams)

  const page = await resolvePageOrRedirect({
    searchParams,
    basePath: `/${params.countryCode}/store`,
    countryCode: params.countryCode,
    filters: { q },
    // met winkelfilters klopt het API-totaal niet; de lijst toont dan zelf een lege staat
    skipCountCheck: hasFilters(filters),
  })

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: getT()("nav.home"), path: `/${params.countryCode}` },
          { name: t("nav.allProducts"), path: `/${params.countryCode}/store` },
        ])}
      />
      <StoreTemplate
        sortBy={sortBy}
        page={String(page)}
        q={q}
        countryCode={params.countryCode}
        filters={filters}
      />
    </>
  )
}
