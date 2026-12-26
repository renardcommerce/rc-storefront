"use client"

import { Truck } from "lucide-react"

import { langOf } from "@lib/i18n/markets"
import { useMarketCode, useT } from "@lib/i18n/use-t"

/**
 * "Lieferung nur in die Niederlande und nach Belgien." Alleen op /de: wie Duits leest, woont vaak in Duitsland, en daar
 * leveren we niet. "bar": smalle balk bovenaan elke pagina en de checkout. "box": boven de verzendpagina.
 */
export default function DeliveryNotice({ variant = "bar" }: { variant?: "bar" | "box" }) {
  const t = useT()
  if (langOf(useMarketCode()) !== "de") return null
  const box = variant === "box"
  return (
    <div
      className={box ? "rounded-card bg-surface p-5 ring-1 ring-inset ring-line" : "border-b border-line bg-bone"}
      data-testid={`delivery-notice-${variant}`}
    >
      <p
        className={
          box
            ? "flex items-center gap-x-3 font-semibold text-ink"
            : "content-container flex items-center justify-center gap-x-2 py-2 text-center text-small font-medium text-ink max-[639px]:text-[0.75rem] max-[639px]:leading-5"
        }
      >
        <Truck size={box ? 22 : 15} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
        {box ? (
          t("delivery.onlyNlBe")
        ) : (
          <>
            <span className="min-[640px]:hidden">{t("delivery.onlyShort")}</span>
            <span className="hidden min-[640px]:inline">{t("delivery.onlyNlBe")}</span>
          </>
        )}
      </p>
    </div>
  )
}
