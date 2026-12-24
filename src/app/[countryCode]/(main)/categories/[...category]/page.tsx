import { localCategoryContent } from "@lib/content/local"
import { getLang, getT, setMarket } from "@lib/i18n/server"
import { Metadata } from "next"
import { notFound } from "next/navigation"

import { resolvePageOrRedirect } from "@lib/data/pagination-redirect"
import { stripBrand, titleWithBrand } from "@lib/util/brand"
import { getCategoryByHandle, listCategories } from "@lib/data/categories"
import { withAncestors } from "@lib/util/category-parents"
import { faqJsonLd } from "@lib/content/categories"
import { listRegions } from "@lib/data/regions"
import {
  breadcrumbJsonLd,
  canonicalPath,
  metaText,
  seoPage,
  seoTitle,
  withSeo,
} from "@lib/seo"
import JsonLd from "@modules/seo/json-ld"
import { StoreRegion } from "@medusajs/types"
import CategoryTemplate from "@modules/categories/templates"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import {
  hasFilters,
  parseFilters,
  ProductFilters,
} from "@lib/util/product-filters"

// Op een categoriepagina is "categorie" als filter zinloos; lengte en
// aansluiting wel.
const categoryFilters = (
  sp: Record<string, string | undefined>
): ProductFilters => {
  const { categorie: _skip, ...rest } = parseFilters(sp)
  return rest
}

type Props = {
  params: Promise<{ category: string[]; countryCode: string }>
  searchParams: Promise<{
    sortBy?: SortOptions
    page?: string
    lengte?: string
    aansluiting?: string
  }>
}

export async function generateStaticParams() {
  try {
    const product_categories = await listCategories()
    if (!product_categories) {
      return []
    }
    const countryCodes = await listRegions().then((regions: StoreRegion[]) =>
      regions?.map((r) => r.countries?.map((c) => c.iso_2)).flat()
    )
    const categoryHandles = product_categories.map(
      (category: any) => category.handle
    )
    const staticParams = countryCodes
      ?.map((countryCode: string | undefined) =>
        categoryHandles.map((handle: any) => ({
          countryCode,
          category: [handle],
        }))
      )
      .flat()
    return staticParams
  } catch (error) {
    return []
  }
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  setMarket(params.countryCode)
  const t = getT()
  const searchParams = await props.searchParams

  try {
    const productCategory = await getCategoryByHandle(params.category)

    const name = stripBrand(productCategory.name)
    const title = titleWithBrand(name)

    const intro = localCategoryContent(productCategory.handle, getLang())?.intro
    const description =
      productCategory.description ||
      intro ||
      t("category.meta", { naam: name })

    const filtered = hasFilters(categoryFilters(searchParams))
    const seoPageNr = filtered ? 1 : seoPage(searchParams.page)

    const current: Metadata = {
      title,
      description,
      ...(filtered ? { robots: { index: false, follow: true } } : {}),
      alternates: {
        // Volledig pad met landcode ("/nl/categories/usb-kabels"); eerder stond hier alleen de handle.
        canonical: canonicalPath(
          `/${params.countryCode}/categories/${params.category.join("/")}`,
          seoPageNr
        ),
      },
    }

    return withSeo(current, () => ({
      title: seoTitle(name, seoPage(searchParams.page)),
      ...(filtered ? { robots: { index: false, follow: true } } : {}),
      description: metaText(
        productCategory.description || intro,
        t("category.meta", { naam: name })
      ),
      alternates: {
        canonical: canonicalPath(
          `/${params.countryCode}/categories/${params.category.join("/")}`,
          seoPageNr
        ),
      },
    }))
  } catch (error) {
    notFound()
  }
}

export default async function CategoryPage(props: Props) {
  const searchParams = await props.searchParams
  const params = await props.params
  setMarket(params.countryCode)
  const { sortBy } = searchParams
  const filters = categoryFilters(searchParams)

  const fetchedCategory = await getCategoryByHandle(params.category)

  if (!fetchedCategory) {
    notFound()
  }

  // De API geeft maar één ouder; vul de keten aan voor het kruimelpad.
  const productCategory = withAncestors(
    fetchedCategory,
    (await listCategories().catch(() => null)) ?? []
  )

  const page = await resolvePageOrRedirect({
    searchParams,
    basePath: `/${params.countryCode}/categories/${params.category.join("/")}`,
    countryCode: params.countryCode,
    filters: { category_id: [productCategory.id] },
    // met filters klopt het API-totaal niet; de lijst toont dan zelf een lege staat
    skipCountCheck: hasFilters(filters),
  })

  // Eigen tekst en FAQ alleen op de eerste pagina zonder filters: de
  // vervolgpagina's en gefilterde lijsten blijven kale productlijsten.
  const content =
    page === 1 && !hasFilters(filters)
      ? localCategoryContent(productCategory.handle, getLang())
      : null

  // Kruimelpad met de bovenliggende categorieën (Home > Netwerkkabels > CAT6).
  const parentCrumbs: { name: string; path: string }[] = []
  for (let p = productCategory.parent_category; p; p = p.parent_category) {
    parentCrumbs.unshift({
      name: stripBrand(p.name),
      path: `/${params.countryCode}/categories/${p.handle}`,
    })
  }

  return (
    <>
      {content && <JsonLd data={faqJsonLd(content.faq)} />}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: getT()("nav.home"), path: `/${params.countryCode}` },
          ...parentCrumbs,
          {
            name: stripBrand(productCategory.name),
            path: `/${params.countryCode}/categories/${params.category.join(
              "/"
            )}`,
          },
        ])}
      />
      <CategoryTemplate
        category={productCategory}
        sortBy={sortBy}
        page={String(page)}
        countryCode={params.countryCode}
        filters={filters}
        content={content}
      />
    </>
  )
}
