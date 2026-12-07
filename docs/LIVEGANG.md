# Livegang shop.rcchoice.nl: checklist

Stand: 7 december 2026. Per punt: wie, wat, en hoe het terug kan.
**R** = Renard (handen, sleutels, akkoord). **C** = Claude (code, PR's, controle).
Een vinkje zetten we pas na een live-controle.

## A. Nu al klaar (live)

- [x] Ontbindingsknop, modelformulier, retour/herroeping, voorwaarden, privacy, bedrijfsgegevens (#53)
- [x] Mailen van ontbindingen via Resend; live getest met een nep-ordernummer
- [x] Btw zichtbaar in de winkelwagen (#56)
- [x] Categorieën licht opgehaald: 4,5 MB → 14 kB (#57)
- [x] Security-headers: CSP, HSTS, nosniff, frame/referrer/permissions (#58)
- [x] Kleinere JS-bundle (home 341 → 113 kB) en vlaggen zonder jsdelivr (#60)
- [x] Lighthouse mobiel live (6-12): home 100, categorie 99, product 98–99; a11y en best practices 100
- [x] `/api/health` voor de Coolify-healthcheck (#54)
- [x] Geen tracking-cookies, dus geen cookiebanner nodig
- [x] Staffelkorting 2/4/8 st = 4/8/12% (rc-medusa #8, storefront #62). Live getest 7-12: 2 st −€ 1,20, 4 st −€ 4,78, 8 st −€ 14,35. Strook op productpagina en label "Staffelkorting" in de winkelwagen
- [x] Rate-limit op inloggen/registreren/reset (rc-medusa #15), admin-login werkt
- [x] Testbetaling iDEAL (7-12, order #1): betaald/captured € 25,90, btw 21% (NL21) op product en verzending, orderbevestigingsmail ontvangen, Mollie-webhook POST 200

## B. Vóór livegang: Renard

| # | Wat | Wie | Hoe | Terugdraaien |
|---|---|---|---|---|
| B1 | Testmails ontbinding bevestigen (inbox en spam) | R | Zoek op kenmerk `RC-ONT-TEST-0001-…` | n.v.t. |
| B2 | Healthcheck storefront aan | R → C checkt | Zie [deploy/healthcheck.md](deploy/healthcheck.md). Eerst in de Coolify-terminal `command -v curl wget` | Healthcheck uit + redeploy |
| B3 | Terugbetalen/annuleren werkt | R → C | Betalen werkt (zie A). Annuleren van order #1 faalde: "Ongeldig bedrag voor Mollie: [object Object]". Fix: rc-medusa #16. Na merge + redeploy: order #1 terugbetalen in de admin (of nieuwe testorder → Refund); Mollie-testdashboard moet de terugbetaling tonen | Geen deploy van #16 = oude situatie |
| B4 | ~~Staffelkorting live~~ klaar (zie A) | | Uitzetten: promoties STAFFEL-2/4/8 inactief in de admin; strook verbergen met storefront `NEXT_PUBLIC_SHOW_TIER_DISCOUNT=false` + redeploy | |
| B5 | ~~Rate-limit inloggen~~ klaar (zie A) | | Noodgeval: `AUTH_RATE_LIMIT=false` + redeploy | |
| B6 | CORS opschonen (rc-medusa env) | R | Zie hieronder | Oude waarden terugzetten (eerst noteren) |
| B7 | Resend: valt de doorgifte onder EU-VS DPF of SCC? | R | Resend-dashboard/DPA nakijken; zo nodig de privacytekst laten aanpassen (C) | n.v.t. |
| B8 | Mollie live-key | R | Na B3 en B13: Coolify rc-medusa `MOLLIE_API_KEY=live_…` + redeploy; Mollie-profiel live geactiveerd voor iDEAL, Bancontact, creditcard en Apple Pay | Testkey terugzetten |
| B9 | Juridische check AV en privacy | R (jurist) | Daarna haalt C de CONCEPT-labels weg (visueel, met akkoord) | n.v.t. |
| B10 | Redirect `rcchoice.nl` → `https://shop.rcchoice.nl` | R | DNS/Coolify (Traefik redirect, 301) | Redirect weg |
| B11 | Indexering aan | R (akkoord) → C | Storefront `NEXT_PUBLIC_SITE_INDEXABLE=true` en `NEXT_PUBLIC_SEO_ENABLED=true` + redeploy; daarna de sitemap in Google Search Console | Beide op `false` + redeploy |
| B12 | Eén echte testorder via E-Freight | R | Na spoor C (hieronder): eigen adres, echt betalen, laten verzenden, track & trace en verzendmail checken | Retour/annulering |
| B13 | Creditcard en Apple Pay (geen Klarna) | R → C | 1) rc-medusa #17 + storefront #63 mergen, rc-medusa redeploy; 2) Mollie-dashboard (testmodus): Creditcard en Apple Pay activeren; 3) admin → Settings → Regions → Nederland en België → Edit → Payment providers: `pp_mollie_creditcard` en `pp_mollie_applepay` aanvinken; 4) testorder met testkaart; Apple Pay alleen op iPhone/Safari zichtbaar | Providers weer uitvinken bij de regio's (geen deploy nodig) |
| B14 | Redis voor productie | R → C checkt | Zie hieronder | `MEDUSA_REDIS_MODULES=false` + redeploy |

### B6: CORS-waarden (Coolify → rc-medusa → Environment Variables)

Gemeten op 6-12: `localhost:9000` staat open voor auth/admin; de shop-domeinen krijgen geen CORS-header.
De admin draait op dezelfde origin (`https://api.rcchoice.nl/app`) en heeft daarom geen CORS nodig. De storefront praat server-side met de API.

```
STORE_CORS=https://shop.rcchoice.nl
ADMIN_CORS=https://api.rcchoice.nl
AUTH_CORS=https://api.rcchoice.nl,https://shop.rcchoice.nl
```

Volgorde:
1. Noteer de huidige drie waarden (rollback).
2. Zet de nieuwe waarden en redeploy.
3. Test:
   - inloggen in de admin op `https://api.rcchoice.nl/app`;
   - inloggen als klant op de shop;
   - in de winkelwagen product toevoegen.
4. Gaat iets mis: oude waarden terug en redeploy.

Gemeten op 7-12 (vóór de wijziging): geen enkel domein krijgt `Access-Control-Allow-Origin`, ook een vreemd testdomein niet; de admin werkt omdat hij op hetzelfde domein draait. Na de wijziging verwacht: `api.rcchoice.nl` en `shop.rcchoice.nl` wel, vreemde domeinen niet.

### B14: Redis (Coolify → rc-medusa)

De code staat al klaar (opt-in in `medusa-config.ts`): event bus, cache, workflow-engine en locking via Redis. Daardoor overleven events en workflows een herstart en lopen geplande jobs niet dubbel.

1. Controleer of `REDIS_URL` al bestaat in de Environment Variables van rc-medusa. Zo niet: Coolify → + New → Database → Redis op hetzelfde server/netwerk, en neem de interne Redis-URL over als `REDIS_URL`.
2. Zet `MEDUSA_REDIS_MODULES=true` en klik Redeploy.
3. Controle in Logs: `Connection to Redis in module 'event-bus-redis' established` en `[Workflow-engine-redis] Connection to Redis … established`. Daarna `/health` 200, admin-login, product in de winkelwagen (C checkt live).
4. Rollback: `MEDUSA_REDIS_MODULES=false` + redeploy (terug naar in-memory).

## C. Spoor C: ChannelDock / E-Freight (rc-medusa #14, staat UIT)

R levert aan:
- ChannelDock API-key en -secret (aparte key voor de webshop) → Coolify rc-medusa `CHANNELDOCK_API_KEY` / `CHANNELDOCK_API_SECRET`
- Webhook-secret → `CHANNELDOCK_WEBHOOK_SECRET`; in ChannelDock de webhook-URL `https://api.rcchoice.nl/hooks/channeldock` instellen
- Toegang tot of export van de ChannelDock Postman-docs (paden, veldnamen, handtekening), zodat C `client.ts` kan verifiëren
- Naam van de E-Freight-locatie zoals in ChannelDock
- Voorraad-CSV per SKU (voor de eerste stand, rc-medusa #10)
- Afmetingen- en gewicht-CSV `sku;lengte_cm;breedte_cm;hoogte_cm;gewicht_g` (rc-medusa #11; nu hebben 166/166 producten geen afmetingen)
- Bevestiging dat E-Freight orders uit ChannelDock automatisch oppakt

Aanzetplan en tests: `rc-medusa/docs/CHANNELDOCK.md`. Mergevolgorde #14 en #15: allebei raken ze `src/api/middlewares.ts`. Wie als tweede merget, krijgt een eenvoudig conflict; dat lost C op.

## D. Open punten zonder vaste eigenaar

- Foto's: volgens de store-API hebben alle 166 gepubliceerde producten een foto. Welke "10 ontbrekende" bedoeld zijn: R levert de lijst.
- Healthcheck storefront (B2): of Coolify hem actief gebruikt, is van buitenaf niet te zien; `/api/health` geeft 200.
