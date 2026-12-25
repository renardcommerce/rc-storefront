import { localCategory } from "@lib/i18n/catalog"
import { getLang } from "@lib/i18n/server"
import { sdk } from "@lib/config"
import { HttpTypes } from "@medusajs/types"
import { getCacheOptions } from "./cookies"
import { fetchAllUnique } from "@lib/util/fetch-all"
import { categoriesWithOrderable } from "@lib/util/menu-categories"

export const listCategories = async (query?: Record<string, any>) => {
  const next = {
    // Zonder deze regel ververst dit pas bij een nieuwe build, en Docker hergebruikt de vorige build als alleen docs veranderen.
    revalidate: 300,
    ...(await getCacheOptions("categories")),
  }

  const limit = query?.limit || 100

  return sdk.client
    .fetch<{ product_categories: HttpTypes.StoreProductCategory[] }>(
      "/store/product-categories",
      {
        query: {
          fields:
            // Geen *products: die maakten dit 4,5 MB (te groot voor de Next-cache).
            "*category_children, *parent_category",
          limit,
          ...query,
        },
        next,
        cache: "force-cache",
      }
    )
    .then(({ product_categories }) => product_categories.map((c) => localCategory(c, getLang())))
}

export const getCategoryByHandle = async (categoryHandle: string[]) => {
  const handle = `${categoryHandle.join("/")}`

  const next = {
    revalidate: 300,
    ...(await getCacheOptions("categories")),
  }

  return sdk.client
    .fetch<HttpTypes.StoreProductCategoryListResponse>(
      `/store/product-categories`,
      {
        query: {
          // Geen *products (100+ kB); de productlijst komt via listProducts.
          fields:
            "*category_children, *parent_category, *parent_category.parent_category",
          handle,
        },
        next,
        cache: "force-cache",
      }
    )
    .then(({ product_categories }) => localCategory(product_categories[0], getLang()))
}

/**
 * Id's van categorieën met minstens één bestelbaar product (voor het menu).
 * null als het ophalen mislukt: dan toont het menu alles.
 */
export const listOrderableCategoryIds =
  async (): Promise<Set<string> | null> => {
    const next = {
      revalidate: 300,
      ...(await getCacheOptions("products")),
    }
    try {
      const [all, { products }] = await Promise.all([
        listCategories(),
        fetchAllUnique<{ id: string } & Record<string, any>>(
          (offset, limit) =>
            sdk.client.fetch<{ products: any[]; count: number }>(
              `/store/products`,
              {
                query: {
                  offset,
                  limit,
                  order: "-created_at",
                  fields:
                    // Niet categories.id: Medusa laat dat los gevraagde veld vanaf 2.21 stil weg, dan is het menu leeg.
                    "id,*categories,+variants.manage_inventory,+variants.allow_backorder,+variants.inventory_quantity",
                },
                next,
                cache: "force-cache",
              }
            ),
          100
        ),
      ])
      return categoriesWithOrderable(
      all,
      products as Parameters<typeof categoriesWithOrderable>[1]
    )
    } catch (e) {
      console.warn(
        "Menu: bestelbare categorieën ophalen mislukt",
        (e as Error)?.message
      )
      return null
    }
  }
