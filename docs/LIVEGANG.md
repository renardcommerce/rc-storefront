# Livegang shop.rcchoice.nl: checklist

Stand: 6 december 2026. Per punt: wie, wat, en hoe het terug kan.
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

## B. Vóór livegang: Renard

| # | Wat | Wie | Hoe | Terugdraaien |
|---|---|---|---|---|
| B1 | Testmails ontbinding bevestigen (inbox en spam) | R | Zoek op kenmerk `RC-ONT-TEST-0001-…` | n.v.t. |
| B2 | Healthcheck storefront aan | R → C checkt | Zie [deploy/healthcheck.md](deploy/healthcheck.md). Eerst in de Coolify-terminal `command -v curl wget` | Healthcheck uit + redeploy |
| B3 | Testbetaling (iDEAL, Mollie-testmodus, kies "Paid") | R → C checkt read-only | 1 product, eigen adres, kies **Paid** op de testpagina; daarna de order annuleren in de admin | Order annuleren |
| B4 | Staffelkorting live zetten | R → C | 1) rc-medusa #8 mergen + redeploy; 2) Coolify-terminal rc-medusa: `npx medusa exec ./src/scripts/staffelkorting.ts` (dry-run) en daarna `… apply`; 3) C test 2/4/8 stuks in de winkelwagen; 4) storefront `NEXT_PUBLIC_SHOW_TIER_DISCOUNT=true` + redeploy (build-variabele) | Promoties STAFFEL-2/4/8 inactief zetten in de admin; vlag uit + redeploy |
| B5 | Rate-limit inloggen (rc-medusa #15) | R | Mergen + redeploy, daarna inloggen in de admin testen | `AUTH_RATE_LIMIT=false` + redeploy |
| B6 | CORS opschonen (rc-medusa env) | R | Zie hieronder | Oude waarden terugzetten (eerst noteren) |
| B7 | Resend: valt de doorgifte onder EU-VS DPF of SCC? | R | Resend-dashboard/DPA nakijken; zo nodig de privacytekst laten aanpassen (C) | n.v.t. |
| B8 | Mollie live-key | R | Na B3: Coolify rc-medusa `MOLLIE_API_KEY=live_…` + redeploy; Mollie-profiel geactiveerd voor iDEAL + Bancontact | Testkey terugzetten |
| B9 | Juridische check AV en privacy | R (jurist) | Daarna haalt C de CONCEPT-labels weg (visueel, met akkoord) | n.v.t. |
| B10 | Redirect `rcchoice.nl` → `https://shop.rcchoice.nl` | R | DNS/Coolify (Traefik redirect, 301) | Redirect weg |
| B11 | Indexering aan | R (akkoord) → C | Storefront `NEXT_PUBLIC_SITE_INDEXABLE=true` en `NEXT_PUBLIC_SEO_ENABLED=true` + redeploy; daarna de sitemap in Google Search Console | Beide op `false` + redeploy |
| B12 | Eén echte testorder via E-Freight | R | Na spoor C (hieronder): eigen adres, echt betalen, laten verzenden, track & trace en verzendmail checken | Retour/annulering |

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
- Account → Bestellingen: blok "Bestelling koppelen" weg (storefront #42, wacht op "ja").
