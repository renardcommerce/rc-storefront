import { LEVERTIJD } from "@lib/content/pages"
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_COST_TEXT,
} from "@lib/util/shipping"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Clock, RotateCcw, Truck } from "lucide-react"

/** Levering & retour: alleen claims die elders in de shop ook staan. */
const DeliveryBlock = () => {
  const items = [
    {
      icon: Truck,
      title: `Gratis verzending vanaf € ${FREE_SHIPPING_THRESHOLD}`,
      text: `Daaronder ${SHIPPING_COST_TEXT}. Naar Nederland en België.`,
    },
    {
      icon: Clock,
      title: `Levertijd ${LEVERTIJD}`,
      text: "Je krijgt bericht zodra je pakket onderweg is.",
    },
    {
      icon: RotateCcw,
      title: "14 dagen bedenktijd",
      text: null,
    },
  ]
  return (
    <section
      className="rounded-card bg-bone/60 p-4 small:p-5"
      data-testid="delivery-block"
      aria-label="Levering en retour"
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
                  Na ontvangst.{" "}
                  <LocalizedClientLink
                    href="/content/retourneren"
                    className="font-semibold text-ink underline underline-offset-2 hover:text-gold-ink"
                  >
                    Retourvoorwaarden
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
