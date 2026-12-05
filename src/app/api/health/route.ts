// Healthcheck voor Coolify: GET /api/health -> 200 {"status":"ok"}.
// Bewust zonder Medusa-aanroep: als de backend even weg is, moet Coolify de
// storefront niet herstarten. De middleware slaat /api over (geen landredirect).

export const dynamic = "force-dynamic"

export function GET() {
  return Response.json(
    { status: "ok", uptime: Math.round(process.uptime()) },
    { headers: { "Cache-Control": "no-store" } }
  )
}
