# Livegang shop.rcchoice.nl: checklist

Stand: 8 december 2026, middag. Per punt: wie, wat, en hoe het terug kan.
**R** = Renard (handen, sleutels, akkoord). **C** = Claude (code, PR's, controle).
Een vinkje zetten we pas na een live-controle.

## Kort: wat staat nog open tot 100% live

| Punt | Wie | Status |
|---|---|---|
| Redis aan | R in Coolify → C checkt | Bereikbaarheid OK; aanzetten nog niet bevestigd (B14) |
| CORS: `AUTH_CORS` werkt nog niet | R in Coolify → C meet | Store en admin goed, auth nog op standaardwaarde (B6) |
| Bestellijst: € 0,00 bij geannuleerde orders | R: "ja" → C merget | PR #68 klaar, wacht op akkoord |
| Bancontact | Mollie (goedkeuring) → R vinkt aan → testorder | Wacht op Mollie |
| Mollie live-key | R | Na B3 (B8) |
| E-Freight / ChannelDock | R levert gegevens, C zet aan | Staat UIT (spoor C) |
| Juridische check + CONCEPT-labels weg | R (jurist) → C (visueel, met akkoord) | Open (B9) |
| Redirect `rcchoice.nl` → shop | R | Open (B10) |
| Indexering aan | R (akkoord) → C | UIT, blijft uit tot akkoord (B11) |
| Echte testorder via E-Freight | R | Na spoor C (B12) |

## A. Klaar (live gecontroleerd)

- [x] Ontbindingsknop, modelformulier, retour/herroeping, voorwaarden, privacy, bedrijfsgegevens (#53)
- [x] Mailen van ontbindingen via Resend; testmails `RC-ONT-TEST-0001` volgens Resend afgeleverd (5-12)
- [x] Btw zichtbaar in de winkelwagen (#56)
- [x] Categorieën licht opgehaald: 4,5 MB → 14 kB (#57)
- [x] Security-headers: CSP, HSTS, nosniff, frame/referrer/permissions (#58)
- [x] Kleinere JS-bundle (home 341 → 113 kB) en vlaggen zonder jsdelivr (#60)
- [x] Lighthouse mobiel live (6-12): home 100, categorie 99, product 98–99; a11y en best practices 100
- [x] `/api/health` voor de Coolify-healthcheck (#54)
- [x] Geen tracking-cookies, dus geen cookiebanner nodig
- [x] Staffelkorting 2/4/8 st = 4/8/12% (rc-medusa #8, storefront #62). Live getest 7-12: 2 st −€ 1,20, 4 st −€ 4,78, 8 st −€ 14,35
- [x] Rate-limit op inloggen/registreren/reset (rc-medusa #15), admin-login werkt
- [x] Mollie-bedragen bij annuleren/terugbetalen (rc-medusa #16), Google Pay met terugval op creditcard (rc-medusa #17)
- [x] Checkout: iDEAL, Bancontact, Creditcard, Apple Pay, Google Pay, PayPal met logo's; NL begint met iDEAL, BE met Bancontact (#63). Geen Klarna
- [x] Inloggen/registreren met gevulde of afgerekende winkelwagen (#65) + vaste integratietest (rc-medusa #18)
- [x] Orderbevestigingsmail met juiste regelbedragen, aantallen en btw (rc-medusa #19 + #20, getest met #6 op 8-12)
- [x] Annuleren + terugbetalen per methode: #3 Creditcard, #4 PayPal, #5 Google Pay, #6 iDEAL staan op Refunded (8-12)
- [x] Donkere modus, volgt standaard het apparaat; knop in de header (#67, live 8-12)
- [x] Redis bereikbaar vanuit rc-medusa (ping vanuit de Coolify-terminal: OK, 8-12)

### Testbetalingen (Mollie testmodus, read-only gecontroleerd in Medusa)

| Order | Methode | Bedrag | Btw | Korting | Verzending | Provider | Status |
|---|---|---|---|---|---|---|---|
| #1 (7-12) | iDEAL | € 25,90 | € 4,50 (NL21) | geen | € 6,95 | `pp_mollie_ideal` | betaald; geannuleerd, maar terugbetaling faalde (fix #16) |
| #3 (7-12) | Creditcard | € 36,38 | € 6,31 (NL21) | STAFFEL-2: −€ 1,52 (2 × € 18,95) | gratis | `pp_mollie_creditcard` | betaald + captured |
| #4 (7-12) | PayPal | € 25,90 | € 4,50 (NL21) | geen | € 6,95 | `pp_mollie_paypal` | betaald + captured |
| #5 (7-12) | Google Pay | € 25,90 | € 4,50 (NL21) | geen | € 6,95 | `pp_mollie_googlepay`, bij Mollie als `creditcard` (terugval werkt) | betaald; geannuleerd + terugbetaald (8-12) |
| #6 (8-12) | iDEAL | € 25,90 | € 4,50 (NL21) | geen | € 6,95 | `pp_mollie_ideal` | betaald; geannuleerd + terugbetaald (8-12) |

#3 en #4 zijn op 8-12 ook geannuleerd en terugbetaald. Medusa: `canceled` / `refunded` met een Mollie-refund-id per betaling (status bij aanmaken "pending"; Mollie-dashboard niet door C gezien). #1 blijft staan (van vóór fix #16).

Mail: #1–#5 toonden € 0,00 per regel; opgelost met rc-medusa #19 en #20. De mail van #6 is goed (regelbedrag, aantal, btw, geen dubbele productnaam).

Nog niet getest: Apple Pay (alleen iPhone/Safari), Bancontact (wacht op Mollie).

## B. Vóór livegang

| # | Wat | Wie | Hoe | Terugdraaien |
|---|---|---|---|---|
| B1 | ~~Testmails ontbinding~~ afgeleverd (zie A) | | | |
| B2 | Healthcheck storefront aan | R → C checkt | Zie [deploy/healthcheck.md](deploy/healthcheck.md). Eerst in de Coolify-terminal `command -v curl wget` | Healthcheck uit + redeploy |
| B3 | ~~Terugbetalen per methode~~ klaar (zie A) | | | |
| B4 | ~~Staffelkorting~~ klaar | | Uitzetten: promoties STAFFEL-2/4/8 inactief; strook verbergen met `NEXT_PUBLIC_SHOW_TIER_DISCOUNT=false` + redeploy | |
| B5 | ~~Rate-limit inloggen~~ klaar | | Noodgeval: `AUTH_RATE_LIMIT=false` + redeploy | |
| B6 | CORS opschonen (rc-medusa env) | R → C checkt | Zie hieronder | Oude waarden terug + redeploy |
| B7 | Resend: valt de doorgifte onder EU-VS DPF of SCC? | R | Resend-DPA nakijken; zo nodig privacytekst aanpassen (C) | n.v.t. |
| B8 | Mollie live-key | R | Na B3: Coolify rc-medusa `MOLLIE_API_KEY=live_…` + redeploy; in Mollie live alle 6 methodes actief (Bancontact na goedkeuring). Eerste echte order klein houden en terugbetalen | Testkey terug + redeploy |
| B9 | Juridische check AV en privacy | R (jurist) | Daarna haalt C de CONCEPT-labels weg (visueel, met akkoord) | Labels terug via revert |
| B10 | Redirect `rcchoice.nl` → `https://shop.rcchoice.nl` | R | DNS/Coolify (Traefik redirect, 301) | Redirect weg |
| B11 | Indexering aan | R (akkoord) → C | Storefront `NEXT_PUBLIC_SITE_INDEXABLE=true` en `NEXT_PUBLIC_SEO_ENABLED=true` + redeploy; daarna sitemap in Google Search Console | Beide `false` + redeploy |
| B12 | Eén echte testorder via E-Freight | R | Na spoor C: eigen adres, echt betalen, laten verzenden, track & trace en verzendmail checken | Retour/annulering |
| B13 | Betaalmethodes | R → C | iDEAL, Creditcard, PayPal, Google Pay getest, inclusief terugbetalen (zie A). Open: Apple Pay op iPhone; Bancontact na goedkeuring Mollie → admin → Settings → Regions → Netherlands → Edit → `pp_mollie_bancontact` aanvinken → test-order met BE-adres | Provider uitvinken (geen deploy) |
| B14 | Redis voor productie | R → C checkt | Zie hieronder | `MEDUSA_REDIS_MODULES=false` + redeploy |
| B15 | ~~Mail-fix orderbevestiging~~ klaar (rc-medusa #19, #20) | | | |
| B16 | Bestellijst in Mijn account: echt totaal bij geannuleerde orders, statuskolom, datum in NL-tijd | R: "ja" → C merget | PR #68 | Revert-PR |

### B6: CORS-waarden (Coolify → rc-medusa → Environment Variables)

De admin draait op dezelfde origin (`https://api.rcchoice.nl/app`) en heeft daarom geen CORS nodig. De storefront praat server-side met de API.

```
STORE_CORS=https://shop.rcchoice.nl
ADMIN_CORS=https://api.rcchoice.nl
AUTH_CORS=https://api.rcchoice.nl,https://shop.rcchoice.nl
```

1. Noteer de huidige drie waarden (rollback).
2. Zet de nieuwe waarden en redeploy.
3. Test: admin-login op `https://api.rcchoice.nl/app`, klant-login op de shop, product in de winkelwagen.
4. Gaat iets mis: oude waarden terug en redeploy.

Gemeten op 7-12 (vóór de wijziging): geen enkel domein krijgt `Access-Control-Allow-Origin`.

Gemeten op 8-12 (na de wijziging; R: admin-login, klant-login en winkelwagen werken):

| Route | shop | api | localhost:8000 | vreemd domein |
|---|---|---|---|---|
| `/store/*` (GET) | ✅ | – | – | – |
| `/admin/*` | – | ✅ | – | – |
| `/auth/*` | ❌ verwacht wel | ❌ verwacht wel | – | – |

✅ = krijgt `Access-Control-Allow-Origin`, – = geen header (zo bedoeld), ❌ = geen header terwijl dat wel de bedoeling is.

`/auth` accepteert nog alleen `http://localhost:9000`: dat is de standaardwaarde uit `medusa-config.ts` als `AUTH_CORS` leeg is of ontbreekt. Functioneel merk je er niets van (admin draait op dezelfde origin, de shop logt server-side in), maar de instelling is nog niet zoals bedoeld. Controleren: naam precies `AUTH_CORS`, waarde zonder aanhalingstekens/spaties, als runtime-variabele (niet alleen build), daarna redeploy.

Lokale preview (`localhost:8000` tegen de live API) werkt zonder CORS: de storefront roept de API alleen server-side aan.

### B14: Redis (Coolify → rc-medusa)

De code staat klaar (opt-in in `medusa-config.ts`): event bus, cache, workflow-engine en locking via Redis. Events en workflows overleven dan een herstart en geplande jobs lopen niet dubbel.

Stand 8-12: `REDIS_URL` bestaat en de ping vanuit de rc-medusa-container geeft OK. Of `MEDUSA_REDIS_MODULES=true` is gezet, is nog niet bevestigd.

1. Controleer of `REDIS_URL` bestaat in de Environment Variables van rc-medusa. Zo niet: Coolify → + New → Database → Redis op hetzelfde server/netwerk, interne URL overnemen als `REDIS_URL`.
2. Zet `MEDUSA_REDIS_MODULES=true` en klik Redeploy.
3. Logs: `Connection to Redis in module 'event-bus-redis' established` en `[Workflow-engine-redis] Connection to Redis … established`. Daarna `/health` 200, admin-login, product in de winkelwagen (C checkt live).
4. Rollback: `MEDUSA_REDIS_MODULES=false` + redeploy.

## C. Spoor C: ChannelDock / E-Freight (rc-medusa #14, staat UIT)

R levert aan:
- ChannelDock API-key en -secret (aparte key voor de webshop) → Coolify rc-medusa `CHANNELDOCK_API_KEY` / `CHANNELDOCK_API_SECRET`
- Webhook-secret → `CHANNELDOCK_WEBHOOK_SECRET`; in ChannelDock de webhook-URL `https://api.rcchoice.nl/hooks/channeldock` instellen
- Toegang tot of export van de ChannelDock Postman-docs (paden, veldnamen, handtekening), zodat C `client.ts` kan verifiëren
- Naam van de E-Freight-locatie zoals in ChannelDock
- Voorraad-CSV per SKU (eerste stand, rc-medusa #10)
- Afmetingen- en gewicht-CSV `sku;lengte_cm;breedte_cm;hoogte_cm;gewicht_g` (rc-medusa #11; nu hebben 166/166 producten geen afmetingen)
- Bevestiging dat E-Freight orders uit ChannelDock automatisch oppakt

Aanzetplan en tests: `rc-medusa/docs/CHANNELDOCK.md`. #14 en #15 raken allebei `src/api/middlewares.ts`; het conflict lost C op.

## D. Open punten zonder vaste eigenaar

- Foto's: volgens de store-API hebben alle 166 gepubliceerde producten een foto. Welke "10 ontbrekende" bedoeld zijn: R levert de lijst.
- Healthcheck storefront (B2): of Coolify hem gebruikt, is van buitenaf niet te zien; `/api/health` geeft 200.
- rc-medusa: de geplande GitHub-workflow "Update Medusa" (uit het starter-template) faalde op 7-12. Geen invloed op de shop; uitzetten of laten staan is een keuze van R.
