// Eigen foutlogging: GET geeft aantallen (leest scripts/bewaking.sh), POST meldt een fout die een klant
// als foutpagina zag. Nooit een fouttekst of persoonsgegeven in het antwoord. Zie docs/foutlogging.md.

import { foutcode, magMelden, noteer, overzicht, paginaSoort, schoon } from "@lib/util/foutenlog"

export const dynamic = "force-dynamic"

const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" }

export function GET() {
  return Response.json(overzicht(), { headers })
}

export async function POST(request: Request) {
  const leeg = (status: number) => new Response(null, { status, headers })
  // Alleen onze eigen pagina's. Een browser stuurt deze header zelf mee; hij is geen echt slot,
  // daarom staan er ook een rem en een maximale lengte op.
  if (request.headers.get("sec-fetch-site") !== "same-origin") return leeg(403)
  if (Number(request.headers.get("content-length") ?? 0) > 2000) return leeg(413)
  if (!magMelden()) return leeg(429)
  let data: any
  try {
    const tekst = await request.text()
    if (tekst.length > 2000) return leeg(413)
    data = JSON.parse(tekst)
  } catch {
    return leeg(400)
  }
  if (!data || typeof data !== "object") return leeg(400)
  noteer("browser", data.pad, data.code)
  console.error(
    `[fout] ${JSON.stringify({ soort: "browser", pagina: paginaSoort(data.pad), code: foutcode(data.code), tekst: schoon(data.tekst) })}`
  )
  return leeg(204)
}
