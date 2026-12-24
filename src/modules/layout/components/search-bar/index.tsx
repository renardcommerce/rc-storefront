"use client"

import { Search } from "lucide-react"
import { useParams, useSearchParams } from "next/navigation"

import { useT } from "@lib/i18n/use-t"

// Vaste zoekbalk in de header. Gewone GET-form naar /store?q=..., werkt dus ook zonder JS.
const SearchBar = ({ className }: { className?: string }) => {
  const { countryCode } = useParams<{ countryCode?: string }>()
  const searchParams = useSearchParams()
  const t = useT()

  return (
    <form
      role="search"
      action={countryCode ? `/${countryCode}/store` : "/store"}
      method="get"
      className={className}
      data-testid="nav-search-form"
    >
      <label htmlFor="nav-search" className="sr-only">
        {t("search.label")}
      </label>
      <div className="relative">
        <Search
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          id="nav-search"
          type="search"
          name="q"
          enterKeyHint="search"
          defaultValue={searchParams.get("q") ?? ""}
          placeholder={t("search.placeholder")}
          autoComplete="off"
          // 16 px op mobiel: iOS zoomt anders in bij focus
          className="h-11 w-full rounded-full border border-line bg-bone/60 pl-11 pr-4 text-base text-ink transition-colors placeholder:text-muted hover:border-ink/30 focus:border-ink focus:bg-surface focus:outline-none small:text-small"
          data-testid="nav-search-input"
        />
      </div>
    </form>
  )
}

export default SearchBar
