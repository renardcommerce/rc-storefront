import { COMPANY } from "../content/pages"
import { returnPolicyJsonLd } from "./product-jsonld"

// schema.org Organization en WebSite voor de homepage. Puur, zodat het testbaar is.
// - Organization: naam, logo en klantenservice. Google gebruikt het logo in de
//   zoekresultaten en het kennispaneel. Geen adres: dat staat op de contactpagina en
//   is hier niet nodig.
// - WebSite: de naam van de site in de zoekresultaten ("RC Choice").

/** Logo voor Google: minimaal 112 x 112 px, crawlbaar (1877 x 1967, transparant). */
export const ORGANIZATION_LOGO_PATH = "/rc-choice-logo.png"
export const SITE_NAME = "RC Choice"

export function organizationJsonLd(baseUrl: string) {
  const base = baseUrl.replace(/\/$/, "")
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: SITE_NAME,
    legalName: COMPANY.legalName,
    url: base,
    logo: `${base}${ORGANIZATION_LOGO_PATH}`,
    email: COMPANY.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: COMPANY.email,
      areaServed: ["NL", "BE"],
      availableLanguage: "nl",
    },
    hasMerchantReturnPolicy: returnPolicyJsonLd(["NL", "BE"]),
  }
}

export function websiteJsonLd(baseUrl: string) {
  const base = baseUrl.replace(/\/$/, "")
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: SITE_NAME,
    url: base,
    inLanguage: "nl",
    publisher: { "@id": `${base}/#organization` },
  }
}
