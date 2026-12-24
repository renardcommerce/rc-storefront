import { getLang, getT } from "@lib/i18n/server"
import { ArrowRight } from "lucide-react"

import { homeIntro } from "@lib/content/home"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

// Korte intro met tekstlinks naar de hoofdcategorieën en hun subcategorieën.
// Staat onder de producten: wie wil kopen ziet eerst tegels en producten.
const Intro = () => {
  const t = getT()
  const intro = homeIntro(getLang())

  return (
    <section
      className="border-t border-line bg-bone"
      aria-labelledby="home-intro-title"
      data-testid="home-intro"
    >
      <div className="content-container flex flex-col gap-y-8 py-10 small:gap-y-10 small:py-16">
        <div className="max-w-2xl">
          <p className="eyebrow mb-2">{t("home.about")}</p>
          <h2 id="home-intro-title" className="text-h2 text-ink">
            {intro.heading}
          </h2>
          {intro.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-body text-muted">
              {p}
            </p>
          ))}
        </div>
        <ul className="grid gap-4 small:grid-cols-2 small:gap-6">
          {intro.groups.map((g) => (
            <li
              key={g.href}
              className="rounded-card bg-surface p-5 ring-1 ring-inset ring-line small:p-6"
            >
              <LocalizedClientLink
                href={g.href}
                className="group inline-flex min-h-tap items-center gap-2 rounded-field text-h3 text-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:shadow-focus"
                data-testid="home-intro-link"
              >
                {g.label}
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </LocalizedClientLink>
              <p className="mt-1 text-small text-muted">{g.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <LocalizedClientLink
                      href={l.href}
                      className="inline-flex min-h-tap items-center rounded-full bg-bone px-4 text-small font-medium text-ink transition-colors hover:bg-line focus-visible:outline-none focus-visible:shadow-focus"
                      data-testid="home-intro-link"
                    >
                      {l.label}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Intro
