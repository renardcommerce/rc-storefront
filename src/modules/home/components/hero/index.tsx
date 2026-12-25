import { getT } from "@lib/i18n/server"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

import { getProductPhoto } from "@lib/util/product-photo"
import { getProductPrice } from "@lib/util/get-product-price"
import { FREE_SHIPPING_THRESHOLD } from "@lib/util/shipping"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

// product: moet een product met foto zijn (zie listHomeProducts); zonder
// product toont de hero alleen tekst, geen leeg vlak.
// Telefoon: alleen titel en knop, zodat beloftes, categorieën en de eerste producten in één
// scherm passen (het product staat dan vooraan in het blok eronder, zie Popular).
// Vanaf 640 px een kleine productkaart, op desktop de grote productfoto rechts.
const Hero = ({ product }: { product?: HttpTypes.StoreProduct }) => {
  const t = getT()

  const photo = product ? getProductPhoto(product) : null
  const price = product ? getProductPrice({ product }).cheapestPrice : null

  return (
    <section className="rc-keep-light w-full overflow-hidden bg-ink text-paper">
      <div className="content-container grid items-center gap-8 py-6 min-[640px]:py-10 small:grid-cols-[1.1fr_0.9fr] small:gap-16 small:py-20">
        <div className="max-w-2xl">
          <p className="hidden text-eyebrow font-semibold uppercase tracking-[0.18em] text-gold min-[640px]:block">
            {t("home.heroEyebrow")}
          </p>
          <h1 className="text-h1 font-semibold leading-[1.1] tracking-tight min-[640px]:mt-3 min-[640px]:text-display min-[640px]:leading-[1.05] small:mt-4">
            {t("home.heroTitle1")}
            <br />
            {t("home.heroTitle2")}
          </h1>
          <p className="mt-2 max-w-xl text-small text-paper/75 min-[640px]:mt-4 min-[640px]:text-body small:mt-6 small:text-lg">
            {t("home.heroText")}
          </p>
          <div className="mt-4 flex flex-wrap min-[640px]:mt-6 items-center gap-x-6 gap-y-3 small:mt-8">
            <LocalizedClientLink
              href="/store"
              className="inline-flex min-h-[3rem] w-full items-center justify-center gap-2 min-[640px]:min-h-[3.25rem] min-[640px]:w-auto rounded-full bg-paper px-7 text-body font-semibold text-ink transition-colors duration-200 hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              data-testid="hero-cta"
            >
              {t("shop.viewAllProducts")}
              <ArrowRight size={18} aria-hidden="true" />
            </LocalizedClientLink>
            <span className="hidden text-small text-paper/75 min-[640px]:inline">
              {t("home.freeShipping", { bedrag: FREE_SHIPPING_THRESHOLD })}
            </span>
          </div>
        </div>

        {product && photo && (
          <LocalizedClientLink
            href={`/products/${product.handle}`}
            className="group hidden grid-cols-[5.5rem_1fr] min-[640px]:grid items-center gap-4 rounded-card bg-paper/[0.06] p-3 ring-1 ring-inset ring-paper/10 transition-colors hover:bg-paper/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold small:block small:w-full small:rounded-none small:bg-transparent small:p-0 small:ring-0 small:hover:bg-transparent"
            data-testid="hero-product"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-field bg-bone small:rounded-panel small:shadow-card">
              <Image
                src={photo}
                alt={product.title}
                fill
                priority
                quality={70}
                sizes="(max-width: 1023px) 88px, 560px"
                className="object-contain object-center p-2 mix-blend-multiply transition-transform duration-500 group-hover:scale-105 small:p-12"
              />
            </div>
            <div className="min-w-0 small:mt-4 small:flex small:items-center small:justify-between small:gap-4">
              <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-gold small:hidden">
                {t("home.featured")}
              </p>
              <p className="mt-1 line-clamp-3 text-small font-medium text-paper small:mt-0">
                {product.title}
              </p>
              {price && (
                <span className="mt-1 block shrink-0 text-body font-semibold text-gold small:mt-0">
                  {price.calculated_price}
                </span>
              )}
            </div>
          </LocalizedClientLink>
        )}
      </div>
    </section>
  )
}

export default Hero
