import { frSpaces } from "./spaces"
import { langOf, Lang } from "./markets"
import { en } from "./messages/en"
import type { de } from "./messages/de"
import { fr } from "./messages/fr"
import { MessageKey, Messages, nl } from "./messages/nl"

// Duits staat nog niet live. In een productiebuild zonder NEXT_PUBLIC_LANG_PREVIEW valt deze regel weg, zodat
// bezoekers de Duitse teksten niet meeladen. Gaat Duits live: gewoon importeren zoals fr en en (test in i18n.test.ts).
const DE: Partial<Messages> =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_LANG_PREVIEW
    ? (require("./messages/de") as { de: typeof de }).de
    : {}

const DICTS: Record<Lang, Partial<Messages>> = { nl, fr, en, de: DE }

export type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string

/** Vertaler voor een taal. Ontbreekt een tekst, dan de Nederlandse. */
export function translator(lang: Lang): Translate {
  return (key, vars = {}) =>
    (lang === "fr" ? frSpaces(DICTS.fr[key] || nl[key]) : DICTS[lang][key] || nl[key]).replace(
      /\{(\w+)\}/g,
      (heel, naam) => String(vars[naam] ?? heel)
    )
}

/** Vertaler bij een padsegment (/nl, /be, /fr …). Voor server-componenten; client: useT(). */
export const translatorFor = (code: string | null | undefined): Translate => translator(langOf(code))

const KEY_BY_DUTCH = new Map(Object.entries(nl).map(([key, text]) => [text, key as MessageKey]))

/**
 * Vertaalt een vaste Nederlandse tekst die niet als sleutel binnenkomt: een melding uit een server-actie,
 * een status of een landnaam. Een onbekende tekst blijft zoals hij is.
 */
export function fromDutch(text: string, lang: Lang): string {
  if (lang === "nl") return text
  const key = KEY_BY_DUTCH.get(text)
  return key ? translator(lang)(key) : text
}

export const missingKeys = (lang: Lang): string[] => Object.keys(nl).filter((k) => !(k in DICTS[lang]))
export type { MessageKey }
