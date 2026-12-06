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

  // Barrel-imports (bv. `import { clx } from "@medusajs/ui"`) trokken heel
  // @medusajs/ui (Radix) in de bundle: first-load JS home 341 -> 113 kB.
  experimental: {
    optimizePackageImports: ["@medusajs/ui", "lucide-react"],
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
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.s-bol.com",
      },
      {
        protocol: "https",
        hostname: "cdn.rcchoice.nl",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "medusa-public-images.s3.eu-west-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "medusa-server-testing.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "medusa-server-testing.s3.us-east-1.amazonaws.com",
      },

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
