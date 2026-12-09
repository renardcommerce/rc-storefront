// Landcode voor links. Normaal uit de route-params; op de algemene 404
// (app/not-found.tsx, buiten [countryCode]) zijn die leeg en halen we de code
// uit het pad (/be/iets-onbekends → "be"). Anders de standaard: nl.
export const DEFAULT_COUNTRY_CODE = "nl"

export function resolveCountryCode(
  param: string | string[] | undefined,
  pathname: string | null | undefined
): string {
  const fromParam = Array.isArray(param) ? param[0] : param
  if (fromParam && /^[a-z]{2}$/i.test(fromParam)) return fromParam.toLowerCase()
  const first = (pathname ?? "").split("/")[1] ?? ""
  if (/^[a-z]{2}$/i.test(first)) return first.toLowerCase()
  return DEFAULT_COUNTRY_CODE
}
