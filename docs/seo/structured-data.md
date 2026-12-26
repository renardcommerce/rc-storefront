# Structured data, alt-teksten, snelheid en feedkwaliteit

Stand 26-12-2026. Hoort bij de fase "Gratis zichtbaarheid" (`docs/seo/zichtbaarheid-plan.md`).

## 1. Structured data per paginatype

| Pagina | JSON-LD | Bron in de code |
|---|---|---|
| Home | `Organization` (naam, logo, klantenservice, retourbeleid) en `WebSite` | `src/lib/seo/organization-jsonld.ts` |
| Product | `Product` met `Offer`, `gtin13`, `brand`, `shippingDetails`, `hasMerchantReturnPolicy`; `BreadcrumbList` | `src/lib/seo/product-jsonld.ts` |
| Categorie | `BreadcrumbList`; `FAQPage` als de categorie tekst heeft | `src/lib/content/categories.ts` |
| Koopgids | `Article` (titel, datum van publicatie, Renard Commerce als schrijver) en `BreadcrumbList` | `src/lib/seo/guide-jsonld.ts` |
| Winkel, collectie | `BreadcrumbList` | `src/lib/seo/index.ts` |

Regels:
- Verzendkosten, levertijd en retour komen uit één plek: `src/lib/util/shipping.ts`, `levering.ts` en `retour.ts`. De site, de Google-feed en de structured data lezen daar allemaal uit. Tests bewaken dat ze gelijk blijven.
- `shippingDetails`: het tarief als je alleen dit product bestelt (gratis vanaf de drempel), per land van de pagina (`/nl` = NL, `/be` = BE).
- `hasMerchantReturnPolicy`: 14 dagen, per post, kosten voor de klant, volledige terugbetaling. Gelijk aan de retourpagina.
- Sinds 26-12 staat er ook in het retourbeleid: het land waar retouren heen gaan (`returnPolicyCountry`: NL) en dat de klant zelf voor het label zorgt (`returnLabelSource`). Beide zijn door Google aanbevolen.
- `FAQPage`: Google toont deze vragen sinds mei 2026 niet meer in de zoekresultaten. De opmaak is juist en doet geen kwaad, maar levert daar niets op.
- Nieuwe gids: zet de datum in `GUIDE_PUBLISHED`; een test bewaakt dat.
- Geen `review` of `aggregateRating`: we hebben geen beoordelingen en verzinnen ze niet.
- `Organization` bevat geen adres en geen telefoonnummer; die staan op de contactpagina.
- JSON-LD staat alleen aan als `NEXT_PUBLIC_SITE_INDEXABLE` of `NEXT_PUBLIC_SEO_ENABLED` aan staat.

## 2. Rich Results Test (Google), productpagina DP→VGA

| | Vóór (live, 21-12) | Na (deze wijziging, als code getest) |
|---|---|---|
| Geldige items | 3 | 4 (bij de homepage komt `Organisatie` erbij) |
| Verkopersvermeldingen | geldig, 2 meldingen: `shippingDetails` en `hasMerchantReturnPolicy` ontbreken | geldig, 0 meldingen |
| Productfragmenten | geldig, 2 optionele meldingen: `aggregateRating`, `review` | gelijk (bewust: geen beoordelingen) |
| Broodkruimels | geldig | geldig |
| Organisatie | n.v.t. | geldig |
| Retourbeleid | n.v.t. | geldig |

Na de merge opnieuw testen op de live-URL: <https://search.google.com/test/rich-results>.

## 3. Alt-teksten

- Galerij op de productpagina: titel + soort foto uit de bestandsnaam ("– vooraanzicht", "– kenmerken", "– detail", "– in gebruik", "– in de verpakking"); onbekend soort: "– afbeelding n van N". Elke foto heeft een eigen alt. Code: `src/lib/seo/image-alt.ts`.
- Productkaarten (categorie, home) houden bewust een lege alt: de titel staat als tekst in dezelfde link. Een alt met dezelfde titel laat een schermlezer alles twee keer voorlezen.
- Hero op de homepage: alt = producttitel.

## 4a. Core Web Vitals mobiel per paginatype (26-12-2026, live, na #201)

Nagebootste telefoon met 4x tragere processor en traag 4G, 3 keer per pagina, middelste waarde (CLS: slechtste). Grens van Google voor groen: LCP 2,5 s, CLS 0,1, INP 200 ms. Dit is een laboratoriummeting; er zijn nog te weinig bezoekers voor echte cijfers van Google.

| Pagina | LCP | CLS | Tik (INP) |
|---|---|---|---|
| Home | 1,6 s | 0,004 | 152 ms |
| Winkel | 2,1 s | 0,001 | 184 ms |
| Categorie | 1,6 s | 0,019 | 96 ms |
| Product | 1,6 s | 0,004 | 40 ms |
| Koopgids | 1,5 s | 0,043 | 112 ms |
| Contact | 1,5 s | 0,016 | 192 ms |
| Winkelwagen | 1,9 s | 0,025 | 120 ms |
| Afrekenen | 1,5 s | 0,002 | 88 ms |
| Account | 1,7 s | 0,003 | 80 ms |

Tik: de traagste van drie. Bij Contact en Winkelwagen was de eerste meting 504 en 264 ms; bij drie herhalingen kwam dat niet terug (88 tot 192 ms).

**Meetvalkuil:** op een stilstaande pagina wacht de browser met meten tot het volgende beeld. De plusknop leek daardoor 1,7 s te duren, terwijl het nieuwe aantal na 24 tot 34 ms zichtbaar was.

**Afbeeldingen:** 3.835 afbeeldingen op 240 pagina's nagekeken: geen zonder alt, geen kapot, geen boven 250 KB; alles WebP, behalve het logo (PNG).

## 4. Snelheid (Lighthouse 12, mobiel, lokaal gedraaid tegen productie)

Vóór, 21-12-2026:

| Pagina | Performance | SEO | Toegankelijkheid | Best practices | LCP |
|---|---|---|---|---|---|
| Home `/nl` | 96 | 100 | 100 | 100 | 2,5 s |
| Categorie `/nl/categories/netwerkkabels` | 97 | 100 | 100 | 100 | 2,4 s |
| Product (DP→VGA) | 94 | 100 | 100 | 100 | 2,7 s |

Gedaan:
- Productpagina: de eerste foto (het LCP-element) krijgt `fetchpriority="high"`. Lighthouse meldde dat dit ontbrak.

Bewust niet gedaan (kleine winst, wel risico):
- Het verborgen logo (licht/donker) wordt ook geladen: 11 KiB. Aanpassen raakt de logo-weergave, die eerder problemen gaf.
- "Legacy JavaScript" (11 KiB) en "unused JavaScript" (42 KiB op de productpagina): zit in gedeelde Next-bundels.
- bf-cache: de pagina's sturen `no-store` vanwege winkelwagen en login.

Na, 21-12-2026 (na de deploy van #106 en #107, zelfde drie pagina's, één meting per pagina):

| Pagina | Prestaties vóór | Prestaties na | LCP vóór | LCP na |
|---|---|---|---|---|
| Home | 96 | 98 | 2,5 s | 2,2 s |
| Categorie Netwerkkabels | 97 | 98 | 2,4 s | 2,3 s |
| Product DP→VGA | 94 | 100 | 2,7 s | 1,3 s |

SEO, toegankelijkheid en best practices bleven op alle drie 100. Eén meting per pagina: een verschil van 1 à 2 punten valt binnen de ruis; de winst op de productpagina komt van `fetchpriority="high"` op de eerste foto.

Rich Results Test op live, 21-12-2026: productpagina 3 geldige items (Productfragmenten met alleen de optionele meldingen over reviews, Verkopersvermeldingen zonder meldingen, Broodkruimels); homepage 2 geldige items (Organisatie, Retourbeleid); categorie DisplayPort naar HDMI: Broodkruimels geldig. De FAQ-data wordt door de test niet als uitgebreid resultaat getoond; Google toont dat type alleen nog bij een beperkte groep sites.

De na-meting kon pas op productie, na de merge. PageSpeed Insights (API) gaf op 21-12 een dagquotum-fout; daarom lokaal Lighthouse.

## 5. Google-feed (`/feeds/google-nl.xml`, `/feeds/google-be.xml`)

| Veld | Stand | Bron |
|---|---|---|
| `gtin` | 14/14 | EAN van de variant (gecontroleerd op controlecijfer) |
| `brand` | 14/14 | "RC Choice" |
| `mpn` | bewust niet | we hebben geen fabrikantnummer; met een geldige GTIN is het niet nodig |
| `product_type` | 14/14 | ons categoriepad |
| `google_product_category` | 14/14 (nieuw) | taxonomie-id uit onze categorie + titel, zie `googleCategoryId` |
| `additional_image_link` | 14/14, 7 per product | alle foto's na de eerste |
| `product_highlight` | 14/14, 5 of 6 per product (nieuw) | de lijst "Belangrijkste voordelen" in de omschrijving |
| `product_detail` | 14/14, 2 tot 5 per product (nieuw) | specificaties uit de titel (categorie, snelheid, uitvoering, beeld, lengte, aansluiting, aantal) |
| `color` | 6/14 (nieuw) | alleen als de kleur in de titel staat |

Google-categorieën (taxonomie 2021-09-21): 1480 Netwerkkabels, 1867 Audio- en videokabels, 4463 Audio- en videoadapters, 258 Adapters (koppelstukken), 500035 Opslag- en gegevensoverdrachtkabels, 7182 USB-adapters, 259 Kabels (rest).

Controle na de merge: `node scripts/feed-check.mjs` en `--country be`, daarna in Merchant Center kijken of de nieuwe velden zijn opgepikt (Producten → een product → "Alle kenmerken").
