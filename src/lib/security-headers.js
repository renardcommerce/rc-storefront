// Security-headers voor alle pagina's (alleen in productie: next dev heeft
// eval nodig). Terugdraaien: deze PR reverten, of SECURITY_HEADERS=off zetten
// (runtime-env in Coolify, daarna redeployen).
//
// CSP: scripts/styles 'self' + inline (Next zet inline bootstrap-scripts;
// nonces zouden alle pagina's dynamisch maken). Mollie gaat via een gewone
// navigatie (window.location), daar geldt CSP niet voor.

const IMG_HOSTS = [
  "https://cdn.rcchoice.nl",
  "https://media.s-bol.com",
  "https://api.rcchoice.nl",
]

const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${IMG_HOSTS.join(" ")}`,
  "font-src 'self' data:",
  "connect-src 'self' https://api.rcchoice.nl",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ")

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  // 1 jaar, alleen de eigen host (rcchoice.nl) zelf (geen includeSubDomains/preload).
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
]

function securityHeaders(env = process.env) {
  if (env.NODE_ENV !== "production" || env.SECURITY_HEADERS === "off") {
    return []
  }
  return [{ source: "/:path*", headers: SECURITY_HEADERS }]
}

module.exports = { securityHeaders, SECURITY_HEADERS, CSP }
