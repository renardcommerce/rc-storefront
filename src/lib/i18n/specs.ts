import type { Lang } from "./markets"

// Afgeleide specificaties (product-specs.ts) in een andere taal: labels en vaste woorden in de waarde.
const LABELS: Partial<Record<Lang, Record<string, string>>> = {
  fr: { Aansluiting: "Connectique", Lengte: "Longueur", Versie: "Version", Merk: "Marque" },
  en: { Aansluiting: "Connection", Lengte: "Length", Versie: "Version", Merk: "Brand" },
}

const VALUES: Partial<Record<Lang, [RegExp, string][]>> = {
  fr: [
    [/ naar /g, " vers "],
    [/\bToslink \(optisch\)/, "Toslink (optique)"],
    [/3,5 mm jack/, "jack 3,5 mm"],
    [/RCA \(tulp\)/, "RCA"],
  ],
  en: [
    [/ naar /g, " to "],
    [/\bToslink \(optisch\)/, "Toslink (optical)"],
    [/RCA \(tulp\)/, "RCA"],
    [/(\d),(\d)/g, "$1.$2"],
  ],
}

export const specLabel = (label: string, lang: Lang): string => LABELS[lang]?.[label] ?? label

export const specValue = (value: string, lang: Lang): string =>
  (VALUES[lang] ?? []).reduce((v, [van, naar]) => v.replace(van, naar), value)
