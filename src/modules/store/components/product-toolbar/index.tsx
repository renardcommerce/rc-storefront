"use client"

import { useT } from "@lib/i18n/use-t"
import type { MessageKey } from "@lib/i18n"
import { clx } from "@medusajs/ui"
import { ArrowDownUp, ChevronDown, X } from "lucide-react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { ReactNode, useTransition } from "react"

import {
  Facets,
  FILTER_KEYS,
  FilterKey,
  ProductFilters,
} from "@lib/util/product-filters"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

const SORT_OPTIONS: { value: SortOptions; label: MessageKey }[] = [
  { value: "created_at", label: "sort.newest" },
  { value: "price_asc", label: "sort.priceAsc" },
  { value: "price_desc", label: "sort.priceDesc" },
]

/** Alleen bij een zoekopdracht. */
const RELEVANCE: (typeof SORT_OPTIONS)[number] = { value: "relevance", label: "sort.relevance" }

const ALL_LABELS: Record<FilterKey, MessageKey> = {
  categorie: "filter.allCategorie",
  lengte: "filter.allLengte",
  aansluiting: "filter.allAansluiting",
}

// label: tekst in de keuzelijst (met aantal); short: tekst op de pil.
type Option = { value: string; label: string; short?: string }

// Pil met een onzichtbare native keuzelijst erover: op mobiel opent de
// systeemkiezer, op desktop de gewone lijst; toetsenbord en schermlezer
// gebruiken de echte <select>.
function SelectPill({
  label,
  value,
  options,
  onChange,
  highlight,
  showValue,
  icon,
  testId,
}: {
  label: string
  value: string
  options: Option[]
  onChange: (v: string) => void
  highlight: boolean
  showValue: boolean
  /** Met icoon: op mobiel alleen icoon + waarde (label blijft voor schermlezers). */
  icon?: ReactNode
  testId?: string
}) {
  const current = options.find((o) => o.value === value)
  return (
    <label
      className={clx(
        "relative inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full pl-4 pr-3 text-small font-medium ring-1 ring-inset transition-colors focus-within:shadow-focus",
        highlight
          ? "bg-ink text-paper ring-ink"
          : "bg-surface text-ink ring-line hover:ring-ink"
      )}
    >
      {icon}
      <span
        className={clx(
          showValue && (highlight ? "text-paper/70" : "text-muted"),
          !!icon && "sr-only small:not-sr-only"
        )}
      >
        {label}
        {showValue && ":"}
      </span>
      {showValue && current && (
        <span className="max-w-[10rem] truncate">
          {current.short ?? current.label}
        </span>
      )}
      <ChevronDown size={16} aria-hidden="true" className="shrink-0" />
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-full text-base opacity-0"
        data-testid={testId}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

/**
 * Sorteren + filters in één balk. Mobiel: één horizontaal scrollbare rij
 * (sorteren eerst). Desktop: filters links, sorteren rechts.
 * Een filter met minder dan 2 keuzes wordt niet getoond, behalve als hij
 * actief is (dan moet je hem kunnen uitzetten).
 */
export default function ProductToolbar({
  sortBy,
  facets,
  filters,
  hide = [],
  search = false,
  count,
}: {
  sortBy: SortOptions
  facets?: Facets
  filters?: ProductFilters
  hide?: FilterKey[]
  /** Lijst met zoekresultaten: dan kan er ook op relevantie gesorteerd worden. */
  search?: boolean
  count: number
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [pending, startTransition] = useTransition()
  const t = useT()


  const push = (update: (p: URLSearchParams) => void) => {
    const params = new URLSearchParams(searchParams)
    update(params)
    params.delete("page") // nieuwe keuze → terug naar pagina 1
    const qs = params.toString()
    startTransition(() =>
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
    )
  }

  const visible =
    facets && filters
      ? FILTER_KEYS.filter(
          (k) => !hide.includes(k) && (facets[k].length > 1 || !!filters[k])
        )
      : []
  const active = !!filters && visible.some((k) => !!filters[k])

  return (
    <div className="mb-6" data-testid="product-toolbar">
      <div
        className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] small:mx-0 small:flex-wrap small:overflow-visible small:px-0 [&::-webkit-scrollbar]:hidden"
        aria-busy={pending}
      >
        <div className="order-first small:order-last small:ml-auto">
          <SelectPill
            label={t("sort.label")}
            value={sortBy}
            options={(search ? [RELEVANCE, ...SORT_OPTIONS] : SORT_OPTIONS).map((o) => ({ ...o, label: t(o.label) }))}
            onChange={(v) => push((p) => p.set("sortBy", v))}
            highlight={false}
            showValue
            icon={
              <ArrowDownUp
                size={16}
                aria-hidden="true"
                className="shrink-0 text-muted small:hidden"
              />
            }
            testId="sort-select"
          />
        </div>
        {visible.map((k) => (
          <SelectPill
            key={k}
            label={t(`filter.${k}`)}
            value={filters?.[k] ?? ""}
            options={[
              { value: "", label: t(ALL_LABELS[k]) },
              ...facets![k].map((o) => ({
                value: o.value,
                label: `${o.label} (${o.count})`,
                short: o.label,
              })),
            ]}
            onChange={(v) => push((p) => (v ? p.set(k, v) : p.delete(k)))}
            highlight={!!filters?.[k]}
            showValue={!!filters?.[k]}
            testId={`filter-${k}`}
          />
        ))}
        {active && (
          <button
            type="button"
            onClick={() => push((p) => FILTER_KEYS.forEach((k) => p.delete(k)))}
            className="inline-flex h-11 shrink-0 items-center gap-1 rounded-full px-3 text-small font-medium text-ink underline underline-offset-4 hover:text-gold-ink focus-visible:outline-none focus-visible:shadow-focus"
            data-testid="filters-reset"
          >
            <X size={16} aria-hidden="true" />
            {t("filter.reset")}
          </button>
        )}
      </div>
      <p
        className={clx(
          "mt-3 text-small text-muted transition-opacity",
          pending && "opacity-50"
        )}
        data-testid="product-count"
        aria-live="polite"
      >
        {t(count === 1 ? "count.one" : "count.many", { aantal: count })}
      </p>
    </div>
  )
}
