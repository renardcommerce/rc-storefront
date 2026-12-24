import { frSpaces } from "./spaces"
import { langOf, Lang } from "./markets"
import { en } from "./messages/en"
import { fr } from "./messages/fr"
import { MessageKey, Messages, nl } from "./messages/nl"

const DICTS: Record<Lang, Messages> = { nl, fr, en }

export type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string

/** Vertaler voor een taal. Ontbreekt een tekst, dan de Nederlandse. */
export function translator(lang: Lang): Translate {
  return (key, vars = {}) =>
    (lang === "fr" ? frSpaces(DICTS.fr[key] ?? nl[key]) : DICTS[lang][key] ?? nl[key]).replace(
      /\{(\w+)\}/g,
      (heel, naam) => String(vars[naam] ?? heel)
    )
}

/** Vertaler bij een padsegment (/nl, /be, /fr …). Voor server-componenten; client: useT(). */
export const translatorFor = (code: string | null | undefined): Translate => translator(langOf(code))

export const missingKeys = (lang: Lang): string[] => Object.keys(nl).filter((k) => !(k in DICTS[lang]))
export type { MessageKey }
