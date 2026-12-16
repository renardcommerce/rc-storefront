import { MetadataRoute } from "next"

import { SITE_INDEXABLE } from "@lib/seo"
import { getBaseURL } from "@lib/util/env"

// Staging safety net: disallow everything until commercial go-live is
// explicitly approved (NEXT_PUBLIC_SITE_INDEXABLE, zie ook middleware.ts).

export default function robots(): MetadataRoute.Robots {
  if (!SITE_INDEXABLE) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    }
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Paden beginnen met het land (/nl, /be): daarom /*/…
      disallow: ["/*/checkout", "/*/cart", "/*/account", "/*/order"],
    },
    sitemap: `${getBaseURL()}/sitemap.xml`,
  }
}
