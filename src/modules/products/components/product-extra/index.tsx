import { getT } from "@lib/i18n/server"
import { Check, ChevronDown, X } from "lucide-react"

import type { ProductText } from "@lib/content/product-texts"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

// Eigen tekst per product (src/lib/content/product-texts.ts): "geschikt voor"
// en veelgestelde vragen. Server-componenten zonder JavaScript.

export function ProductSuitableFor({ text }: { text: ProductText }) {
  const t = getT()

  return (
    <section data-testid="suitable-block" aria-labelledby="suitable-title">
      <h2 id="suitable-title" className="text-h3 text-ink">{t("product.suitable")}
      </h2>
      <ul className="mt-4 flex flex-col gap-y-2.5 text-small text-ink">
        {text.suitableFor.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Check
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-gold-ink"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {text.notFor.length > 0 && (
        <>
          <h3 className="mt-6 text-small font-semibold text-ink">
            {t("product.notSuitable")}
          </h3>
          <ul className="mt-3 flex flex-col gap-y-2.5 text-small text-muted">
            {text.notFor.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <X size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

export function ProductFaq({ text }: { text: ProductText }) {
  const t = getT()

  return (
    <section data-testid="product-faq" aria-labelledby="product-faq-title">
      <h2 id="product-faq-title" className="text-h3 text-ink">
        {t("product.faq")}
      </h2>
      <div className="mt-4 max-w-[68ch] divide-y divide-line rounded-card bg-surface ring-1 ring-inset ring-line">
        {text.faq.map((f) => (
          <details key={f.q} className="group px-5" data-testid="product-faq-item">
            <summary className="flex min-h-tap cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown
                size={18}
                aria-hidden="true"
                className="shrink-0 text-muted transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="pb-5 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/** Links naar de koopgidsen die bij dit product passen. */
export function ProductGuides({ guides }: { guides: { slug: string; title: string }[] }) {
  const t = getT()
  if (!guides.length) return null

  return (
    <nav className="mt-10" data-testid="product-guides" aria-labelledby="product-guides-title">
      <h2 id="product-guides-title" className="text-h3 text-ink">
        {t("category.guides")}
      </h2>
      <ul className="mt-3 flex flex-col gap-y-1">
        {guides.map((g) => (
          <li key={g.slug}>
            <LocalizedClientLink
              href={`/content/${g.slug}`}
              className="inline-flex min-h-tap items-center font-semibold text-ink underline underline-offset-4 hover:text-gold-ink focus-visible:outline-none focus-visible:shadow-focus"
            >
              {g.title}
            </LocalizedClientLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
