const checkEnvVariables = require("./check-env-variables")
const { securityHeaders } = require("./src/lib/security-headers")

checkEnvVariables()

/**
 * Medusa Cloud-related environment variables
 */
const S3_HOSTNAME = process.env.MEDUSA_CLOUD_S3_HOSTNAME
const S3_PATHNAME = process.env.MEDUSA_CLOUD_S3_PATHNAME

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Altijd een vaste waarde in de build: anders blijft de code (en de tekst) van een concepttaal
  // in de bundel staan als de variabele ontbreekt. Zie src/lib/i18n/index.ts.
  env: {
    NEXT_PUBLIC_LANG_PREVIEW: process.env.NEXT_PUBLIC_LANG_PREVIEW ?? "",
    NEXT_PUBLIC_REVIEWS_PREVIEW: process.env.NEXT_PUBLIC_REVIEWS_PREVIEW ?? "",
  },

  // Barrel-imports (bv. `import { clx } from "@medusajs/ui"`) trokken heel
  // @medusajs/ui (Radix) in de bundle: first-load JS home 341 -> 113 kB.
  experimental: {
    optimizePackageImports: ["@medusajs/ui", "lucide-react"],
  },

  // Reparatie voor een zeldzame stille fout in React (#418). Zie src/lib/react-hydratie.js.
  webpack(config) {
    config.module.rules.push({
      test: /next[\\/]dist[\\/]compiled[\\/]react-dom[\\/]cjs[\\/]react-dom-client\.(production|development)\.js$/,
      use: [require.resolve("./src/lib/react-hydratie.js")],
    })
    return config
  },

  // Security-headers (CSP, HSTS, …): zie src/lib/security-headers.js
  async headers() {
    return securityHeaders()
  },

  logging: {
    fetches: {
      fullUrl: true,
    },
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    // Alleen hosts die we zelf beheren: /_next/image haalt elk adres op dat hier staat.
    // Alle productfoto's staan op cdn.rcchoice.nl (gecontroleerd 24-12-2026, 166 producten).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.rcchoice.nl",
      },
      ...(process.env.NODE_ENV === "production"
        ? []
        : [
            {
              protocol: "http",
              hostname: "localhost",
            },
          ]),

      ...(S3_HOSTNAME && S3_PATHNAME
        ? [
            {
              protocol: "https",
              hostname: S3_HOSTNAME,
              pathname: S3_PATHNAME,
            },
          ]
        : []),
    ],
  },
}

module.exports = nextConfig
