import { Known } from "@modules/i18n/t"
import { getT, setMarket } from "@lib/i18n/server"
import { translatorFor } from "@lib/i18n"
import { Metadata } from "next"
import { notFound } from "next/navigation"

import { COMPANY } from "@lib/content/pages"
import { RETURN_COST_TEXT } from "@lib/content/returns"
import { listReturnReasons, retrieveReturnOrder } from "@lib/data/returns"
import { RETURN_WINDOW_DAYS } from "@lib/util/returns"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ReturnForm from "@modules/returns/components/return-form"

type Props = { params: Promise<{ id: string; countryCode: string }> }

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const t = translatorFor((await props.params).countryCode)
  return {
    title: t("return.register"),
    description: t("return.meta"),
  }
}

export default async function ReturnPage(props: Props) {
  setMarket((await props.params).countryCode)
  const t = getT()
  const { id, countryCode } = await props.params
  const ro = await retrieveReturnOrder(id)

  if (!ro) {
    notFound()
  }

  const reasons = ro.eligible ? await listReturnReasons() : []

  return (
    <div className="flex flex-col gap-y-4" data-testid="return-page">
      <div>
        <p className="eyebrow mb-2">{t("order.hash")}{ro.order.display_id}</p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">{t("return.register")}</h1>
      </div>

      {ro.eligible ? (
        <>
          <p className="text-sm text-grey-70">
            {t("return.choose")}{" "}
            {RETURN_WINDOW_DAYS} {t("return.daysAfter")} <Known text={RETURN_COST_TEXT} />
          </p>
          <ReturnForm order={ro.order} reasons={reasons} countryCode={countryCode} />
        </>
      ) : (
        <div className="rounded-large border border-grey-20 p-5" data-testid="return-not-eligible">
          <p className="font-semibold text-ink">{t("return.notPossible")}</p>
          <p className="mt-1 text-sm text-grey-70">
            {ro.deliveredAt || ro.shippedAt
              ? t("return.expired", { dagen: RETURN_WINDOW_DAYS })
              : t("return.noDate")}{" "}
            {t("return.contactVia")} {COMPANY.email}.
          </p>
        </div>
      )}

      <LocalizedClientLink
        href={`/account/orders/details/${id}`}
        className="w-fit text-sm text-grey-60 underline hover:text-ink"
      >
        {t("return.backToOrder")}
      </LocalizedClientLink>
    </div>
  )
}
