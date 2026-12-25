import { getT } from "@lib/i18n/server"
import { levertijdTekst } from "@lib/util/levering"
import { getLang } from "@lib/i18n/server"
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_COST_TEXTS,
} from "@lib/util/shipping"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Clock, RotateCcw, Truck } from "lucide-react"

/** Levering & retour: alleen claims die elders in de shop ook staan. */
const DeliveryBlock = () => {
  const t = getT()

  const items = [
    {
      icon: Truck,
      title: t("usp.freeShipping", { bedrag: FREE_SHIPPING_THRESHOLD }),
      text: t("delivery.cost", { kosten: SHIPPING_COST_TEXTS[getLang()] }),
    },
    {
      icon: Clock,
      title: t("delivery.time", { tijd: levertijdTekst(undefined, getLang()) }),
      text: t("delivery.notice"),
    },
    {
      icon: RotateCcw,
      title: t("usp.returns"),
      text: null,
    },
  ]
  return (
    <section
      className="rounded-card bg-bone/60 p-4 small:p-5"
      data-testid="delivery-block"
      aria-label={t("delivery.label")}
    >
      <ul className="flex flex-col gap-y-3.5">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-inset ring-line">
              <Icon size={16} aria-hidden="true" />
            </span>
            <div className="text-small">
              <p className="font-semibold text-ink">{title}</p>
              {text ? (
                <p className="text-muted">{text}</p>
              ) : (
                <p className="text-muted">
                  {t("delivery.afterReceipt")}{" "}
                  <LocalizedClientLink
                    href="/content/retourneren"
                    className="font-semibold text-ink underline underline-offset-2 hover:text-gold-ink"
                  >
                    {t("delivery.returnTerms")}
                  </LocalizedClientLink>
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default DeliveryBlock
