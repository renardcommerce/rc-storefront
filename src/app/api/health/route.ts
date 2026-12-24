// Healthcheck voor Coolify: GET /api/health -> 200 {"status":"ok"}.
// Bewust zonder Medusa-aanroep: als de backend even weg is, moet Coolify de
// storefront niet herstarten. De middleware slaat /api over (geen landredirect).

import { isDraining } from "@lib/util/drain"

export const dynamic = "force-dynamic"

export function GET() {
  // Deze container stopt zo: 503, zodat de proxy er geen verkeer meer heen stuurt.
  if (isDraining()) {
    return Response.json({ status: "stopping" }, { status: 503, headers: { "Cache-Control": "no-store" } })
  }
  return Response.json(
    { status: "ok", uptime: Math.round(process.uptime()) },
    { headers: { "Cache-Control": "no-store" } }
  )
}
