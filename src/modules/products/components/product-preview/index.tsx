import { getT } from "@lib/i18n/server"
import { getHoverPhoto } from "@lib/util/product-photo"
import { getProductPrice } from "@lib/util/get-product-price"
import { isProductOrderable } from "@lib/util/stock"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  priority,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  /** Eerste rij van een raster: afbeelding direct laden. */
  priority?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })
  const orderable = isProductOrderable(product)
  const t = getT()


  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block rounded-card focus-visible:outline-none focus-visible:shadow-focus"
    >
      <div data-testid="product-wrapper">
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          size="square"
          isFeatured={isFeatured}
          priority={priority}
          hoverImage={getHoverPhoto(product)}
        />
        <div className="mt-3 px-0.5 small:mt-4">
          <p
            className="line-clamp-2 min-h-[2.75em] text-small font-medium leading-[1.375] text-ink group-hover:underline group-hover:underline-offset-4"
            data-testid="product-title"
          >
            {product.title}
          </p>
          <div className="mt-1.5 flex items-center gap-x-2">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
          {!orderable && (
            <p
              className="mt-1 text-small text-muted"
              data-testid="product-out-of-stock"
            >
              {t("product.outOfStock")}
            </p>
          )}
        </div>
      </div>
    </LocalizedClientLink>
  )
}
