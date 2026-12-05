import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Pagina niet gevonden | RC Choice",
  robots: { index: false, follow: true },
}

// Onbekende paden binnen een land (bv. /nl/bestaat-niet) tonen de 404 mét
// header en footer, in plaats van de kale root-404 zonder navigatie.
export default function CatchAll() {
  notFound()
}
