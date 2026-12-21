# Sjabloon categoriepagina

Vast sjabloon voor elke categoriepagina met eigen tekst. De proefpagina is **Netwerkkabels** (`/nl/categories/netwerkkabels` en `/be/…`).
Tekst staat in `src/lib/content/categories.ts`, de weergave in `src/modules/categories/components/category-content.tsx`.

## Opbouw (van boven naar beneden)

| # | Blok | Regels |
|---|---|---|
| 1 | **H1**: de categorienaam | Eén H1. Naam zoals mensen zoeken ("Netwerkkabels", niet "Networking"). |
| 2 | **Intro** (1 à 2 zinnen, 80–170 tekens) | Zegt wat hier te koop is en voor wie. Is ook de meta description. Geen prijs, geen voorraad. |
| 3 | **Subcategorieën** (knoppen) | Alleen bestaande categorieën. Komt uit Medusa. |
| 4 | **Filters + producten** | Bestelbare producten staan vooraan. Filters: lengte, aansluiting. |
| 5 | **Uitleg** (2–4 blokken met een H2) | Helpt kiezen: welke heb ik nodig, verschil tussen varianten, lengte. Per blok max. 2 korte alinea's of een lijstje. |
| 6 | **Vergelijkingstabel** (optioneel) | Eén rij per variant die we echt verkopen. Waarden letterlijk uit de productdata. |
| 7 | **FAQ** (4–8 vragen, H2) | Echte koopvragen, antwoord in 1–3 zinnen. Laatste vraag: verzending en levertijd (uit de gedeelde constanten). |
| 8 | **Verder kijken** (links) | Naar subcategorieën, verwante categorieën en de verzendpagina. Later ook naar koopgidsen. |

Blok 5 t/m 8 staan **onder** de producten: wie wil kopen ziet eerst producten, wie twijfelt vindt de uitleg.

## Techniek

- Tekst en FAQ staan alleen op **pagina 1 zonder filters**. Vervolgpagina's (`?page=2`) en gefilterde lijsten blijven kale productlijsten; gefilterde lijsten zijn `noindex`.
- **Structured data:** `BreadcrumbList` (Home > bovenliggende categorie > categorie) op elke categoriepagina, `FAQPage` alleen waar de FAQ zichtbaar staat. De JSON-LD bevat exact dezelfde vragen en antwoorden als de pagina.
- **NL en BE:** dezelfde tekst; canonical en hreflang per land komen uit de bestaande SEO-laag.
- Geen JavaScript nodig: de FAQ gebruikt `<details>`.

## Schrijfregels

1. **Eigen tekst.** Niets overnemen van andere shops, ook niet herschreven per zin.
2. **Specificaties alleen uit onze productdata** (titel en omschrijving in Medusa). Verkopen we het niet, dan noemen we het niet.
3. **Geen prijzen of voorraad** in vaste tekst. Verzendkosten en levertijd via `SHIPPING_COST_TEXT`, `FREE_SHIPPING_THRESHOLD` en `levertijdTekst()`.
4. **Eerlijk over grenzen.** Voorbeeld: "tot 40 Gbps" alleen met de toevoeging dat de rest van het netwerk dat ook moet aankunnen; een koppelstuk 1 naar 2 is geen switch.
5. **Gewone woorden**, je-vorm, korte zinnen. Noem de synoniemen één keer (netwerkkabel, internetkabel, ethernetkabel, UTP-kabel).
6. **Platte tekst**, geen HTML in de content.

## Nieuwe categorie toevoegen

1. Controleer in Medusa welke varianten, lengtes en kleuren de categorie echt heeft.
2. Voeg een blok toe aan `CONTENT` in `src/lib/content/categories.ts` (sleutel = handle van de categorie).
3. Zet een test met de specificaties in `src/lib/content/categories.test.ts`.
4. Controleer in de preview: 1 H1, tekst onder de producten, FAQ klapt open, 375 px zonder horizontaal scrollen, JSON-LD `FAQPage` + `BreadcrumbList`.
5. Zichtbare wijziging: demo en "ja" van R vóór de merge.
