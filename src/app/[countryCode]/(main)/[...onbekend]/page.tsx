import { notFound } from "next/navigation"

// Elk onbekend pad binnen een land (/nl/iets-onbekends) valt hier: zo toont
// Next de 404 van de winkel (met header en footer) in plaats van de kale
// algemene 404. Bestaande routes gaan altijd voor op deze catch-all.
export default function Onbekend() {
  notFound()
}
