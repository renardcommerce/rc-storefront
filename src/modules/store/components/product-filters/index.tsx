"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"

import {
  Facets,
  FILTER_KEYS,
  FILTER_LABELS,
  FilterKey,
  ProductFilters,
} from "@lib/util/product-filters"

// Keuzelijsten werken op mobiel (native picker) en desktop gelijk; geen extra
// inklappaneel nodig. Een filter met minder dan 2 keuzes wordt niet getoond,
// behalve als hij actief is (dan moet je hem kunnen uitzetten).
export default function ProductFilterBar({
  facets,
  filters,
}: {
  facets: Facets
  filters: ProductFilters
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const push = (update: (p: URLSearchParams) => void) => {
    const params = new URLSearchParams(searchParams)
    update(params)
    params.delete("page") // nieuw filter → terug naar pagina 1
    const qs = params.toString()
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  const setFilter = (key: FilterKey, value: string) =>
    push((p) => (value ? p.set(key, value) : p.delete(key)))

  const visible = FILTER_KEYS.filter(
    (k) => facets[k].length > 1 || !!filters[k]
  )
  const active = FILTER_KEYS.some((k) => !!filters[k])

  if (!visible.length) return null

  return (
    <div
      className="mb-6 flex flex-col gap-3 small:flex-row small:flex-wrap small:items-end"
      data-testid="product-filters"
    >
      {visible.map((k) => (
        <label key={k} className="flex flex-col gap-1 text-sm small:w-52">
          <span className="font-medium text-ink">{FILTER_LABELS[k]}</span>
          <select
            className="h-11 w-full rounded-base border border-grey-20 bg-white px-3 text-ink"
            value={filters[k] ?? ""}
            onChange={(e) => setFilter(k, e.target.value)}
            data-testid={`filter-${k}`}
          >
            <option value="">Alle</option>
            {facets[k].map((o) => (
              <option key={o.value} value={o.value}>
                {o.label} ({o.count})
              </option>
            ))}
          </select>
        </label>
      ))}
      {active && (
        <button
          type="button"
          onClick={() => push((p) => FILTER_KEYS.forEach((k) => p.delete(k)))}
          className="h-11 self-start rounded-circle px-4 text-sm font-medium text-ink underline underline-offset-4 small:self-end"
          data-testid="filters-reset"
        >
          Filters wissen
        </button>
      )}
    </div>
  )
}
