# 100-puntenaudit webshop

Stand 25-12-2026, 15:35 UTC. Bron: Masterplanning RC CHOICE WEBSHOP (§4, Spoor A1-A9, §8, SEO-fase, beveiligingsfase).

- ✅ bewezen goed, met bewijs. **V** = vannacht zelf gemeten, **E** = eerder vastgelegd in `LIVEGANG.md` en vannacht niet opnieuw gemeten.
- 🔧 kan C zelf oplossen.
- ⏳ wacht op R.

**Score: 31 van de 44 punten bewezen goed (70 van de 100). 5 kan C zelf, 8 wachten op R of een ander.** Elk punt telt even zwaar.

## Winkel en product
| # | Punt | Stand | Bewijs of wat er nog moet |
|---|---|---|---|
| 1 | 166 producten met prijs en categorie | ✅ V | Winkel-API: 166 producten, 0 zonder prijs |
| 2 | Foto's | ✅ V | 0 van 166 zonder foto. De Masterplanning noemt er nog 10; dat is achterhaald. Of elke foto inhoudelijk klopt is niet bekeken |
| 3 | Teksten | ✅ V | 0 van 166 zonder omschrijving. Kwaliteit per product niet nagelezen |
| 4 | Gewicht | ✅ V | 166 van 166 gevuld. Juistheid niet gecontroleerd |
| 5 | Afmetingen | ⏳ | 0 van 166. rc-medusa #11 ligt klaar als proef; alleen nodig als E-Freight of ChannelDock erom vraagt |
| 6 | EAN | ✅ V | Barcode 166 van 166. Het losse EAN-veld is leeg, de shop en de feed gebruiken de barcode |
| 7 | Bestelbare voorraad | ⏳ | 14 van 166 bestelbaar |
| 8 | Zoeken, ook op EAN | ✅ V | #176. "netwerkkabel" gaf 2 van de 58, nu 58; "cat8 2m" gaf niets, nu 2 |
| 9 | Filters op categorie, lengte en aansluiting | ✅ V | Bestonden al; werken in de winkel en op categorieën |
| 10 | Te hoog paginanummer | ✅ V | #176: gaat naar de laatste pagina, ook met filters |
| 11 | 404 en foutpagina's | 🔧 | Status 404 en uitleg goed. Titel onder `/content/` valt weg in de browser: opgelost in #178 |
| 12 | Staffelkorting 4/8/12% | ⏳ | Gebouwd, staat achter een vlag |
| 13 | RC CHOICE-look, licht en donker, mobiel en desktop | ✅ E | |
| 14 | Geen Engelse restteksten | ✅ V | 22 pagina's gescand. Foutmeldingen van de backend zijn vertaald in #177 |

## Klantreis
| # | Punt | Stand | Bewijs of wat er nog moet |
|---|---|---|---|
| 15 | Winkelwagen en checkout tot de betaalstap, NL en BE | ✅ V | Smoke NL en BE groen na #176 |
| 16 | Betalen met Mollie | ✅ E | Echte iDEAL-betaling en terugbetaling, order #9 (16-12) |
| 17 | Orderstatus in het account | ✅ V (code) | #177: kwam uit de cache en kon tot een dag oud zijn. Niet met een echte klant bekeken |
| 18 | Track & trace in het account | 🔧 | #177: gebouwd, met een echte verzonden order nog te bekijken |
| 19 | Mijn gegevens | ✅ V (code) | #177: het e-mailformulier meldde succes maar wijzigde niets; vervangen door contact en een wachtwoordlink |
| 20 | Retour aanmelden | ⏳ | De knop verscheen nooit vanzelf en aanvragen werden nergens geregistreerd. Opgelost in #178; wacht op akkoord op de nieuwe klantmail |
| 21 | Herroepen | ✅ E | Pagina 200 (V); de mail is vannacht niet getest |
| 22 | Order-, verzend- en resetmail | ✅ E | Sjablonen en verzenders gelezen, Nederlands. Verzendmail met track & trace volgt bij de eerstvolgende order |
| 23 | Retouradres E-Freight | ✅ V | Vanadiumweg 13, Amersfoort staat centraal in `pages.ts` |
| 24 | Juridische en servicepagina's | ✅ V | Alle 7 geven 200. Inhoud niet juridisch getoetst |
| 25 | Cookiemelding met Consent Mode | ✅ E | |

## Techniek en livegang
| # | Punt | Stand | Bewijs of wat er nog moet |
|---|---|---|---|
| 26 | ChannelDock en E-Freight, één order per bestelling | ✅ E | Testorder #7 (11 t/m 13-12) |
| 27 | Oververkoop onmogelijk | ✅ E | Medusa weigert boven de voorraad; de voorraadsync met ChannelDock staat uit |
| 28 | Back-ups en terugzetten | ✅ E | Dagelijks, ook extern; terugzettest 24-12 |
| 29 | Uitrol zonder fouten | ✅ V | #176: 337 verzoeken, 0 fout |
| 30 | Bewaking start vanzelf | ⏳ | 0 geplande runs. Rooster vernieuwd in #176; anders een GitHub-token van R |
| 31 | Foutlogging | ⏳ | Alleen serverlogs. Een dienst als Sentry vraagt een account |
| 32 | Dashboard en facturatie | ⏳ | Domein van Codex |

## SEO
| # | Punt | Stand | Bewijs of wat er nog moet |
|---|---|---|---|
| 33 | Indexering, sitemap, canonicals | ✅ V | 96 adressen, 0 fouten |
| 34 | Redirects van oude domeinen | ✅ V | 34 van 34 |
| 35 | Structured data en feed | ✅ V | Feed, site en JSON-LD gelijk |
| 36 | Categorieteksten en koopgidsen | ✅ E | 9 categorieën, 16 gidsen |
| 37 | Snelheid op mobiel | 🔧 | Eerder 97 tot 100 (22-12). Na #176 en #177 opnieuw meten |
| 38 | Toegankelijkheid | 🔧 | axe op 12 extra paginasoorten: geen vaste fouten behalve de titel (11). Losse contrastmeldingen, waarschijnlijk door themawissels tussen tabs; één voor één overdoen |
| 39 | renardcommerce.nl in Search Console en Bing | ⏳ | Het TXT-record staat onder .com, niet onder .nl |

## Beveiliging
| # | Punt | Stand | Bewijs of wat er nog moet |
|---|---|---|---|
| 40 | Limiet op inloggen en herstel | ✅ E | |
| 41 | Headers en CSP op shop en API | ✅ E | |
| 42 | Tweestapsverificatie op de Medusa-admin | ✅ E | De andere diensten: zie `2fa-klikpaden.md` |
| 43 | Medusa actueel | ✅ E | 2.25.4 |
| 44 | Pakketupdates rc-medusa | 🔧 | #46, #47 en #48 bundelen; live na "ja" van R |
