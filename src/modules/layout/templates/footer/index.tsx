import { COMPANY } from "@lib/content/pages"
import type { MessageKey } from "@lib/i18n"
import { FREE_SHIPPING_THRESHOLD } from "@lib/util/shipping"
import { listCategories, listOrderableCategoryIds } from "@lib/data/categories"
import { visibleTopCategories } from "@lib/util/menu-categories"
import RcLogo from "@modules/common/components/rc-logo"
import CookieSettingsLink from "@modules/analytics/components/cookie-settings-link"
import { gaMeasurementId } from "@lib/analytics/consent"

import T from "@modules/i18n/t"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const serviceLinks: FooterLink[] = [
  { k: "link.faq", href: "/content/faq" },
  { k: "link.contact", href: "/content/contact" },
  { k: "link.shipping", href: "/content/verzending" },
  { k: "link.returns", href: "/content/retourneren" },
  { k: "link.withdraw", href: "/herroepen", testId: "footer-withdrawal-link" },
  { k: "link.myAccount", href: "/account", testId: "footer-account-link" },
]

const legalLinks: FooterLink[] = [
  { k: "link.terms", href: "/content/algemene-voorwaarden" },
  { k: "link.privacy", href: "/content/privacybeleid" },
  { k: "link.withdrawalForm", href: "/content/modelformulier-herroeping" },
]

// Links in de footer: 44 px hoog (tikdoel) op telefoon en tablet, compact met een muis.
const linkClass =
  "inline-flex min-h-tap items-center rounded-field text-small text-muted underline-offset-4 " +
  "hover:text-ink hover:underline focus-visible:outline-none focus-visible:shadow-focus small:[@media(pointer:fine)]:min-h-0 small:[@media(pointer:fine)]:py-1"

/** `k` = vaste tekst (vertaald), `name` = naam uit Medusa. */
type FooterLink = { href: string; testId?: string } & ({ k: MessageKey; name?: never } | { name: string; k?: never })

const LinkColumn = ({
  title,
  links,
  testId,
  extra,
}: {
  title: MessageKey
  links: FooterLink[]
  testId?: string
  extra?: React.ReactNode
}) => (
  <div className="flex min-w-0 flex-col gap-y-2 small:gap-y-3">
    <h2 className="eyebrow max-[359px]:tracking-[0.08em]"><T k={title} /></h2>
    <ul className="flex flex-col small:gap-y-1" data-testid={testId}>
      {links.map((l) => (
        <li key={l.href}>
          <LocalizedClientLink
            className={linkClass}
            href={l.href}
            data-testid={l.testId}
          >
            {l.k ? <T k={l.k} /> : l.name}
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
    { k: "nav.allProducts", href: "/store" },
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
        <div className="grid grid-cols-1 gap-y-10 py-12 small:grid-cols-[minmax(11rem,1fr)_auto] small:gap-x-10 medium:gap-x-16 small:py-16">
          <div className="flex max-w-xs flex-col gap-y-3">
            <LocalizedClientLink
              href="/"
              className="-mx-1 self-start rounded-field px-1 focus-visible:outline-none focus-visible:shadow-focus"
              data-testid="footer-logo"
            >
              <RcLogo />
            </LocalizedClientLink>
            <p className="text-small text-muted">
              <T k="footer.tagline" />{" "}
              <T k="nav.freeShipping" vars={{ bedrag: FREE_SHIPPING_THRESHOLD }} />.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 xsmall:grid-cols-3 small:gap-x-8 medium:gap-x-16">
            <LinkColumn
              title="menu.shop"
              links={categoryLinks}
              testId="footer-categories"
            />
            <LinkColumn title="footer.service" links={serviceLinks} />
            <LinkColumn
              title="footer.about"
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
            © {new Date().getFullYear()}{" "}
            <T k="footer.brandOf" />{" "}
            <a
              href={`${COMPANY.website}/`}
              className="rounded-field underline underline-offset-4 hover:text-ink focus-visible:outline-none focus-visible:shadow-focus"
              data-testid="footer-company-link"
            >
              {COMPANY.legalName}
            </a>
            . <T k="footer.prices" />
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
