import { cache } from "react"

import { langOf, Lang } from "./markets"
import { translator, Translate } from "./index"

// De taal van dit verzoek, voor server-componenten. Een pagina (of de layout) zet hem met
// setMarket(countryCode); alles wat daaronder rendert leest hem met getT() of getLang().
// Zonder setMarket (server-actions, feeds, sitemap, tests) is het altijd Nederlands.
const store = cache(() => ({ lang: "nl" as Lang }))

export function setMarket(code: string): void {
  store().lang = langOf(code)
}

export const getLang = (): Lang => store().lang

export const getT = (): Translate => translator(getLang())
