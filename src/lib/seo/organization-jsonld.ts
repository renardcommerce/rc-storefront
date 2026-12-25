import { COMPANY } from "../content/pages"
import { returnPolicyJsonLd } from "./product-jsonld"
import { liveLangs } from "../i18n/markets"

// schema.org Organization en WebSite voor de homepage. Puur, zodat het testbaar is.
// - Organization: het bedrijf (Renard Commerce, KvK) met RC Choice als merk. Dezelfde @id en
//   dezelfde naam als op renardcommerce.com, zodat Google één bedrijf ziet. Geen adres: dat
//   staat op de contactpagina en is hier niet nodig.
// - WebSite: de naam van de site in de zoekresultaten blijft "RC Choice".

/** Logo's voor Google: minimaal 112 x 112 px, crawlbaar. Bedrijf 512 x 512 op wit, merk 1877 x 1967. */
export const ORGANIZATION_LOGO_PATH = "/renard-commerce-logo.png"
export const BRAND_LOGO_PATH = "/rc-choice-logo.png"
export const SITE_NAME = "RC Choice"
/** Ook gebruikt op renardcommerce.com (docs/rc-web-handoff.md): daar niet los van wijzigen. */
export const ORGANIZATION_ID = `${COMPANY.website}/#organization`

export function organizationJsonLd(baseUrl: string) {
  const base = baseUrl.replace(/\/$/, "")
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: COMPANY.legalName,
    legalName: COMPANY.legalName,
    url: `${COMPANY.website}/`,
    sameAs: [`${COMPANY.website}/`, base],
    logo: `${base}${ORGANIZATION_LOGO_PATH}`,
    email: COMPANY.email,
    // 0106 = de code voor het Nederlandse handelsregister (ISO 6523); dit veld leest Google.
    iso6523Code: `0106:${COMPANY.kvk}`,
    identifier: { "@type": "PropertyValue", propertyID: "KvK", value: COMPANY.kvk },
    brand: {
      "@type": "Brand",
      "@id": `${base}/#brand`,
      name: SITE_NAME,
      url: base,
      logo: `${base}${BRAND_LOGO_PATH}`,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: COMPANY.email,
      areaServed: ["NL", "BE"],
      availableLanguage: liveLangs(),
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
    inLanguage: liveLangs(),
    publisher: { "@id": ORGANIZATION_ID },
  }
}
