// Draait één keer bij de start van de Next-server (dus na elke deploy).
// Meldt de pagina's uit de sitemap bij IndexNow, alleen op productie met
// indexering aan. Lokaal, in CI en op een staging zonder indexering gebeurt er niets.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return
  const { installDrain } = await import("@lib/util/drain")
  installDrain()
  if (process.env.NODE_ENV !== "production") return
  if (process.env.NEXT_PUBLIC_SITE_INDEXABLE !== "true") return
  const base = process.env.NEXT_PUBLIC_BASE_URL?.trim().replace(/\/+$/, "")
  if (!base) return

  // Even wachten: de server moet eerst verkeer aannemen, en de sleutel op
  // /<sleutel>.txt moet openbaar bereikbaar zijn voordat de zoekmachine hem ophaalt.
  const timer = setTimeout(async () => {
    try {
      const { submitSitemapToIndexNow } = await import("@lib/seo/indexnow")
      const result = await submitSitemapToIndexNow({
        base,
        // Eerst deze server zelf (de nieuwe versie), anders het openbare adres.
        sitemapUrls: [`http://127.0.0.1:${process.env.PORT || 8000}/sitemap.xml`, `${base}/sitemap.xml`],
      })
      console.log(
        `[indexnow] ${result.count} adressen, ${result.ok ? "gemeld" : "niet gemeld"}` +
          (result.status ? `, status ${result.status}` : "") +
          (result.reason ? `, ${result.reason}` : "")
      )
    } catch (e) {
      console.error("[indexnow] melding mislukt", e)
    }
  }, 120_000)
  timer.unref?.()
}
