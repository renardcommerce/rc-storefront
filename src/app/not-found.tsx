import { Metadata } from "next"
import { connection } from "next/server"

import StoreNotFound from "./[countryCode]/(main)/not-found"
import Footer from "@modules/layout/templates/footer"
import Nav from "@modules/layout/templates/nav"

export const metadata: Metadata = {
  title: "Pagina niet gevonden | RC Choice",
  description: "Deze pagina bestaat niet (meer).",
}

// Onbekende paden (/nl/dit-bestaat-niet, /be/a/b/c) komen hier, buiten de
// (main)-layout. Daarom tonen we header en footer hier zelf, met dezelfde
// inhoud als de winkel-404. Links krijgen de landcode uit het pad
// (LocalizedClientLink → resolveCountryCode).
// Geen catch-all-route gebruiken: die botst met de parallel routes van /account.
//
// connection(): altijd per verzoek renderen. Anders bouwt Next deze pagina
// vooraf (/_not-found) en haalt Nav tijdens de build data uit de backend:
// in CI faalt dat, live zou de header (winkelwagen, menu) verouderd zijn.
export default async function NotFound() {
  await connection()
  return (
    <>
      <Nav />
      <StoreNotFound />
      <Footer />
    </>
  )
}
