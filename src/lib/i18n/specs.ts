import type { Lang } from "./markets"

// Afgeleide specificaties (product-specs.ts) in een andere taal: labels en vaste woorden in de waarde.
const LABELS: Record<string, string> = {
  Aansluiting: "Connectique",
  Lengte: "Longueur",
  Versie: "Version",
  Merk: "Marque",
}

export const specLabel = (label: string, lang: Lang): string => (lang === "fr" ? LABELS[label] ?? label : label)

export const specValue = (value: string, lang: Lang): string =>
  lang === "fr"
    ? value.replace(/ naar /g, " vers ").replace(/\bToslink \(optisch\)/, "Toslink (optique)").replace(/3,5 mm jack/, "jack 3,5 mm").replace(/RCA \(tulp\)/, "RCA")
    : value
