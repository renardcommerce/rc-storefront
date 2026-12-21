import assert from "node:assert/strict"
import { test } from "node:test"

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { securityHeaders, CSP } = require("./security-headers.js")

test("alleen in productie, en uit te zetten met SECURITY_HEADERS=off", () => {
  assert.deepEqual(securityHeaders({ NODE_ENV: "development" }), [])
  assert.deepEqual(
    securityHeaders({ NODE_ENV: "production", SECURITY_HEADERS: "off" }),
    []
  )
  const rules = securityHeaders({ NODE_ENV: "production" })
  assert.equal(rules.length, 1)
  assert.equal(rules[0].source, "/:path*")
  const keys = rules[0].headers.map((h: { key: string }) => h.key)
  for (const k of [
    "Content-Security-Policy",
    "Strict-Transport-Security",
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Referrer-Policy",
    "Permissions-Policy",
  ]) {
    assert.ok(keys.includes(k), k)
  }
})

test("CSP: geen framing, geen plugins, beelden van eigen CDN en bol", () => {
  assert.match(CSP, /frame-ancestors 'none'/)
  assert.match(CSP, /object-src 'none'/)
  assert.match(CSP, /img-src [^;]*https:\/\/cdn\.rcchoice\.nl/)
  assert.match(CSP, /img-src [^;]*https:\/\/media\.s-bol\.com/)
  assert.doesNotMatch(CSP, /unsafe-eval/)
})

test("CSP: Google-tag mag laden en meten (alleen na toestemming, zie consent.ts)", () => {
  assert.match(CSP, /script-src [^;]*https:\/\/www\.googletagmanager\.com/)
  assert.match(CSP, /connect-src [^;]*https:\/\/\*\.google-analytics\.com/)
  // analytics.google.com zonder subdomein valt niet onder *.analytics.google.com
  assert.match(CSP, /connect-src [^;]*https:\/\/analytics\.google\.com/)
  assert.match(CSP, /img-src [^;]*https:\/\/www\.google\.nl/)
  assert.match(CSP, /img-src [^;]*https:\/\/www\.google\.be/)
  assert.match(CSP, /connect-src [^;]*https:\/\/api\.rcchoice\.nl/)
  assert.doesNotMatch(CSP, /script-src [^;]*\*[^.]/)
})
