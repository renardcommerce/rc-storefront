import { COMPANY } from "@lib/content/pages"
import { FREE_SHIPPING_TEXT } from "@lib/util/shipping"
import { listCategories, listOrderableCategoryIds } from "@lib/data/categories"
import { visibleTopCategories } from "@lib/util/menu-categories"
import RcLogo from "@modules/common/components/rc-logo"
import CookieSettingsLink from "@modules/analytics/components/cookie-settings-link"
import { gaMeasurementId } from "@lib/analytics/consent"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

const serviceLinks = [
  { name: "Veelgestelde vragen", href: "/content/faq" },
  { name: "Contact", href: "/content/contact" },
  { name: "Verzending & levering", href: "/content/verzending" },
  { name: "Retourneren & herroeping", href: "/content/retourneren" },
  { name: "Bestelling ontbinden", href: "/herroepen", testId: "footer-withdrawal-link" },
  { name: "Mijn account", href: "/account", testId: "footer-account-link" },
]

const legalLinks = [
  { name: "Algemene voorwaarden", href: "/content/algemene-voorwaarden" },
  { name: "Privacybeleid", href: "/content/privacybeleid" },
  { name: "Modelformulier herroeping", href: "/content/modelformulier-herroeping" },
]

// Links in de footer: op mobiel 44 px hoog (tikdoel), op desktop compact.
const linkClass =
  "inline-flex min-h-tap items-center rounded-field text-small text-muted underline-offset-4 " +
  "hover:text-ink hover:underline focus-visible:outline-none focus-visible:shadow-focus small:min-h-0 small:py-1"

type FooterLink = { name: string; href: string; testId?: string }

const LinkColumn = ({
  title,
  links,
  testId,
  extra,
}: {
  title: string
  links: FooterLink[]
  testId?: string
  extra?: React.ReactNode
}) => (
  <div className="flex min-w-0 flex-col gap-y-2 small:gap-y-3">
    <h2 className="eyebrow">{title}</h2>
    <ul className="flex flex-col small:gap-y-1" data-testid={testId}>
      {links.map((l) => (
        <li key={l.href}>
          <LocalizedClientLink
            className={linkClass}
            href={l.href}
            data-testid={l.testId}
          >
            {l.name}
          </LocalizedClientLink>
        </li>
      ))}
      {extra && <li>{extra}</li>}
    </ul>
  </div>
)

export default async function Footer() {
  const [productCategories, orderable] = await Promise.all([
    listCategories().catch(() => null),
    listOrderableCategoryIds(),
  ])

  const categoryLinks: FooterLink[] = [
    { name: "Alle producten", href: "/store" },
    ...visibleTopCategories(productCategories ?? [], orderable)
      .slice(0, 6)
      .map((c) => ({
        name: c.name,
        href: `/categories/${c.handle}`,
        testId: "category-link",
      })),
  ]

  return (
    <footer className="mt-8 w-full border-t border-line bg-bone">
      <div className="content-container flex w-full flex-col">
        <div className="grid grid-cols-1 gap-y-10 py-12 small:grid-cols-[minmax(0,1fr)_auto] small:gap-x-16 small:py-16">
          <div className="flex max-w-xs flex-col gap-y-3">
            <LocalizedClientLink
              href="/"
              className="-mx-1 self-start rounded-field px-1 focus-visible:outline-none focus-visible:shadow-focus"
              data-testid="footer-logo"
            >
              <RcLogo />
            </LocalizedClientLink>
            <p className="text-small text-muted">
              Kabels en adapters voor thuis en kantoor. {FREE_SHIPPING_TEXT}.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 xsmall:grid-cols-3 small:gap-x-16">
            <LinkColumn
              title="Winkel"
              links={categoryLinks}
              testId="footer-categories"
            />
            <LinkColumn title="Klantenservice" links={serviceLinks} />
            <LinkColumn
              title="Over RC Choice"
              links={legalLinks}
              extra={
                gaMeasurementId() ? (
                  <CookieSettingsLink className={`${linkClass} text-left`} />
                ) : null
              }
            />
          </div>
        </div>
        <div className="flex w-full flex-col gap-1 border-t border-line py-6 text-[0.75rem] text-muted">
          <p>
            © {new Date().getFullYear()} RC Choice, een merk van{" "}
            {COMPANY.legalName}. Alle prijzen incl. btw.
          </p>
          {/* Bedrijfsgegevens: enige bron is COMPANY in lib/content/pages.ts */}
          <address className="not-italic" data-testid="footer-company">
            {[
              COMPANY.address,
              COMPANY.email,
              COMPANY.phone,
              `KvK ${COMPANY.kvk}`,
              `Btw ${COMPANY.vat}`,
            ]
              .filter(Boolean)
              .join(" · ")}
          </address>
        </div>
      </div>
    </footer>
  )
}
