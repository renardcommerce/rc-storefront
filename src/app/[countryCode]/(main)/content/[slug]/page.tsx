import { Metadata } from "next"
import { notFound } from "next/navigation"

import { ChevronDown } from "lucide-react"

import {
  CONCEPT_LABEL,
  CONTENT_PAGES,
  ContentBlock,
  SHOW_CONCEPT_LABEL,
} from "@lib/content/pages"
import { withSeo } from "@lib/seo"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { badgeClass, buttonClass } from "@modules/common/components/ui/styles"

type Props = {
  params: Promise<{ countryCode: string; slug: string }>
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, countryCode } = await props.params
  const page = CONTENT_PAGES[slug]

  if (!page) {
    return {}
  }

  const current: Metadata = {
    title: `${page.title} | RC Choice`,
    description: page.description,
  }

  return withSeo(current, () => ({
    alternates: { canonical: `/${countryCode}/content/${slug}` },
  }))
}

// E-mailadressen in lopende tekst klikbaar maken.
const EMAIL_RE = /([w.+-]+@[w-]+.[w.]+)/g
const withLinks = (text: string) =>
  text.split(EMAIL_RE).map((part, i) =>
    i % 2 === 1 ? (
      <a
        key={i}
        href={`mailto:${part}`}
        className="break-all font-semibold text-ink underline underline-offset-4 hover:text-gold-ink"
      >
        {part}
      </a>
    ) : (
      part
    )
  )

const SERVICE = ["faq", "contact", "verzending", "retourneren"]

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
  if (block.type === "link") {
    return (
      <LocalizedClientLink
        href={block.href}
        className={buttonClass("primary", "lg", "w-fit")}
        data-testid="content-link"
      >
        {block.text}
      </LocalizedClientLink>
    )
  }
  return <p>{withLinks(block.text)}</p>
}

export default async function ContentPage(props: Props) {
  const { slug } = await props.params
  const page = CONTENT_PAGES[slug]

  if (!page) {
    notFound()
  }

  const isService = SERVICE.includes(slug)
  const faq = slug === "faq" ? toSections(page.blocks) : null

  return (
    <div
      className="content-container py-8 small:py-16"
      data-testid="content-page"
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-y-4 text-body text-ink/90">
        {SHOW_CONCEPT_LABEL && (
          <p
            className={badgeClass("gold", "w-fit")}
            data-testid="concept-label"
          >
            {CONCEPT_LABEL}
          </p>
        )}
        <div>
          <p className="eyebrow mb-2">
            {isService ? "Klantenservice" : "Juridisch"}
          </p>
          <h1 className="text-h1 text-ink">{page.title}</h1>
        </div>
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
        <nav
          aria-label="Klantenservice en juridisch"
          className="mt-10 border-t border-line pt-6"
        >
          <p className="eyebrow mb-3">Meer informatie</p>
          <ul className="flex flex-wrap gap-2">
            {Object.entries(CONTENT_PAGES).map(([key, p]) => (
              <li key={key}>
                <LocalizedClientLink
                  href={`/content/${key}`}
                  aria-current={key === slug ? "page" : undefined}
                  className="inline-flex min-h-tap items-center rounded-full bg-bone px-4 text-small font-medium text-ink transition-colors hover:bg-line focus-visible:outline-none focus-visible:shadow-focus aria-[current=page]:bg-ink aria-[current=page]:text-paper"
                >
                  {p.title}
                </LocalizedClientLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
