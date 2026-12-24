// Alt-tekst voor productfoto's in de galerij.
// De bestandsnamen in Medusa beginnen met het soort foto ("1 Vooraanzicht - …",
// "4 In situatie - …"). Dat soort zetten we achter de producttitel, zodat elke foto een
// eigen, beschrijvende alt heeft. Onbekend soort: "afbeelding n van N".

import { translator, Translate } from "@lib/i18n"
import type { MessageKey } from "@lib/i18n"

const SOORT: Record<string, MessageKey> = {
  vooraanzicht: "photo.front",
  "unique selling point": "photo.features",
  detail: "photo.detail",
  "in situatie": "photo.inUse",
  "in verpakking": "photo.packaged",
}

/** Soort foto uit de bestandsnaam, of null als die niet te herkennen is. */
export function imageKind(url?: string | null, t: Translate = translator("nl")): string | null {
  if (!url) return null
  let name = url.split("?")[0].split("/").pop() || ""
  try {
    name = decodeURIComponent(name)
  } catch {
    // ongeldige %-codering: de ruwe naam gebruiken
  }
  const m = name.match(/^\d+\s+([^-]+?)\s+-\s/)
  const key = m && SOORT[m[1].trim().toLowerCase()]
  return key ? t(key) : null
}

export function productImageAlt(
  title: string | null | undefined,
  url: string | null | undefined,
  index: number,
  total: number,
  t: Translate = translator("nl")
): string {
  const kind = imageKind(url, t)
  const vars = { nr: index + 1, totaal: total }
  const suffix = kind ?? t("photo.nr", vars)
  return title ? `${title} – ${suffix}` : t("photo.product", vars)
}

/**
 * Alt-teksten voor een hele galerij. Komt hetzelfde soort twee keer voor, dan krijgt
 * de tweede het volgnummer erbij, zodat geen twee foto's dezelfde alt hebben.
 */
export function galleryAlts(
  title: string | null | undefined,
  urls: (string | null | undefined)[],
  t: Translate = translator("nl")
): string[] {
  const seen = new Set<string>()
  return urls.map((url, i) => {
    let alt = productImageAlt(title, url, i, urls.length, t)
    if (seen.has(alt)) alt = `${alt} (${t("gallery.of", { nr: i + 1, totaal: urls.length })})`
    seen.add(alt)
    return alt
  })
}
