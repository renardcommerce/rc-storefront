import { getLang, getT } from "@lib/i18n/server"
import {
  CategoryContent as Content,
  nameInSentence,
} from "@lib/content/categories"
import { ChevronDown } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

// Uitleg, vergelijkingstabel, FAQ en verwante links onder het productraster.
// Server-component zonder JavaScript: de FAQ gebruikt <details>.
export default function CategoryContent({
  name,
  content,
  guides = [],
}: {
  name: string
  content: Content
  /** Gepubliceerde koopgidsen bij deze categorie. */
  guides?: { slug: string; title: string }[]
}) {
  const t = getT()

  return (
    <section
      className="mt-12 border-t border-line pt-10 small:mt-16 small:pt-12"
      aria-label={t("category.more", { naam: name })}
      data-testid="category-content"
    >
      <div className="grid gap-x-16 gap-y-10 small:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex min-w-0 flex-col gap-y-3 text-muted">
          {content.sections.map((s, i) => (
            <div key={s.heading} className={i ? "mt-5" : undefined}>
              <h2 className="text-h3 text-ink">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-3">
                  {p}
                </p>
              ))}
              {s.items && (
                <ul className="mt-3 flex list-disc flex-col gap-y-1 pl-5 marker:text-muted">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {content.table && (
            // Op een telefoon schuift de tabel opzij: met tabIndex kan dat ook met het toetsenbord.
            <div
              role="region"
              aria-label={content.table.caption}
              tabIndex={0}
              className="mt-6 overflow-x-auto rounded-card ring-1 ring-inset ring-line focus-visible:outline-none focus-visible:shadow-focus"
            >
              <table className="w-full min-w-[28rem] border-collapse text-left text-small">
                <caption className="sr-only">{content.table.caption}</caption>
                <thead className="bg-bone text-ink">
                  <tr>
                    {content.table.head.map((h) => (
                      <th key={h} scope="col" className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {content.table.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) =>
                        i === 0 ? (
                          <th key={c} scope="row" className="px-4 py-3 font-semibold text-ink">
                            {c}
                          </th>
                        ) : (
                          <td key={`${i}-${c}`} className="px-4 py-3">
                            {c}
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h2 className="text-h3 text-ink">{t("category.faq", { naam: nameInSentence(name, getLang()) })}</h2>
          <div className="mt-4 divide-y divide-line rounded-card bg-surface ring-1 ring-inset ring-line">
            {content.faq.map((f) => (
              <details key={f.q} className="group px-5" data-testid="category-faq-item">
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
        </div>
      </div>

      {content.links.length > 0 && (
        <nav className="mt-10" aria-label={t("category.exploreOn", { naam: name })}>
          <p className="eyebrow mb-3">{t("category.explore")}</p>
          <ul className="flex flex-wrap gap-2">
            {content.links.map((l) => (
              <li key={l.href}>
                <LocalizedClientLink
                  href={l.href}
                  className="inline-flex min-h-tap items-center rounded-full bg-bone px-4 text-small font-medium text-ink transition-colors hover:bg-line focus-visible:outline-none focus-visible:shadow-focus"
                >
                  {l.label}
                </LocalizedClientLink>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {guides.length > 0 && (
        <nav className="mt-8" aria-label={t("category.guidesOn", { naam: name })} data-testid="category-guides">
          <p className="eyebrow mb-3">{t("category.guides")}</p>
          <ul className="flex flex-col gap-y-1">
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
      )}
    </section>
  )
}
