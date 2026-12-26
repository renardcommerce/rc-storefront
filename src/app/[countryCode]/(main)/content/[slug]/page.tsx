import { langOf } from "@lib/i18n/markets"
import DeliveryNotice from "@modules/layout/components/delivery-notice"
import { isLegalConcept, localPage, localTitles } from "@lib/content/local"
import { getLang, getT, setMarket } from "@lib/i18n/server"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { clx } from "@medusajs/ui"
import { ChevronDown } from "lucide-react"

import {
  CONCEPT_LABEL,
  CONTENT_PAGES,
  ContentBlock,
  SHOW_CONCEPT_LABEL,
} from "@lib/content/pages"
import { GUIDES, GUIDE_CONCEPT_LABEL, relatedGuides } from "@lib/content/guides"
import { breadcrumbJsonLd, withSeo } from "@lib/seo"
import { guideJsonLd } from "@lib/seo/guide-jsonld"
import { getBaseURL } from "@lib/util/env"
import JsonLd from "@modules/seo/json-ld"
import GuideProducts from "@modules/content/components/guide-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PrintButton from "@modules/common/components/print-button"
import { badgeClass, buttonClass } from "@modules/common/components/ui/styles"

type Props = {
  params: Promise<{ countryCode: string; slug: string }>
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, countryCode } = await props.params
  const page = localPage(slug, langOf(countryCode))

  // Niet alleen in de pagina zelf: anders raakt de 404-pagina zijn titel kwijt.
  if (!page) {
    notFound()
  }

  const current: Metadata = {
    title: `${page.title} | RC Choice`,
    description: page.description,
  }

  // Koopgids in concept: bereikbaar via de link, maar niet indexeren.
  if (GUIDES[slug]?.concept) {
    return { ...current, robots: { index: false, follow: false } }
  }

  return withSeo(current, () => ({
    alternates: { canonical: `/${countryCode}/content/${slug}` },
  }))
}

// E-mailadressen in lopende tekst klikbaar maken.
const EMAIL_RE = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g
const withLinks = (text: string) =>
  text.split(EMAIL_RE).map((part, i) =>
    i % 2 === 1 ? (
      <a
        key={i}
        href={`mailto:${part}`}
        className="break-words font-semibold text-ink underline underline-offset-4 hover:text-gold-ink"
      >
        {part}
      </a>
    ) : (
      part
    )
  )

const SERVICE = ["faq", "contact", "verzending", "retourneren"]
// Pagina die als formulier geprint kan worden (zonder header, footer en knoppen).
const PRINTABLE = "modelformulier-herroeping"
// Juridische pagina's: in een vertaling geldt bij verschil de Nederlandse tekst.
const LEGAL = ["algemene-voorwaarden", "privacybeleid", "retourneren", PRINTABLE]

type Section = { q: string; body: ContentBlock[] }

// FAQ: elke vraag (h) met de blokken eronder als uitklapbare vraag.
const toSections = (blocks: ContentBlock[]) => {
  const intro: ContentBlock[] = []
  const sections: Section[] = []
  for (const b of blocks) {
    if (b.type === "h") sections.push({ q: b.text, body: [] })
    else if (sections.length) sections[sections.length - 1].body.push(b)
    else intro.push(b)
  }
  return { intro, sections }
}

const Block = ({ block }: { block: ContentBlock }) => {
  if (block.type === "h") {
    return <h2 className="mt-6 text-h3 text-ink">{block.text}</h2>
  }
  if (block.type === "ul") {
    return (
      <ul className="flex list-disc flex-col gap-y-1 pl-5 marker:text-muted">
        {block.items.map((item, j) => (
          <li key={j}>{withLinks(item)}</li>
        ))}
      </ul>
    )
  }
  if (block.type === "print") {
    return <PrintButton text={block.text} />
  }
  if (block.type === "link") {
    return (
      <LocalizedClientLink
        href={block.href}
        className={buttonClass(
          block.variant ?? "primary",
          block.variant === "secondary" ? "md" : "lg",
          "w-full small:w-fit print:hidden"
        )}
        data-testid="content-link"
      >
        {block.text}
      </LocalizedClientLink>
    )
  }
  return <p>{withLinks(block.text)}</p>
}

export default async function ContentPage(props: Props) {
  const { slug, countryCode } = await props.params
  setMarket(countryCode)
  const t = getT()
  const lang = getLang()
  const page = localPage(slug, lang)

  if (!page) {
    notFound()
  }

  const isService = SERVICE.includes(slug)
  const guide = GUIDES[slug]
  const moreGuides = localTitles(relatedGuides(slug), lang)
  const faq = slug === "faq" ? toSections(page.blocks) : null

  return (
    <div
      className="content-container py-8 small:py-16"
      data-testid="content-page"
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t("nav.home"), path: `/${countryCode}` },
          { name: page.title, path: `/${countryCode}/content/${slug}` },
        ])}
      />
      {guide && !guide.concept && (
        <JsonLd data={guideJsonLd(slug, page, { url: `${getBaseURL()}/${countryCode}/content/${slug}`, lang })} />
      )}
      <div
        className={clx(
          "mx-auto flex max-w-2xl flex-col gap-y-4 text-body text-ink/90",
          slug === PRINTABLE && "print-sheet"
        )}
      >
        {(SHOW_CONCEPT_LABEL || guide?.concept || isLegalConcept(slug, lang)) && (
          <p
            className={badgeClass("gold", "w-fit")}
            data-testid="concept-label"
          >
            {guide?.concept ? GUIDE_CONCEPT_LABEL : CONCEPT_LABEL}
          </p>
        )}
        <div>
          <p className="eyebrow mb-2">
            {t(guide ? "content.guides" : isService ? "footer.service" : "content.legal")}
          </p>
          <h1 className="text-h1 text-ink">{page.title}</h1>
          {lang !== "nl" && LEGAL.includes(slug) && (
            <p className="mt-2 text-small text-muted" data-testid="dutch-prevails">
              {t("content.dutchPrevails")}
            </p>
          )}
        </div>
        {slug === "verzending" && <DeliveryNotice variant="box" />}
        {faq ? (
          <>
            {faq.intro.map((b, i) => (
              <Block key={i} block={b} />
            ))}
            <div className="mt-2 divide-y divide-line rounded-card bg-surface ring-1 ring-inset ring-line">
              {faq.sections.map((sec, i) => (
                <details key={i} className="group px-5" data-testid="faq-item">
                  <summary className="flex min-h-tap cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {sec.q}
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <div className="flex flex-col gap-y-3 pb-5 text-muted">
                    {sec.body.map((b, j) => (
                      <Block key={j} block={b} />
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </>
        ) : (
          page.blocks.map((b, i) => <Block key={i} block={b} />)
        )}
        {guide && !guide.concept && (
          <Suspense fallback={null}>
            <GuideProducts slug={slug} countryCode={countryCode} />
          </Suspense>
        )}
        {moreGuides.length > 0 && (
          <nav
            aria-label={t("content.moreGuides")}
            className="mt-10 border-t border-line pt-6 print:hidden"
            data-testid="guide-links"
          >
            <p className="eyebrow mb-3">
              {guide?.concept ? "Alle koopgidsen (concept)" : t("content.moreGuides")}
            </p>
            <ul className="flex flex-col gap-y-1">
              {moreGuides.map((g) => (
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
        )}
        <nav
          aria-label={t("content.navLabel")}
          className="mt-10 border-t border-line pt-6 print:hidden"
        >
          <p className="eyebrow mb-3">{t("content.moreInfo")}</p>
          <ul className="flex flex-wrap gap-2">
            {Object.entries(CONTENT_PAGES).map(([key, p]) => (
              <li key={key}>
                <LocalizedClientLink
                  href={`/content/${key}`}
                  aria-current={key === slug ? "page" : undefined}
                  className="inline-flex min-h-tap items-center rounded-full bg-bone px-4 text-small font-medium text-ink transition-colors hover:bg-line focus-visible:outline-none focus-visible:shadow-focus aria-[current=page]:bg-ink aria-[current=page]:text-paper"
                >
                  {localPage(key, lang)?.title ?? p.title}
                </LocalizedClientLink>
              </li>
            ))}
            <li>
              <LocalizedClientLink
                href="/herroepen"
                className="inline-flex min-h-tap items-center rounded-full bg-bone px-4 text-small font-medium text-ink transition-colors hover:bg-line focus-visible:outline-none focus-visible:shadow-focus"
              >
                {t("content.withdraw")}
              </LocalizedClientLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}
