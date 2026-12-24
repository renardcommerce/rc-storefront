import { GUIDE_PRODUCTS } from "@lib/content/guides"
import { listProducts } from "@lib/data/products"
import { getT } from "@lib/i18n/server"
import { isProductOrderable } from "@lib/util/stock"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

/** Onder een koopgids: hooguit 3 producten die erbij horen en nu te bestellen zijn. */
export default async function GuideProducts({ slug, countryCode }: { slug: string; countryCode: string }) {
  const t = getT()
  const handles = GUIDE_PRODUCTS[slug]
  if (!handles) return null

  // Zonder backend blijft de gids gewoon leesbaar.
  const products = await listProducts({ countryCode, queryParams: { handle: handles, limit: handles.length } })
    .then(({ response }) => response.products.filter(isProductOrderable))
    .catch(() => [])
  const shown = products.sort((a, b) => handles.indexOf(a.handle!) - handles.indexOf(b.handle!))
  if (!shown.length) return null

  return (
    <nav aria-label={t("product.related")} className="mt-6 print:hidden" data-testid="guide-products">
      <p className="eyebrow mb-3">{t("product.related")}</p>
      <ul className="flex flex-col gap-y-1">
        {shown.map((p) => (
          <li key={p.id}>
            <LocalizedClientLink
              href={`/products/${p.handle}`}
              className="inline-flex min-h-tap items-center font-semibold text-ink underline underline-offset-4 hover:text-gold-ink focus-visible:outline-none focus-visible:shadow-focus"
            >
              {p.title}
            </LocalizedClientLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
