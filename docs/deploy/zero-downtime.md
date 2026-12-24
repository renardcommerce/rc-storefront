# 502 tijdens een deploy van rc-storefront: oorzaak en fix

Stand 24-12-2026: voorbereid, **nog niets gewijzigd**. Uitvoeren pas na "ja" van R.

## Oorzaak

1. Coolify start de nieuwe container, wacht op de healthcheck en wacht daarna nog 5 s (rolling update). Dat werkt goed.
2. Dan stopt Coolify de oude container. Next sluit direct zijn poort, maar Traefik verdeelt het verkeer nog heel kort over beide containers.
3. Een verzoek dat dan bij de oude container uitkomt, krijgt "connection refused". Traefik geeft dat door als 502. Er staat geen retry aan.

Een langere wachttijd (drain) of een andere healthcheck helpt niet: het gat ontstaat pas bij het stoppen zelf.
Een vertraagde stop in de app helpt ook niet: Traefik haalt een container pas weg als hij echt gestopt is.

## Fix: retry van Traefik op de router van deze app

Traefik v3.6 probeert alleen opnieuw als het verzoek nog **niet** naar de container verstuurd is
([retry.go v3.6](https://raw.githubusercontent.com/traefik/traefik/v3.6/pkg/middlewares/retry/retry.go)).
Een bestelling of betaling die de shop al bereikt heeft, wordt dus nooit herhaald. Een 5xx van de shop zelf wordt ook niet herhaald.

De fix staat in de labels van de app zelf. Er komt niets in de gedeelde proxy (geen Dynamic Configuration, geen Restart Proxy).

### Stappen in Coolify

1. rc-storefront → **General** → **Container labels**. Kopieer alle labels naar een kladblok (rollback).
2. Zet **Label management** op **Managed manually (edit labels yourself)**.
3. Voeg twee regels toe:

   ```
   traefik.http.middlewares.rc-storefront-retry.retry.attempts=4
   traefik.http.middlewares.rc-storefront-retry.retry.initialinterval=100ms
   ```

4. Zoek de regel `traefik.http.routers.https-0-<id>.middlewares=…`. Laat staan wat er staat en zet erachter: `,rc-storefront-retry`.
   Voorbeeld: `…middlewares=gzip-no-media` wordt `…middlewares=gzip-no-media,rc-storefront-retry`.
   Is er geen regel die op `.middlewares=` eindigt voor `https-0`, dan stoppen en melden.
5. **Save** → **Redeploy**. Deze eerste deploy kan nog één 502 geven: de oude container heeft de retry nog niet.
6. Meten bij de **volgende** deploy: `node scripts/deploy-watch.mjs --sec 600 --wissel`. Daarna smoke NL en BE.

### Klaar als

- `deploy-watch` meldt 0 fout over twee wissels.
- Smoke NL en BE groen; http → https en het certificaat ongewijzigd.

### Terugdraaien

Container labels → **Reset to defaults** → **Label management** op **Managed by Coolify (auto-generated)** → Save → Redeploy.

### Nadeel

Met handmatige labels past Coolify de labels niet meer zelf aan. Wijzigt later het domein, de poort of een proxy-instelling van
rc-storefront, dan moet dat ook in de labels ([Coolify-docs](https://coolify.io/docs/knowledge-base/proxy/traefik/custom-middlewares)).

## Meten

`scripts/deploy-watch.mjs` doet 4 GET-verzoeken per seconde op `/api/health`, `/nl` en `/be` en meldt elke 5xx met tijdstip.
