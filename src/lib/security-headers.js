// Security-headers voor alle pagina's (alleen in productie: next dev heeft
// eval nodig). Terugdraaien: deze PR reverten, of SECURITY_HEADERS=off zetten
// (runtime-env in Coolify, daarna redeployen).
//
// CSP: pagina's krijgen via de middleware een strenge versie, waarin een inline
// script alleen draait met de eenmalige nonce van dat verzoek (pageCsp). Next zet
// die nonce zelf op zijn eigen scripts. Wat niet door de middleware gaat (api,
// /_next, /assets) houdt de vaste CSP hieronder. Mollie gaat via een gewone
// navigatie (window.location), daar geldt CSP niet voor.

const IMG_HOSTS = [
  "https://cdn.rcchoice.nl",
  "https://api.rcchoice.nl",
]

// Google Analytics 4 / Google Ads: alleen geladen na toestemming via de
// cookiebanner (zie src/lib/analytics/consent.ts). Hosts volgens Google's
// CSP-handleiding voor de Google-tag.
const GOOGLE_SCRIPT = ["https://www.googletagmanager.com"]
const GOOGLE_CONNECT = [
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
  // Zonder subdomein: de tag stuurt page_view eerst naar analytics.google.com;
  // de wildcard hierboven dekt die host niet (gezien op productie, 21-12).
  "https://analytics.google.com",
  "https://www.googletagmanager.com",
  "https://*.g.doubleclick.net",
  "https://www.google.com",
]
const GOOGLE_IMG = [
  "https://*.google-analytics.com",
  "https://www.googletagmanager.com",
  "https://*.g.doubleclick.net",
  "https://www.google.com",
  "https://www.google.nl",
  // Belgische bezoekers: de doelgroep-pixel gaat naar het Google-domein van het land.
  "https://www.google.be",
]

// Google Klantreviews: alleen op de bevestigingspagina, en alleen als de functie aanstaat (src/lib/reviews.ts).
const REVIEW_SCRIPT = " https://apis.google.com/js/platform.js https://apis.google.com/_/scs/"
const REVIEW_FRAME = "https://www.google.com/shopping/customerreviews/"

const buildCsp = (inlineScripts, { reviews = false } = {}) => [
  "default-src 'self'",
  `script-src 'self' ${inlineScripts} ${GOOGLE_SCRIPT.join(" ")}${reviews ? REVIEW_SCRIPT : ""}`,
  // Geen onclick="…" en dergelijke; React gebruikt die nooit.
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${[...IMG_HOSTS, ...GOOGLE_IMG].join(" ")}`,
  "font-src 'self' data:",
  `connect-src 'self' https://api.rcchoice.nl ${GOOGLE_CONNECT.join(" ")}`,
  `frame-src ${reviews ? REVIEW_FRAME : "'none'"}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ")

const CSP = buildCsp("'unsafe-inline'")

// CSP voor een pagina: nonce voor de scripts van Next, hashes voor onze eigen
// vaste scripts in <head> (thema en toestemming).
function pageCsp(nonce, hashes = [], opts = {}) {
  return buildCsp([`'nonce-${nonce}'`, ...hashes.map((h) => `'sha256-${h}'`)].join(" "), opts)
}

function headersActive(env = process.env) {
  return env.NODE_ENV === "production" && env.SECURITY_HEADERS !== "off"
}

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
  if (!headersActive(env)) {
    return []
  }
  return [{ source: "/:path*", headers: SECURITY_HEADERS }]
}

module.exports = { securityHeaders, headersActive, pageCsp, SECURITY_HEADERS, CSP }
