# QA op alle schermen (26-12-2026)

Gemeten op 360, 390, 414, 768, 1024, 1280, 1440 en 1920 breed en op een liggende telefoon, licht en donker, op `/nl`, `/be`, `/fr` en `/en`. Hersteld in #194.

Na de uitrol op live nagemeten: 2.728 metingen, 0 keer scrollen opzij, 0 te kleine knoppen, 0 wazige of uitgerekte foto's, 0 verkeerde letters. OK = geen fout gevonden. Gefixt = fout gevonden, hersteld en opnieuw gemeten.

| Pagina | Telefoon (360-414) | Liggende telefoon | Tablet (768-1024) | Desktop (1280-1920) |
|---|---|---|---|---|
| Home | Gefixt: namen | Gefixt: header | Gefixt: scherpte, knoppen | Gefixt: namen |
| Winkel en categorie | Gefixt: namen | Gefixt: header | Gefixt: knoppen, namen | Gefixt: namen |
| Zoeken | Gefixt: namen | Gefixt: header | Gefixt: knoppen | Gefixt: namen |
| 14 productpagina's | Gefixt: knoppen, letter | Gefixt: knoppen, letter | Gefixt: scherpte, knoppen | Gefixt: letter, namen |
| Winkelwagen | Gefixt: namen, knoppen | Gefixt: knoppen | Gefixt: knoppen, namen | OK |
| Afrekenen tot de betaalstap | Gefixt: knoppen, letter | Gefixt: knoppen, letter | Gefixt: knoppen, letter | Gefixt: letter |
| Inloggen en registreren | Gefixt: letter | Gefixt: letter | Gefixt: knoppen, letter | Gefixt: letter |
| Account en bestellingen (testgegevens) | Gefixt: scrollen opzij, donker, taal | Gefixt: donker, taal | Gefixt: donker, taal | Gefixt: donker, taal |
| Retour en herroepen | Gefixt: conceptlabel FR/EN | Gefixt: conceptlabel | Gefixt: conceptlabel, knoppen | Gefixt: conceptlabel |
| Klantenservice en gidsen | OK | Gefixt: header | Gefixt: knoppen | OK |
| Juridische pagina's | OK | Gefixt: header | Gefixt: knoppen | OK |
| 404 | Gefixt: taal, contrast | Gefixt: taal, contrast | Gefixt: taal, contrast | Gefixt: taal, contrast |

Namen = afgekapte productnamen. Knoppen = knoppen of links kleiner dan 44 px. Letter = verkeerd lettertype. Scherpte = wazige foto's op precies 1024 px.

## Duits en de nieuwe startpagina (#196 en #197)

Duits stond op 26-12-2026 kort uit en is weer live. De leveringsmelding op `/de` is gemeten op 320, 390, 768 en 1280 px en op een liggende telefoon, licht en donker: overal één regel, niets loopt over de rand.

`/de` is na het live zetten op dezelfde schermen gemeten: geen zijwaarts scrollen, geen te kleine knoppen, geen wazige foto's en geen afgekapte tekst buiten de lange productnamen. Hersteld: de footer was op 1024 px te krap voor lange Duitse woorden. De startpagina op de telefoon is in alle vijf de talen gemeten, licht en donker.

## iPhone (Safari) en Android (#201)

Gemeten op live, na de uitrol, met WebKit (de motor van Safari: iPhone SE, 15, 15 Pro Max liggend, iPad Mini) en Chromium (Android). Alle sitemap-pagina's en een aankoop tot en met de betaalmethodes, op vijf adressen. Workflow `toestellen`, run 51955328475.

| Adres | Safari-motor | Android | Tot de betaalmethodes |
|---|---|---|---|
| `/nl` | OK | OK | OK |
| `/be` | OK | OK | OK |
| `/fr` | OK | OK | OK |
| `/en` | OK | OK | OK |
| `/de` | OK | OK | OK |

Hersteld: invulvelden waren 14 en 15 px, waardoor een iPhone inzoomt; de winkelwagenknop en enkele lange woorden braken af op 320 px; de stille React-fout (1 tot 9 keer per run) kwam na de reparatie 0 keer voor.

## Lighthouse mobiel, live

| Pagina | Prestaties | Toegankelijkheid | Best practices | SEO |
|---|---|---|---|---|
| Home `/nl` (na #196) | 94 | 100 | 100 | 100 |
| Home `/de` | 93 | 100 | 100 | 100 |
| Categorie `/fr` | 94 | 100 | 100 | 100 |
| Product `/fr` | 98 | 100 | 100 | 100 |
| Winkel `/en` | 95 | 100 | 100 | 100 |
| Contact `/fr` | 96 | 100 | 100 | 100 |
| Winkelwagen `/be` | 96 | 100 | 100 | noindex, bewust |
| Afrekenen `/nl` | 93 | 100 | 100 | noindex, bewust |
| Inloggen `/nl` | 94 | 100 | 100 | noindex, bewust |

Toetsenbord, live: 40 keer een pagina doorlopen met Tab (vijf paginatypen, vier adressen, telefoon en desktop). Focus is overal zichtbaar en valt niet onder de vaste balk; de taalkiezer opent met Enter en sluit met Escape.

## Bekend, niet hersteld
- ~~Stille React-melding (#418)~~: oorzaak gevonden en hersteld in #201, zie `src/lib/react-hydratie.js`.
- **Lange productnamen** worden op de productkaart na drie regels afgekapt. De lengte staat er apart bij; de productpagina en de winkelwagen tonen de hele naam.

## Niet getest
Echte telefoons. Safari is sinds 26-12 getest met WebKit (hieronder), niet op een iPhone zelf. De ingelogde pagina's zijn alleen lokaal gemeten, met testgegevens.
