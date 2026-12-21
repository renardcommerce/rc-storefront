// Alt-tekst voor productfoto's in de galerij.
// De bestandsnamen in Medusa beginnen met het soort foto ("1 Vooraanzicht - …",
// "4 In situatie - …"). Dat soort zetten we achter de producttitel, zodat elke foto een
// eigen, beschrijvende alt heeft. Onbekend soort: "afbeelding n van N".

const SOORT: Record<string, string> = {
  vooraanzicht: "vooraanzicht",
  "unique selling point": "kenmerken",
  detail: "detail",
  "in situatie": "in gebruik",
  "in verpakking": "in de verpakking",
}

/** Soort foto uit de bestandsnaam, of null als die niet te herkennen is. */
export function imageKind(url?: string | null): string | null {
  if (!url) return null
  let name = url.split("?")[0].split("/").pop() || ""
  try {
    name = decodeURIComponent(name)
  } catch {
    // ongeldige %-codering: de ruwe naam gebruiken
  }
  const m = name.match(/^\d+\s+([^-]+?)\s+-\s/)
  return m ? SOORT[m[1].trim().toLowerCase()] ?? null : null
}

export function productImageAlt(
  title: string | null | undefined,
  url: string | null | undefined,
  index: number,
  total: number
): string {
  const kind = imageKind(url)
  const suffix = kind ?? `afbeelding ${index + 1} van ${total}`
  return title ? `${title} – ${suffix}` : `Productafbeelding ${index + 1} van ${total}`
}

/**
 * Alt-teksten voor een hele galerij. Komt hetzelfde soort twee keer voor, dan krijgt
 * de tweede het volgnummer erbij, zodat geen twee foto's dezelfde alt hebben.
 */
export function galleryAlts(
  title: string | null | undefined,
  urls: (string | null | undefined)[]
): string[] {
  const seen = new Set<string>()
  return urls.map((url, i) => {
    let alt = productImageAlt(title, url, i, urls.length)
    if (seen.has(alt)) alt = `${alt} (${i + 1} van ${urls.length})`
    seen.add(alt)
    return alt
  })
}
