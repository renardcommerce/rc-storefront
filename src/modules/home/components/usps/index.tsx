import { getT } from "@lib/i18n/server"
import type { Translate } from "@lib/i18n"
import { Headset, LucideIcon, RotateCcw, Truck } from "lucide-react"

import { FREE_SHIPPING_THRESHOLD } from "@lib/util/shipping"

// Alleen claims die kloppen. Levertijd bewust niet genoemd tot die bekend is.
const usps = (t: Translate): { icon: LucideIcon; title: string; text: string }[] => [
  {
    icon: Truck,
    title: t("usp.freeShipping", { bedrag: FREE_SHIPPING_THRESHOLD }),
    text: t("usp.toCountries"),
  },
  {
    icon: RotateCcw,
    title: t("usp.returns"),
    text: t("usp.returnsText"),
  },
  {
    icon: Headset,
    title: t("usp.service"),
    text: t("usp.serviceText"),
  },
]

// Compacte strip direct onder de hero: op mobiel drie beloftes naast elkaar, vanaf 1024 px met uitleg.
const Usps = () => {
  const t = getT()
  return (
    <section
      aria-label={t("usp.label")}
      className="border-b border-line bg-bone"
    >
      <ul className="content-container grid grid-cols-3 gap-x-3 py-4 small:gap-x-8 small:py-6">
        {usps(t).map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col items-center gap-1.5 text-center small:flex-row small:items-start small:gap-3 small:text-left">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface ring-1 ring-inset ring-line">
              <Icon size={18} className="text-gold-ink" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-balance text-[0.75rem] font-semibold leading-tight text-ink min-[640px]:text-small">{title}</p>
              <p className="hidden text-small text-muted small:block">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Usps
