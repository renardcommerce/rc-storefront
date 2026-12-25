"use client"

import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react"
import { Check } from "lucide-react"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"

import {
  CHOICE_COOKIE,
  CHOICE_MAX_AGE,
  LANG_NAMES,
  langOf,
  languageChoices,
  switchMarketPath,
} from "@lib/i18n/markets"
import { useMarketCode, useT } from "@lib/i18n/use-t"
import Flag from "@modules/layout/components/flag"
import { navIconClass } from "@modules/layout/components/nav-styles"

// Onthoudt de keuze, zodat rcchoice.nl zonder taal de volgende keer in deze taal opent.
function remember(code: string) {
  const secure = location.protocol === "https:" ? "; secure" : ""
  document.cookie = `${CHOICE_COOKIE}=${code}; path=/; max-age=${CHOICE_MAX_AGE}; samesite=lax${secure}`
}

// Taalknop in de header, naast licht/donker. Zelfde pagina, andere taal.
// Bestaat er maar één taal (nu live), dan is de knop er niet.
export default function LanguageSwitcher() {
  const t = useT()
  const code = useMarketCode()
  const pathname = usePathname()
  const query = useSearchParams().toString()
  const choices = languageChoices(code)
  if (choices.length < 2) return null

  const lang = langOf(code)
  return (
    <Menu as="div" className="relative">
      <MenuButton
        className={navIconClass}
        title={t("lang.label")}
        data-testid="language-switcher"
      >
        <Flag lang={lang} />
        <span className="sr-only">
          {t("lang.label")}: {LANG_NAMES[lang]}
        </span>
        <span className="hidden small:inline">{lang.toUpperCase()}</span>
      </MenuButton>
      <MenuItems
        anchor={{ to: "bottom end", gap: 4 }}
        modal={false}
        className="z-[70] min-w-[11rem] rounded-card border border-line bg-surface p-1 shadow-card-hover focus:outline-none"
        data-testid="language-menu"
      >
        {choices.map((m) => (
          <MenuItem key={m.lang}>
            <Link
              href={`${switchMarketPath(pathname, code, m.code)}${query ? `?${query}` : ""}`}
              onClick={() => remember(m.code)}
              hrefLang={m.hreflang}
              lang={m.lang}
              aria-current={m.lang === lang ? "true" : undefined}
              className="flex min-h-tap items-center justify-between gap-3 rounded-field px-3 text-small font-medium text-ink data-[focus]:bg-bone"
            >
              <span className="flex items-center gap-3">
                <Flag lang={m.lang} />
                {LANG_NAMES[m.lang]}
              </span>
              {m.lang === lang && <Check size={18} aria-hidden="true" />}
            </Link>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  )
}
