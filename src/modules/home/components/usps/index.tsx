import { Headset, LucideIcon, RotateCcw, Truck } from "lucide-react"

import { FREE_SHIPPING_THRESHOLD } from "@lib/util/shipping"

// Alleen claims die kloppen. Levertijd bewust niet genoemd tot die bekend is.
const usps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Truck,
    title: `Gratis verzending vanaf € ${FREE_SHIPPING_THRESHOLD}`,
    text: "Naar Nederland en België.",
  },
  {
    icon: RotateCcw,
    title: "14 dagen bedenktijd",
    text: "Niet tevreden? Herroep binnen 14 dagen.",
  },
  {
    icon: Headset,
    title: "Nederlandse klantenservice",
    text: "Vragen? Wij helpen je in het Nederlands.",
  },
]

// Compacte strip direct onder de hero: op mobiel één regel per belofte.
const Usps = () => {
  return (
    <section
      aria-label="Onze beloftes"
      className="border-b border-line bg-bone"
    >
      <ul className="content-container grid grid-cols-1 gap-y-3 py-5 small:grid-cols-3 small:gap-x-8 small:py-6">
        {usps.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3 small:items-start">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface ring-1 ring-inset ring-line">
              <Icon size={18} className="text-gold-ink" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-small font-semibold text-ink">{title}</p>
              <p className="hidden text-small text-muted small:block">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Usps
