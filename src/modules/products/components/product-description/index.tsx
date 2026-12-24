"use client"

import { useT } from "@lib/i18n/use-t"
import { ChevronDown } from "lucide-react"
import { useEffect, useRef, useState } from "react"

/**
 * Productomschrijving met "Lees meer": lange teksten (tot ~7.000 tekens)
 * duwen de pagina niet meer weg. De volledige tekst staat altijd in de HTML.
 */
export default function ProductDescription({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const t = useT()

  const [open, setOpen] = useState(false)
  const [needsToggle, setNeedsToggle] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (el) setNeedsToggle(el.scrollHeight > el.clientHeight + 24)
  }, [html])

  return (
    <div>
      <div
        id="product-description"
        ref={ref}
        className={[
          "product-description relative text-body text-ink/90",
          !open && needsToggle ? "max-h-[22rem] overflow-hidden" : "",
        ].join(" ")}
        data-testid="product-description"
      >
        <div dangerouslySetInnerHTML={{ __html: html }} />
        {!open && needsToggle && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent"
            aria-hidden="true"
          />
        )}
      </div>
      {needsToggle && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="product-description"
          className="mt-3 inline-flex min-h-tap items-center gap-1.5 text-small font-semibold text-ink underline underline-offset-4 hover:text-gold-ink"
        >
          {t(open ? "product.readLess" : "product.readMore")}
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={open ? "rotate-180 transition-transform" : "transition-transform"}
          />
        </button>
      )}
    </div>
  )
}
