// Eenvoudige rem tegen misbruik, per serverproces. Puur, zodat het testbaar is.

/**
 * Ip-adres van de bezoeker. Alleen de laatste waarde van X-Forwarded-For komt van onze eigen
 * proxy; alles ervoor kan de bezoeker zelf meesturen om de rem te omzeilen.
 */
export const clientIp = (forwardedFor: string | null | undefined): string =>
  (forwardedFor ?? "").split(",").pop()?.trim() || "onbekend"

/** Geeft een functie die true teruggeeft zodra een sleutel vaker dan `max` keer in `windowMs` voorkomt. */
export function createLimiter(max: number, windowMs: number, maxKeys = 5000) {
  const hits = new Map<string, number[]>()
  return (key: string, now = Date.now()): boolean => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
    recent.push(now)
    hits.delete(key) // achteraan zetten: de oudste sleutel staat dan vooraan
    hits.set(key, recent.slice(-(max + 1)))
    while (hits.size > maxKeys) hits.delete(hits.keys().next().value as string)
    return recent.length > max
  }
}
