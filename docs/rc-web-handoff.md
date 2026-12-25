# Prompt voor de chat RC WEB CODE (renardcommerce.com en .nl)

Geschreven 25-12-2026. De bedrijfssite staat in een andere repo; hier bouwen we hem niet. Kopieer alles in het blok hieronder naar RC WEB CODE.

De webshop-kant is klaar (#169): rcchoice.nl noemt Renard Commerce als bedrijf, met `@id` `https://renardcommerce.com/#organization`. De bedrijfssite moet precies hetzelfde `@id`, dezelfde naam en hetzelfde KvK-nummer gebruiken; dan ziet Google één bedrijf.

```text
OPDRACHT: renardcommerce.com klaarmaken voor Google (informatiesite, GEEN producten).
Werk op een branch met PR. Zichtbare wijzigingen eerst laten zien in het paneel; live pas na mijn "ja".
Niet doen: DNS, Coolify, andere repo's, Google Bedrijfsprofiel, prijzen of producten op de site, geen analytics toevoegen.

STAND OP 25-12-2026 (van buitenaf gemeten; controleer zelf in de code)
- https://renardcommerce.com, https://www.renardcommerce.com, https://renardcommerce.nl en https://www.renardcommerce.nl geven alle vier zelf de pagina (200). Er is dus nog GEEN 301.
- http gaat met 302 naar https (komt waarschijnlijk uit Coolify/Traefik, niet uit de repo).
- Canonical staat al goed op https://renardcommerce.com/.
- robots.txt en sitemap.xml bestaan; de sitemap heeft 1 adres met lastmod 2026-10-16.
- Er is geen structured data en er zijn geen og-tags.
- De knop "Webshop" bij RC Choice wijst nog naar https://shop.rcchoice.nl/.

1. 301 NAAR ÉÉN ADRES
   www.renardcommerce.com, renardcommerce.nl en www.renardcommerce.nl gaan met 301 naar https://renardcommerce.com, met behoud van pad en query.
   De server is nginx, dus het kan in de repo met een apart server-blok:
     server {
       listen <zelfde poort als nu>;
       server_name www.renardcommerce.com renardcommerce.nl www.renardcommerce.nl;
       return 301 https://renardcommerce.com$request_uri;
     }
   Het blok van de site zelf wordt default_server: de healthcheck van Coolify gebruikt een andere hostnaam en mag geen 301 krijgen.
   Kan het niet in de repo, stop dan en geef mij de stappen voor Coolify.

2. ORGANIZATION-SCHEMA op de homepage (JSON-LD in de head, precies deze waarden)
   <script type="application/ld+json">
   {
     "@context": "https://schema.org",
     "@graph": [
       {
         "@type": "Organization",
         "@id": "https://renardcommerce.com/#organization",
         "name": "Renard Commerce",
         "legalName": "Renard Commerce",
         "url": "https://renardcommerce.com/",
         "logo": "https://renardcommerce.com/renard-commerce-logo.png",
         "email": "service@renardcommerce.com",
         "iso6523Code": "0106:80198961",
         "identifier": { "@type": "PropertyValue", "propertyID": "KvK", "value": "80198961" },
         "brand": {
           "@type": "Brand",
           "@id": "https://rcchoice.nl/#brand",
           "name": "RC Choice",
           "url": "https://rcchoice.nl",
           "logo": "https://rcchoice.nl/rc-choice-logo.png"
         },
         "sameAs": ["https://rcchoice.nl"]
       },
       {
         "@type": "WebSite",
         "@id": "https://renardcommerce.com/#website",
         "name": "Renard Commerce",
         "url": "https://renardcommerce.com/",
         "inLanguage": "nl",
         "publisher": { "@id": "https://renardcommerce.com/#organization" }
       }
     ]
   }
   </script>
   Wijzig het @id, de naam en het KvK-nummer niet: de webshop gebruikt dezelfde.
   SWIXIS, JOURISE en STREADE nog niet als merk opnemen: die zijn nog niet te koop.

3. LOGO
   Zet C:\TECH\rc-webshop\merk\renard-commerce-logo-vierkant-512-wit.png in de site als /renard-commerce-logo.png (512 x 512, op wit; hetzelfde bestand staat op https://rcchoice.nl/renard-commerce-logo.png). Alleen voor Google; de zichtbare logo's blijven zoals ze zijn.

4. LINK NAAR DE WEBSHOP
   Knop "Webshop" bij RC Choice: https://shop.rcchoice.nl/ wordt https://rcchoice.nl/ (gewone link, geen nofollow). Zoek ook op andere plekken naar shop.rcchoice.nl.

5. SITEMAP EN ROBOTS
   - sitemap.xml: alleen adressen op https://renardcommerce.com die 200 geven en geen noindex hebben. lastmod = de dag van de laatste echte wijziging.
   - /swixis/, /jourise/ en /streade/ staan al goed: noindex en niet in de sitemap. Zo laten tot er een echte winkel is.
   - robots.txt blijft: alles toegestaan, met de regel Sitemap: https://renardcommerce.com/sitemap.xml.

6. CANONICAL
   Elke pagina een canonical op zichzelf, altijd https://renardcommerce.com/... (zonder www, niet .nl).
   Uitzondering: de 404-pagina heeft nu een canonical naar de homepage; haal die daar weg.

7. VOORSTEL, EERST LATEN ZIEN
   - Titel, nu alleen "Renard Commerce": bijvoorbeeld "Renard Commerce | Eigen merken, online verkocht".
   - og:title, og:description, og:url en og:image, zodat een gedeelde link er netjes uitziet.

CONTROLE NA LIVE
   curl -sI https://renardcommerce.nl/test?a=1      -> 301, Location: https://renardcommerce.com/test?a=1
   curl -sI https://www.renardcommerce.nl/          -> 301 naar https://renardcommerce.com/
   curl -sI https://www.renardcommerce.com/         -> 301 naar https://renardcommerce.com/
   curl -sI https://renardcommerce.com/             -> 200
   curl -sI https://renardcommerce.com/bestaatniet  -> 404
   curl -sI https://renardcommerce.com/renard-commerce-logo.png -> 200, image/png
   Contactformulier: alleen kijken of het laadt, niets versturen.
   https://search.google.com/test/rich-results met https://renardcommerce.com/ -> Organisatie geldig.
   Healthcheck in Coolify blijft groen (alleen kijken).

MELD AAN HET EIND: wat live staat, uitkomst van elke controle, en of http -> https nog 302 is (301 is netter; dat is een instelling in Coolify en dus een aparte vraag aan mij).
Search Console en Bing doet de webshop-chat. Zeg erbij als de sitemap opnieuw ingediend moet worden.
```
