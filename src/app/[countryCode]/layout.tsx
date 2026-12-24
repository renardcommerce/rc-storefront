import { notFound } from "next/navigation"

import { isShopCountry } from "@lib/seo"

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

  if (!isShopCountry(countryCode)) {
    notFound()
  }

  return props.children
}
