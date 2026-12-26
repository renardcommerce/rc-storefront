# 100-puntenaudit webshop

Stand 26-12-2026. Bron: Masterplanning RC CHOICE WEBSHOP (§4, Spoor A1-A9, §8, SEO-fase, beveiligingsfase).

- ✅ bewezen goed, met bewijs. **V** = op 25-12 zelf gemeten, **E** = eerder vastgelegd in `LIVEGANG.md` en niet opnieuw gemeten.
- 🔧 kan C zelf oplossen.
- ⏳ wacht op R of op een echte order.
- ☑️ afgerond of verplaatst door een besluit van R; telt niet meer mee.

**Stand: 100% binnen scope. Fase afgerond op 26-12-2026 (besluit R, Masterplanning).**

| Wat | Aantal | Punten |
|---|---|---|
| Bewezen goed | 40 | alle andere punten |
| Afgerond: bewust besluit Renard | 2 | 5 en 7 |
| Verplaatst naar project RC DASHBOARD (Codex) | 1 | 32 |
| Sluit bij eerste echte order | 1 | 18 |

Punt 18 is gebouwd, maar nog niet met een echte verzonden order bekeken.

## Winkel en product
| # | Punt | Stand | Bewijs of wat er nog moet |
|---|---|---|---|
| 1 | 166 producten met prijs en categorie | ✅ V | Winkel-API: 166 producten, 0 zonder prijs |
| 2 | Foto's | ✅ V | 0 van 166 zonder foto. De Masterplanning noemt er nog 10; dat is achterhaald. Of elke foto inhoudelijk klopt is niet bekeken |
| 3 | Teksten | ✅ V | 0 van 166 zonder omschrijving. Kwaliteit per product niet nagelezen |
| 4 | Gewicht | ✅ V | 166 van 166 gevuld. Juistheid niet gecontroleerd |
| 5 | Afmetingen | ☑️ | **Afgerond: bewust besluit Renard** (niets doen). 0 van 166 gevuld; rc-medusa #11 blijft liggen als proef |
| 6 | EAN | ✅ V | Barcode 166 van 166. Het losse EAN-veld is leeg, de shop en de feed gebruiken de barcode |
| 7 | Bestelbare voorraad | ☑️ | **Afgerond: bewust besluit Renard** (blijft 14 van 166 bestelbaar) |
| 8 | Zoeken, ook op EAN | ✅ V | #176. "netwerkkabel" gaf 2 van de 58, nu 58; "cat8 2m" gaf niets, nu 2 |
| 9 | Filters op categorie, lengte en aansluiting | ✅ V | Bestonden al; werken in de winkel en op categorieën |
| 10 | Te hoog paginanummer | ✅ V | #176: gaat naar de laatste pagina, ook met filters |
| 11 | 404 en foutpagina's | ✅ V | Status 404, uitleg en browsertitel goed, ook onder `/content/` (#178) |
| 12 | Staffelkorting 4/8/12% | ✅ V | **Staat live en klopt op de cent.** NL en BE, aantallen 1, 2, 3, 4, 7 en 8 nagerekend in de winkelwagen. De eerdere regel "achter een vlag" was fout: de vlag staat standaard aan |
| 13 | RC CHOICE-look, licht en donker, mobiel en desktop | ✅ E | |
| 14 | Geen Engelse restteksten | ✅ V | 22 pagina's gescand. Foutmeldingen van de backend zijn vertaald in #177 |

## Klantreis
| # | Punt | Stand | Bewijs of wat er nog moet |
|---|---|---|---|
| 15 | Winkelwagen en checkout tot de betaalstap, NL, BE, FR en EN | ✅ V | Smoke op alle vier groen na #181 en na de backend-redeploy |
| 16 | Betalen met Mollie | ✅ E | Echte iDEAL-betaling en terugbetaling, order #9 (16-12) |
| 17 | Orderstatus in het account | ✅ V (code) | #177: kwam uit de cache en kon tot een dag oud zijn. Niet met een echte klant bekeken |
| 18 | Track & trace in het account | ⏳ | **Sluit bij eerste echte order.** #177: gebouwd; controleren zodra de eerste klantorder is verzonden |
| 19 | Mijn gegevens | ✅ V (code) | #177: het e-mailformulier meldde succes maar wijzigde niets; vervangen door contact en een wachtwoordlink |
| 20 | Retour aanmelden | ✅ V (proef) | #178 live. Knop, formulier en klantmail getest met een nagemaakte order; de mail kwam aan, met het juiste retouradres. Nog niet met een echte order op de live shop |
| 21 | Herroepen | ✅ E | Pagina 200 (V); de mail is vannacht niet getest |
| 22 | Order-, verzend- en resetmail | ✅ E | Nederlands, Frans en Engels. Franse wachtwoordmail echt verstuurd en gelezen (25-12). Verzendmail met track & trace volgt bij de eerstvolgende order |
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
| 30 | Bewaking start vanzelf | ✅ V | Sinds 26-12 elke 15 minuten via een geplande taak in Coolify: op 25-12 om 18:45:04 en 19:00:08 UTC vanzelf gestart en groen |
| 31 | Foutlogging | ✅ V | #189: eigen telling zonder externe dienst, met een GitHub-issue als alarm. Vond op de eerste dag een echte fout. Zie `foutlogging.md` |
| 32 | Dashboard en facturatie | ☑️ | **Verplaatst naar project RC DASHBOARD (Codex)** |

## SEO
| # | Punt | Stand | Bewijs of wat er nog moet |
|---|---|---|---|
| 33 | Indexering, sitemap, canonicals, hreflang | ✅ V | 192 adressen (48 per taal), 0 fouten; elke hreflang heeft een teruglink |
| 34 | Redirects van oude domeinen | ✅ V | 34 van 34 |
| 35 | Structured data en feed | ✅ V | Feed, site en JSON-LD gelijk |
| 36 | Categorieteksten en koopgidsen | ✅ E | 9 categorieën, 19 gidsen in vier talen (#201) |
| 37 | Snelheid op mobiel | ✅ V | Core Web Vitals op 9 paginasoorten groen in het lab (26-12, `seo/structured-data.md`). Lighthouse 12, live: product 99, winkelwagen 97, home 95, categorie 95, checkout 94 en 95. LCP 1,7 tot 3,0 s, CLS 0. Het grootste element is bijna overal de tekst van de cookiebalk |
| 38 | Toegankelijkheid | ✅ V | axe op 12 paginasoorten, licht en donker, één voor één: 0 fouten. Alleen het grote decoratieve cijfer op de 404-pagina heeft weinig contrast; de titel eronder zegt hetzelfde |
| 39 | renardcommerce.nl in Search Console en Bing | ✅ V | In beide geverifieerd en sitemap ingediend; Bing: Success, 1 pagina |

## Beveiliging
| # | Punt | Stand | Bewijs of wat er nog moet |
|---|---|---|---|
| 40 | Limiet op inloggen en herstel | ✅ E | |
| 41 | Headers en CSP op shop en API | ✅ E | |
| 42 | Tweestapsverificatie op de Medusa-admin | ✅ E | De andere diensten: zie `2fa-klikpaden.md` |
| 43 | Medusa actueel | ✅ E | 2.25.4 |
| 44 | Pakketupdates rc-medusa | ✅ V | #49 live sinds 25-12, samen met #50 |
