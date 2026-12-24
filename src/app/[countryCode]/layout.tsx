import { setMarket } from "@lib/i18n/server"
import { Metadata } from "next"
import { notFound } from "next/navigation"

import { DEFAULT_MARKET, marketFor } from "@lib/i18n/markets"
import { isShopCountry } from "@lib/seo"
import HtmlLang from "@modules/i18n/html-lang"

type Params = { params: Promise<{ countryCode: string }> }

// Een taal in concept is te bekijken, maar komt niet in Google. Pagina's zonder eigen robots-regel erven dit.
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const market = marketFor((await params).countryCode)
  return market?.status === "concept" ? { robots: { index: false, follow: false } } : {}
}

// De middleware laat adressen met een punt door (robots.txt, sitemap.xml, bestanden in public/).
// Bestaat zo'n bestand niet (/bestaat-niet.txt), dan komt het hier uit als "landcode" en zou de
// homepage met status 200 verschijnen. Alleen echte shoplanden toelaten; de rest is een 404.
//
// Bewust de vaste lijst en niet de regio's uit Medusa: is de backend even weg, dan mag de hele
// shop geen 404 geven.
export default async function CountryLayout(props: {
  children: React.ReactNode
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  setMarket(countryCode)

  if (!isShopCountry(countryCode)) {
    notFound()
  }

  const lang = marketFor(countryCode)?.lang ?? DEFAULT_MARKET.lang
  // De hoofd-layout staat vast op Nederlands; andere talen krijgen hun taal hier, al in de server-HTML.
  if (lang !== DEFAULT_MARKET.lang) {
    return (
      <div lang={lang} className="contents">
        <HtmlLang lang={lang} />
        {props.children}
      </div>
    )
  }

  return props.children
}
