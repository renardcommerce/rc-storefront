import { translatorFor } from "@lib/i18n"
import { getLang, getT, setMarket } from "@lib/i18n/server"
import { Metadata } from "next"

import {
  COMPANY,
  CONCEPT_LABEL,
  RETURN_ADDRESS,
  SHOW_CONCEPT_LABEL,
} from "@lib/content/pages"
import { LEGAL_CONCEPT } from "@lib/content/local"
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
  const t = translatorFor(countryCode)
  return withSeo(
    {
      title: t("herroep.metaTitle"),
      description:
        t("herroep.meta"),
    },
    () => ({ alternates: { canonical: `/${countryCode}/herroepen` } })
  )
}

const one = (v: unknown) => (typeof v === "string" ? v : "")

export default async function WithdrawalPage(props: Props) {
  setMarket((await props.params).countryCode)
  const t = getT()
  const sp = await props.searchParams
  const order = normalizeOrderNumber(one(sp.order)).slice(0, 30)
  // Ingelogd? Dan staat het e-mailadres al klaar (niet via de URL, dat houdt
  // persoonsgegevens uit links en logs).
  const customer = await retrieveCustomer().catch(() => null)
  const email = customer?.email ?? ""

  return (
    <div className="content-container py-8 small:py-16" data-testid="withdrawal-page">
      <div className="mx-auto flex max-w-2xl flex-col gap-y-5 text-body text-ink/90">
        {(SHOW_CONCEPT_LABEL || LEGAL_CONCEPT.includes(getLang())) && (
          <p className={badgeClass("gold", "w-fit")}>{CONCEPT_LABEL}</p>
        )}
        <div>
          <p className="eyebrow mb-2">{t("herroep.service")}</p>
          <h1 className="text-h1 text-ink">{t("herroep.title")}</h1>
          <p className="mt-2 text-muted">
            {t("herroep.intro")}
          </p>
        </div>

        <WithdrawalForm
          defaultOrder={order}
          defaultEmail={email}
          serviceEmail={COMPANY.email}
        />

        <section aria-labelledby="hoe-verder" className="mt-4 flex flex-col gap-y-3">
          <h2 id="hoe-verder" className="text-h3 text-ink">
            {t("herroep.next")}
          </h2>
          <ol className="flex list-decimal flex-col gap-y-1 pl-5 marker:text-muted">
            <li>
              {t("herroep.step1")}
            </li>
            <li>
              {t("herroep.step2")} {RETURN_ADDRESS}{t("herroep.step2b")}
            </li>
            <li>
              {t("herroep.step3")}
            </li>
          </ol>
          <p>
            {t("herroep.other")}{" "}
            <LocalizedClientLink
              href="/content/modelformulier-herroeping"
              className="font-semibold text-ink underline underline-offset-4 hover:text-gold-ink"
            >
              {t("herroep.model")}
            </LocalizedClientLink>
            {t("herroep.details")}{" "}
            <LocalizedClientLink
              href="/content/retourneren"
              className="font-semibold text-ink underline underline-offset-4 hover:text-gold-ink"
            >
              {t("link.returns2")}
            </LocalizedClientLink>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
