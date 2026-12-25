import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

/** Kop van de productpagina: categorie/collectie + productnaam. */
const ProductInfo = ({ product }: ProductInfoProps) => {
  const category = product.categories?.[0]
  return (
    <div id="product-info" className="flex flex-col gap-y-3">
      {category ? (
        <LocalizedClientLink
          href={`/categories/${category.handle}`}
          className="eyebrow -my-3.5 inline-flex min-h-tap min-w-tap items-center self-start hover:text-ink"
        >
          {category.name}
        </LocalizedClientLink>
      ) : (
        product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="eyebrow -my-3.5 inline-flex min-h-tap min-w-tap items-center self-start hover:text-ink"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )
      )}
      <h1
        className="text-[1.375rem] font-semibold leading-[1.25] tracking-[-0.01em] text-ink small:text-[1.75rem]"
        data-testid="product-title"
      >
        {product.title}
      </h1>
    </div>
  )
}

export default ProductInfo
