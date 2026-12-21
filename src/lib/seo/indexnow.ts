// IndexNow: de site meldt zelf aan Bing (en de andere zoekmachines die IndexNow
// gebruiken) welke pagina's er zijn. Gratis, geen account nodig.
// Protocol: https://www.indexnow.org/documentation
//
// - De sleutel is geen geheim: hij staat openbaar op /<sleutel>.txt (map public/)
//   en bewijst alleen dat de melding van deze site komt.
// - De melding gaat één keer per start van de server (dus na elke deploy),
//   alleen op productie met indexering aan. Zie src/instrumentation.ts.
// - Met de hand: node scripts/indexnow.mjs
export const INDEXNOW_KEY = "47c1f68de53cf3eabe020e5a69ec0ed4"
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow"

/** Alle <loc>-adressen uit een sitemap, zonder dubbele. */
export const sitemapLocs = (xml: string): string[] => [
  ...new Set(
    [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) =>
      m[1].replace(/&amp;/g, "&")
    )
  ),
]

export type IndexNowPayload = {
  host: string
  key: string
  keyLocation: string
  urlList: string[]
}

/** Melding voor IndexNow; alleen adressen van de eigen site, maximaal 10.000. */
export const indexNowPayload = (base: string, urls: string[]): IndexNowPayload => {
  const origin = new URL(base).origin
  return {
    host: new URL(base).host,
    key: INDEXNOW_KEY,
    keyLocation: `${origin}/${INDEXNOW_KEY}.txt`,
    urlList: urls.filter((u) => u.startsWith(`${origin}/`)).slice(0, 10000),
  }
}

type Fetch = (url: string, init?: RequestInit) => Promise<Response>

/**
 * Leest de sitemap en meldt alle adressen bij IndexNow.
 * Geeft terug wat er gebeurd is; gooit nooit (een mislukte melding mag de site niet raken).
 */
export const submitSitemapToIndexNow = async (opts: {
  base: string
  /** Waar de sitemap te lezen is; eerste die lukt wint. */
  sitemapUrls: string[]
  fetchImpl?: Fetch
}): Promise<{ ok: boolean; status?: number; count: number; reason?: string }> => {
  const f = opts.fetchImpl ?? fetch
  let xml = ""
  for (const url of opts.sitemapUrls) {
    try {
      const r = await f(url, { cache: "no-store" })
      if (r.ok) {
        xml = await r.text()
        if (sitemapLocs(xml).length) break
      }
    } catch {
      // volgende proberen
    }
  }
  const payload = indexNowPayload(opts.base, sitemapLocs(xml))
  if (!payload.urlList.length) return { ok: false, count: 0, reason: "sitemap leeg of niet bereikbaar" }
  try {
    const r = await f(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    })
    // 200 = ontvangen; 202 = ontvangen, sleutel wordt nog gecontroleerd.
    return { ok: r.status === 200 || r.status === 202, status: r.status, count: payload.urlList.length }
  } catch (e) {
    return { ok: false, count: payload.urlList.length, reason: String(e) }
  }
}
