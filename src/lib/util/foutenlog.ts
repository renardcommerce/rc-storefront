// Eigen foutlogging, zonder externe dienst (besluit R 25-12: geen Sentry).
// Serverfouten komen binnen via onRequestError (src/instrumentation.ts), fouten die een klant als
// foutpagina ziet via POST /api/fout. Dit geheugen telt ze; GET /api/fout geeft alleen aantallen,
// paginasoort en foutcode. De tekst van een fout staat alleen in de serverlog, ontdaan van
// persoonsgegevens. Na een deploy begint de telling opnieuw. Zie docs/foutlogging.md.

export type Soort = "server" | "browser"
export type Fout = { soort: Soort; pagina: string; code: string; aantal: number; eerst: number; laatst: number }
type Stand = { sinds: number; fouten: Map<string, Fout>; tijden: number[]; meldingen: number[] }

export const VENSTER = 30 * 60_000
const BEWAREN = 24 * 3600_000
const MAX_FOUTEN = 50
const MAX_TIJDEN = 1000
const MAX_MELDINGEN = 20 // browsermeldingen per minuut
const KEY = "__rcFouten"

const nieuw = (nu: number): Stand => ({ sinds: nu, fouten: new Map(), tijden: [], meldingen: [] })

/** De route-handler en de instrumentation zitten in aparte bundels: daarom op globalThis. */
export function stand(nu = Date.now()): Stand {
  return ((globalThis as any)[KEY] ??= nieuw(nu))
}

const PAGINAS = ["cart", "checkout", "account", "products", "categories", "collections", "store", "content", "order", "search"]

/** Alleen de soort pagina, nooit het hele adres: daar kan een ordernummer of code in staan. */
export function paginaSoort(pad: unknown): string {
  if (typeof pad !== "string") return "onbekend"
  const delen = pad.split(/[?#]/)[0].split("/").filter((d) => d && !/^\(.*\)$/.test(d))
  if (delen[0] === "feeds" || delen[0] === "api") return delen[0]
  if (delen[0]?.startsWith("sitemap")) return "sitemap"
  if (delen[0] && !/^([a-z]{2}|\[countryCode\])$/.test(delen[0])) return "overig"
  if (delen.length <= 1) return "home"
  return PAGINAS.includes(delen[1]) ? delen[1] : "overig"
}

/** Foutcode van Next: alleen cijfers en letters. */
export const foutcode = (v: unknown): string => {
  const s = typeof v === "number" ? String(v) : v
  return typeof s === "string" && /^[A-Za-z0-9@]{1,24}$/.test(s) ? s : "-"
}

/** Eén korte regel voor de serverlog, zonder e-mailadres, sleutel, ID of telefoonnummer. */
export function schoon(v: unknown): string {
  return String(v ?? "")
    .slice(0, 2000)
    .replace(/[\s\u0000-\u001f\u007f]+/g, " ")
    .replace(/[^\s"'<>]+@[^\s"'<>]+/g, "[e-mail]")
    .replace(/\?[^\s"']*/g, "?…")
    .replace(/\b(?=[A-Za-z_-]*\d)[A-Za-z0-9_-]{16,}\b/g, "[id]")
    .replace(/\+?\d[\d\s-]{6,}\d/g, "[nummer]")
    .trim()
    .slice(0, 200)
}

export function noteer(soort: Soort, pad: unknown, code: unknown, nu = Date.now()): Fout {
  const s = stand(nu)
  s.tijden = s.tijden.filter((t) => nu - t < VENSTER).slice(-(MAX_TIJDEN - 1))
  s.tijden.push(nu)
  for (const [k, f] of s.fouten) if (nu - f.laatst > BEWAREN) s.fouten.delete(k)

  const pagina = paginaSoort(pad)
  const c = foutcode(code)
  let sleutel = `${soort}|${pagina}|${c}`
  let f = s.fouten.get(sleutel)
  if (!f && s.fouten.size >= MAX_FOUTEN) {
    // Vol: tel de rest op één hoop per soort, zodat er nooit iets ongeteld blijft.
    sleutel = `${soort}|overig|-`
    f = s.fouten.get(sleutel)
  }
  if (!f) {
    const vol = sleutel === `${soort}|overig|-`
    f = { soort, pagina: vol ? "overig" : pagina, code: vol ? "-" : c, aantal: 0, eerst: nu, laatst: nu }
    s.fouten.set(sleutel, f)
  }
  f.aantal++
  f.laatst = nu
  return f
}

/** Rem op het openbare adres: hooguit 20 browsermeldingen per minuut. */
export function magMelden(nu = Date.now()): boolean {
  const s = stand(nu)
  s.meldingen = s.meldingen.filter((t) => nu - t < 60_000)
  if (s.meldingen.length >= MAX_MELDINGEN) return false
  s.meldingen.push(nu)
  return true
}

export function overzicht(nu = Date.now()) {
  const s = stand(nu)
  const lijst = [...s.fouten.values()].filter((f) => nu - f.laatst <= BEWAREN).sort((a, b) => b.laatst - a.laatst)
  const iso = (t: number) => new Date(t).toISOString()
  return {
    sinds: iso(s.sinds),
    laatsteHalfUur: s.tijden.filter((t) => nu - t < VENSTER).length,
    laatsteDag: lijst.reduce((n, f) => n + f.aantal, 0),
    fouten: lijst.map((f) => ({ ...f, eerst: iso(f.eerst), laatst: iso(f.laatst) })),
  }
}
