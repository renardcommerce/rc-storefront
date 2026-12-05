import { Metadata } from "next"

import {
  COMPANY,
  CONCEPT_LABEL,
  RETURN_ADDRESS,
  SHOW_CONCEPT_LABEL,
} from "@lib/content/pages"
import { retrieveCustomer } from "@lib/data/customer"
import { withSeo } from "@lib/seo"
import { normalizeOrderNumber } from "@lib/util/withdrawal"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { badgeClass } from "@modules/common/components/ui/styles"
import WithdrawalForm from "@modules/withdrawal/components/withdrawal-form"

type Props = {
  params: Promise<{ countryCode: string }>
  searchParams: Promise<{ order?: string }>
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { countryCode } = await props.params
  return withSeo(
    {
      title: "Overeenkomst ontbinden (herroepen) | RC Choice",
      description:
        "Binnen 14 dagen van je aankoop af? Ontbind je bestelling hier online met je bestelnummer en e-mailadres.",
    },
    () => ({ alternates: { canonical: `/${countryCode}/herroepen` } })
  )
}

const one = (v: unknown) => (typeof v === "string" ? v : "")

export default async function WithdrawalPage(props: Props) {
  const sp = await props.searchParams
  const order = normalizeOrderNumber(one(sp.order)).slice(0, 30)
  // Ingelogd? Dan staat het e-mailadres al klaar (niet via de URL, dat houdt
  // persoonsgegevens uit links en logs).
  const customer = await retrieveCustomer().catch(() => null)
  const email = customer?.email ?? ""

  return (
    <div className="content-container py-8 small:py-16" data-testid="withdrawal-page">
      <div className="mx-auto flex max-w-2xl flex-col gap-y-5 text-body text-ink/90">
        {SHOW_CONCEPT_LABEL && (
          <p className={badgeClass("gold", "w-fit")}>{CONCEPT_LABEL}</p>
        )}
        <div>
          <p className="eyebrow mb-2">Klantenservice</p>
          <h1 className="text-h1 text-ink">Bestelling ontbinden</h1>
          <p className="mt-2 text-muted">
            Ook wel herroepen: je maakt gebruik van je wettelijke bedenktijd
            van 14 dagen.
          </p>
        </div>

        <WithdrawalForm
          defaultOrder={order}
          defaultEmail={email}
          serviceEmail={COMPANY.email}
        />

        <section aria-labelledby="hoe-verder" className="mt-4 flex flex-col gap-y-3">
          <h2 id="hoe-verder" className="text-h3 text-ink">
            Zo gaat het verder
          </h2>
          <ol className="flex list-decimal flex-col gap-y-1 pl-5 marker:text-muted">
            <li>
              Je ontvangt direct een ontvangstbevestiging per e-mail, met de
              datum en tijd van je verzoek.
            </li>
            <li>
              Stuur het product binnen 14 dagen terug naar {RETURN_ADDRESS}.
              Vermeld je bestelnummer in of op het pakket. De kosten van het
              terugsturen zijn voor jouw rekening.
            </li>
            <li>
              We betalen het aankoopbedrag, inclusief de kosten voor
              standaardverzending, binnen 14 dagen nadat we je ontbinding
              hebben ontvangen terug. We mogen wachten tot we het product
              terug hebben of je hebt aangetoond dat je het hebt teruggestuurd.
            </li>
          </ol>
          <p>
            Liever per e-mail of post? Dat kan ook, eventueel met het{" "}
            <LocalizedClientLink
              href="/content/modelformulier-herroeping"
              className="font-semibold text-ink underline underline-offset-4 hover:text-gold-ink"
            >
              modelformulier voor herroeping
            </LocalizedClientLink>
            . Alle details staan op{" "}
            <LocalizedClientLink
              href="/content/retourneren"
              className="font-semibold text-ink underline underline-offset-4 hover:text-gold-ink"
            >
              Retourneren &amp; herroeping
            </LocalizedClientLink>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
