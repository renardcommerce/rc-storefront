import { getLang, getT } from "@lib/i18n/server"
import React, { Suspense } from "react"

import { clx } from "@medusajs/ui"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import DeliveryBlock from "@modules/products/components/delivery-block"
import ProductDescription from "@modules/products/components/product-description"
import ProductDetails from "@modules/products/components/product-details"
import {
  ProductFaq,
  ProductGuides,
  ProductSuitableFor,
} from "@modules/products/components/product-extra"
import { localProductText, localTitles } from "@lib/content/local"
import { guidesForProduct } from "@lib/content/guides"
import { sanitizeDescription } from "@lib/util/sanitize-description"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import ProductActionsWrapper from "./product-actions-wrapper"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[]
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
  images,
}) => {
  if (!product || !product.id) {
    return notFound()
  }
  const t = getT()


  // Eigen tekst (geschikt voor + FAQ) voor de producten die er een hebben.
  const text = localProductText(product.handle, getLang())

  return (
    <>
      <div
        className="content-container pt-3 pb-10 small:pt-10 small:pb-16"
        data-testid="product-container"
      >
        {/* Mobiel: foto's → titel → koopblok → levering. Desktop: galerij links, koopkolom rechts (sticky). */}
        <div className="grid grid-cols-1 gap-y-5 small:grid-cols-[minmax(0,1fr)_minmax(360px,440px)] small:gap-x-12 medium:gap-x-16">
          <div className="min-w-0 small:sticky small:top-36 small:self-start">
            <ImageGallery images={images} productTitle={product.title} />
          </div>
          <div className="flex flex-col gap-y-5 small:sticky small:top-36 small:self-start">
            <ProductInfo product={product} />
            <ProductOnboardingCta />
            <Suspense
              fallback={
                <ProductActions
                  disabled={true}
                  product={product}
                  region={region}
                />
              }
            >
              <ProductActionsWrapper id={product.id} region={region} />
            </Suspense>
            <DeliveryBlock />
          </div>
        </div>

        {/* Omschrijving + specificaties. Met eigen tekst erbij: mobiel
            omschrijving → specificaties → geschikt voor → FAQ; desktop links
            omschrijving en FAQ, rechts specificaties en geschikt voor.
            Zonder eigen tekst blijft het raster zoals het was. */}
        <div
          className={clx(
            "mt-12 grid grid-cols-1 gap-y-10 border-t border-line pt-10 small:mt-20 small:grid-cols-[minmax(0,1fr)_minmax(360px,440px)] small:gap-x-12 small:pt-14 medium:gap-x-16",
            text && "small:grid-rows-[auto_1fr]"
          )}
        >
          <section aria-labelledby="omschrijving-title" className="min-w-0">
            <h2 id="omschrijving-title" className="text-h3 text-ink">
              {t("product.about")}
            </h2>
            <div className="mt-4 max-w-[68ch]">
              <ProductDescription html={sanitizeDescription(product.description)} />
            </div>
          </section>
          <div
            className={clx(
              "flex min-w-0 flex-col gap-y-10",
              text && "small:col-start-2 small:row-span-2 small:row-start-1"
            )}
          >
            <ProductDetails product={product} />
            {text && <ProductSuitableFor text={text} />}
          </div>
          {text && (
            <div className="min-w-0 small:col-start-1 small:row-start-2">
              <ProductFaq text={text} />
              <ProductGuides guides={localTitles(guidesForProduct(product.handle), getLang())} />
            </div>
          )}
        </div>
      </div>
      <div
        className="content-container mb-16 small:mb-24"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </>
  )
}

export default ProductTemplate
