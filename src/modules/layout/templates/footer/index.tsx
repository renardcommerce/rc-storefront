import { COMPANY } from "@lib/content/pages"
import { FREE_SHIPPING_TEXT } from "@lib/util/shipping"
import { listCategories } from "@lib/data/categories"
import Image from "next/image"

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
}: {
  title: string
  links: FooterLink[]
  testId?: string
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
    </ul>
  </div>
)

export default async function Footer() {
  const productCategories = await listCategories().catch(() => null)

  const categoryLinks: FooterLink[] = [
    { name: "Alle producten", href: "/store" },
    ...(productCategories ?? [])
      .filter((c) => !c.parent_category)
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
              {/* Origineel logo, onbewerkt (zelfde bestand als de header) */}
              <Image
                src="/rc-choice-logo.png"
                alt="RC Choice"
                width={1877}
                height={1967}
                sizes="54px"
                className="h-14 w-auto"
              />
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
            <LinkColumn title="Over RC Choice" links={legalLinks} />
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
