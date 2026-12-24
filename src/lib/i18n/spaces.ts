import type { Lang } from "./markets"

/**
 * Franse leestekens: een vaste spatie voor ? ! : ; » € en % en na «, zodat ze niet op een nieuwe
 * regel belanden. In de bronteksten staan gewone spaties, dat leest en bewerkt makkelijker.
 */
export const frSpaces = (s: string): string =>
  s.replace(/ (?=[?!:;»€%])/g, "\u00a0").replace(/(?<=«) /g, "\u00a0")

/** Hetzelfde voor alle teksten in een object of lijst. Links (beginnend met /) blijven zoals ze zijn. */
export function frSpacesDeep<T>(v: T): T {
  if (typeof v === "string") return (v.startsWith("/") ? v : frSpaces(v)) as T
  if (Array.isArray(v)) return v.map(frSpacesDeep) as T
  if (v && typeof v === "object") {
    return Object.fromEntries(Object.entries(v).map(([k, w]) => [k, frSpacesDeep(w)])) as T
  }
  return v
}

/** Leestekens volgens de taal: alleen Frans vraagt vaste spaties. */
export const localSpaces = <T>(v: T, lang: Lang): T => (lang === "fr" ? frSpacesDeep(v) : v)
