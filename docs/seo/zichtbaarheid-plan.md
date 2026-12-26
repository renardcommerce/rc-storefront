# Gratis zichtbaarheid: SEO-content en kennisbank

Plan van 21-12-2026. Bronnen: Search Console (`sc-domain:rcchoice.nl`), onze eigen productdata in Medusa en alleen-lezen onderzoek naar Nederlandse kabelshops. Niets is van andere sites overgenomen.

## 1. Waar we staan (Search Console, 21-12)

De property is nieuw (data vanaf 16-12), dus de cijfers zeggen nog weinig:

- 7 vertoningen, 0 klikken, gemiddelde positie 8.
- 3 zoekopdrachten: `koppelstuk internetkabel`, `rc choice`, `rsonline nl`.
- Pagina's met vertoningen: `/nl` (4), `/`, `www.rcchoice.nl/` en het koppelstuk 1 naar 2 op `/be`.
- Indexering: 30 pagina's geïndexeerd, 33 niet (10 omleidingen, 15 oude 404's in validatie, 5 "gecrawld, niet geïndexeerd", 2 dubbel, 1 alternatief).

Conclusie: er is nog geen zoekdata om op te sturen. De keuzes hieronder komen uit wat we verkopen en uit hoe gespecialiseerde shops hun pagina's opbouwen. **Meetmoment:** over 4 weken de zoekopdrachten opnieuw uitlezen en de lijst van koopgidsen daarop bijstellen.

## 2. Wat andere kabelshops doen (alleen gelezen)

Bekeken: kabelshop.nl, netwerkkabel.eu, netwerkkabelshop.nl (deels) en kabeltje.com (deels).
**Niet gelukt:** allekabels.nl weigert automatische verzoeken (403); daarvan zijn alleen titels en URL's uit zoekresultaten gezien. kabeldirect.nl en danicom.nl blokkeerden ook. Structured data, title-tags en meta descriptions van andere shops waren niet uit te lezen; daarover staat hier dus niets.

Patronen die bij meerdere shops terugkomen:

- Korte intro (50 tot 100 woorden) boven de producten, de lange uitleg eronder.
- H1 is de kale categorienaam; het woord "kopen" staat in de title en in een tussenkop.
- Tussenkoppen in vraagvorm, die de zoekvraag spiegelen.
- Een FAQ-blok onderaan de categorie of de gids (2 tot 9 vragen).
- Een vergelijkingstabel van de CAT-types of HDMI-versies.
- Subcategorieën op zoekintentie: per CAT, plat, afscherming, lengte, buiten. "DisplayPort naar HDMI" is bij grote shops een eigen pagina.
- Per hoofdonderwerp één lange gids, die heen en weer linkt met de categorie en met producten.
- Kruimelpad op elke pagina; filters op lengte, kleur, type en snelheid.

Wat we bewust niet overnemen: dezelfde tekst twee keer op één pagina, en pagina's per provider of per lengte waar we geen eigen aanbod voor hebben.

## 3. Kansenlijst, op impact

| # | Kans | Impact | Moeite | Wie |
|---|---|---|---|---|
| 1 | Tekst en FAQ volgens het sjabloon op elke categorie met bestelbare producten (Netwerkkabels is de proef; daarna DisplayPort, CAT8, CAT6, Koppelstukken, Mini DisplayPort) | Hoog | Laag | C, na "ja" van R per pagina |
| 2 | Kennisbank met 10 koopgidsen (sectie 5), elk gelinkt met de categorie en 2 à 3 producten | Hoog | Midden | C schrijft, R keurt |
| 3 | Twee ingangen op zoekintentie: "Platte netwerkkabels" en "DisplayPort naar HDMI" | Hoog | Laag | R (nieuwe categorie in Medusa) + C (tekst) |
| 4 | Voorraad: 14 van de 166 producten zijn bestelbaar. Een pagina zonder bestelbaar product levert geen klant op, hoe goed de tekst ook is | Hoog | n.v.t. | R |
| 5 | Title met koopintentie op categorieën ("Netwerkkabels kopen" in plaats van alleen de naam) | Midden | Laag | C |
| 6 | Specificatietabel op de productpagina (categorie, snelheid, uitvoering, lengte, kleur). De metadata in Medusa is nu leeg; de waarden staan alleen in de titel | Midden | Midden | R (productdata) + C (weergave) |
| 7 | Niches waar grote shops weinig over schrijven: platte kabels, de richting van een DisplayPort-HDMI-adapter, 4K op 30 of 60 Hz | Midden | Laag | C, via de gidsen |
| 8 | Links naar de kennisbank in de footer en vanuit elke categorie ("Verder kijken") | Midden | Laag | C |
| 9 | Structured data aanvullen: Organization en WebSite op de homepage, ItemList op categorieën (Product en BreadcrumbList zijn er al) | Laag tot midden | Laag | C |
| 10 | Auteur en "bijgewerkt op" bij elke gids | Laag | Laag | C |

**Eerlijk over FAQ-structured data:** Google toont FAQ-uitklaptekst in de zoekresultaten sinds 2023 alleen nog bij overheids- en gezondheidssites. De `FAQPage`-markering levert bij ons dus geen extra regels in Google op. Ze is wel correct, kost niets en wordt gelezen door Bing en door AI-zoekfuncties. De winst zit in de zichtbare tekst.

## 4. Voorstel categoriestructuur

Alleen waar we producten hebben. Tussen haakjes: bestelbaar / totaal (21-12).

```
Netwerkkabels (7/58)                    ← proefpagina met tekst en FAQ
├─ CAT6 (1/22)
├─ CAT7 (0/11)
├─ CAT8 (5/22)
└─ Koppelstukken & splitters (1/2)
Audio & Video (7/86)
├─ DisplayPort (6/26)
├─ Mini DisplayPort (1/11)
├─ HDMI (0/20) → Mini HDMI (0/3), Micro HDMI (0/3)
└─ USB-C Video (0/29)
USB-kabels (0/22) → USB 2.0, USB 3.0 (0/18), USB-C (0/4)
```

Voorstel:

1. **De boom blijft zoals hij is.** Hij volgt het kabeltype, en zo zoeken mensen ook. Geen losse categorieën per lengte of kleur: daar zijn de filters voor, en zulke pagina's zouden bij ons leeg of dubbel zijn.
2. **Tekst volgens het sjabloon** (zie `categorie-sjabloon.md`) in deze volgorde: Netwerkkabels (gedaan), DisplayPort, CAT8, CAT6, Koppelstukken, Mini DisplayPort, Audio & Video. Dat zijn de categorieën met bestelbare producten.
3. **Twee extra ingangen waar de zoekvraag anders is dan onze boom** (vraagt een nieuwe categorie in Medusa, dus akkoord van R):
   - *Platte netwerkkabels*: CAT6, CAT7 en CAT8 plat staan nu verspreid over drie categorieën.
   - *DisplayPort naar HDMI*: 5 van de 6 bestelbare DisplayPort-producten; nu alleen te vinden via het filter "aansluiting".
4. **Categorieën zonder bestelbaar product** (HDMI, USB-C Video, USB-kabels, CAT7) krijgen pas tekst als er voorraad is. Ze staan al niet in het menu.
5. **De USB 3.0 naar Ethernet-adapter** staat los in Netwerkkabels. Geen eigen categorie voor één product.

## 5. Top 10 koopgidsen

Kennisbank onder `/nl/content/…` (en `/be/…`), elk 400 tot 700 woorden, eigen tekst, met links naar de categorie en 2 à 3 producten. Volgorde = prioriteit: eerst waar we bestelbare producten hebben.

| # | Titel | Doel-zoekwoord | Linkt naar |
|---|---|---|---|
| 1 | Welke netwerkkabel heb ik nodig? | welke netwerkkabel heb ik nodig | Netwerkkabels, CAT6, CAT8 |
| 2 | CAT6, CAT7 of CAT8: wat is het verschil? | verschil cat6 cat7 cat8 | CAT6, CAT7, CAT8 |
| 3 | Netwerkkabel verlengen: zo werkt een koppelstuk | netwerkkabel verlengen (ook: koppelstuk internetkabel) | Koppelstukken |
| 4 | Platte of ronde netwerkkabel: wat kies je? | platte netwerkkabel | Netwerkkabels, CAT8 |
| 5 | DisplayPort naar HDMI: kabel of adapter? | displayport naar hdmi | DisplayPort |
| 6 | 4K op 30 Hz of 60 Hz: welke DisplayPort-HDMI-kabel? | displayport naar hdmi 4k 60hz | DisplayPort |
| 7 | Laptop of pc aansluiten op een tv of monitor | laptop aansluiten op tv | DisplayPort, Mini DisplayPort |
| 8 | Mini DisplayPort naar HDMI: waar moet je op letten? | mini displayport naar hdmi | Mini DisplayPort |
| 9 | Oude monitor of beamer aansluiten: DisplayPort naar VGA | displayport naar vga | DisplayPort |
| 10 | Wifi of kabel voor gamen, streamen en thuiswerken? | internetkabel of wifi | Netwerkkabels |

Gids 3 sluit aan op de enige inhoudelijke zoekopdracht die Search Console nu laat zien.

**Stand ronde 2 (21-12-2026):** alle 10 gidsen staan als concept in de code (`src/lib/content/guides.ts` voor 1 t/m 3, `guide-texts.ts` voor 4 t/m 10). Een concept is bereikbaar via de link, is `noindex`, staat niet in de sitemap en wordt nergens vanaf een gewone pagina gelinkt. Onder elke conceptgids staat de lijst "Alle koopgidsen (concept)", zodat R ze achter elkaar kan lezen. Publiceren gaat per gids: `concept: false` en linken vanuit de categorie.

| # | Pad (na `/nl` of `/be`) |
|---|---|
| 1 | `/content/welke-netwerkkabel-heb-ik-nodig` |
| 2 | `/content/verschil-cat6-cat7-cat8` |
| 3 | `/content/netwerkkabel-verlengen` |
| 4 | `/content/platte-of-ronde-netwerkkabel` |
| 5 | `/content/displayport-naar-hdmi-kabel-of-adapter` |
| 6 | `/content/4k-30hz-of-60hz-displayport-naar-hdmi` |
| 7 | `/content/laptop-aansluiten-op-tv-of-monitor` |
| 8 | `/content/mini-displayport-naar-hdmi-waar-op-letten` |
| 9 | `/content/displayport-naar-vga-oude-monitor-of-beamer` |
| 10 | `/content/wifi-of-kabel` |
| 11 | `/content/displayport-naar-hdmi-geen-beeld` |
| 12 | `/content/maximale-lengte-netwerkkabel` |
| 13 | `/content/netwerkkabel-splitsen` |
| 14 | `/content/cat6-snelheid` |
| 15 | `/content/netwerkkabel-wegwerken` |
| 16 | `/content/displayport-naar-hdmi-geen-geluid` |

**Nagelezen op 22-12-2026:** alle 10 gidsen zijn zin voor zin getoetst aan de titels en omschrijvingen van de 166 producten in Medusa (snelheden, lengtes, kleuren, aansluitingen, richting, geluid, meegeleverd of niet). De cijfers klopten; aangepast zijn zinnen die sterker waren dan de data ("zonder software" waar de omschrijving "meestal" zegt, de USB-voeding van HDMI naar DisplayPort, "niet hoeven te vervangen") en een paar onduidelijke zinnen. Algemene uitleg die niet uit de productdata komt en bewust is blijven staan: wat hertz is, dat een kabel voor een hoger beeld ook op een lager scherm werkt, dat de langzaamste schakel de snelheid bepaalt, en "dun en buigzaam" voor de platte kabel.

**Gepubliceerd op 22-12-2026 (#112):** gids 1 t/m 6 en 8 t/m 10. Gids 7 volgde op 24-12 (#138), gids 11 en 12 ook op 24-12 (#159) en gids 13 t/m 16 op 25-12 (#167) en gids 17 t/m 19 op 26-12 (#201). Elke gepubliceerde gids staat in de sitemap (NL en BE) en is gelinkt in het blok "Koopgidsen" op de categorieën uit het veld `categories`.

**Kanttekening bij gids 7** (laptop aansluiten op tv): de gids behandelt alleen DisplayPort en Mini DisplayPort, omdat we alleen daar bestelbare producten voor hebben. De meeste laptops hebben HDMI of USB-C. De gids zegt dat nu eerlijk, maar sluit daardoor minder goed aan op het zoekwoord. Advies: als laatste publiceren, of pas als er HDMI- of USB-C-kabels op voorraad zijn.

**Gids 7 herschreven op 24-12-2026 (#127):** de titel is nu "Laptop of pc met DisplayPort aansluiten op een tv of monitor" en de gids noemt alleen producten die we verkopen. Titel en inhoud passen nu bij elkaar; het adres is gelijk gebleven. Gepubliceerd op 24-12 na "ja" van R (#138).

**Meta descriptions (24-12-2026, #125):** elk van de 14 bestelbare producten heeft een eigen omschrijving (veld `meta` in `product-texts.ts`). `node scripts/seo-check.mjs` meldt dubbele titels en omschrijvingen.

## 5a. Productpagina's en homepage (ronde 2)

- **Productpagina's:** de 14 bestelbare producten hebben een eigen specificatietabel, een blok "Geschikt voor" (met "Niet geschikt voor") en 3 of 4 vragen. Tekst: `src/lib/content/product-texts.ts`, sleutel = de handle van het product. Elke waarde komt uit de titel of de omschrijving van dat product in Medusa; wat daar niet staat (kleur van een DisplayPort-kabel, lengte van een adapter) staat ook niet in de tabel. Een product zonder blok houdt de afgeleide specificaties en krijgt geen FAQ. Wordt een ander product bestelbaar, dan komt er een blok bij.
- **Structured data:** `FAQPage` op de productpagina, alleen waar de vragen zichtbaar staan, met dezelfde tekst.
- **Homepage:** korte intro met links naar Netwerkkabels en Audio & Video en hun subcategorieën met tekst. Tekst: `src/lib/content/home.ts`.
- **CAT6 en 10 Gbps:** de gids over CAT6, CAT7 en CAT8 en de categorieën CAT6 en Netwerkkabels noemen dat de CAT6-standaard op korte afstand (tot ongeveer 55 meter) tot 10 Gbps aankan. Dat komt niet uit onze productdata; daarom staat er direct achter dat onze CAT6-kabels zijn opgegeven tot 1000 Mbps. Tabellen en de productpagina houden 1000 Mbps.

## 6. Sjabloon categoriepagina

Zie `docs/seo/categorie-sjabloon.md`. Proefpagina: Netwerkkabels.
