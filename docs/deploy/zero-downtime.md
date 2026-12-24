# 502 tijdens een deploy van rc-storefront: oorzaak en fix

Stand 24-12-2026: **stap A staat aan** en het startcommando is `node node_modules/next/dist/bin/next start -p 8000` (akkoord R). De oude container loopt nu netjes leeg.

## Metingen

| Deploy | Uitkomst |
|---|---|
| #122 (24-12) | 1 × 502 op `/nl`, in de seconde waarin de oude container stopte |
| #124 (24-12) | 522 verzoeken: 0 × 502, wel 1 verzoek op `/nl` zonder antwoord binnen 15 s, 8 s nadat de nieuwe container begon te antwoorden |
| #125 (24-12) | 498 verzoeken: 1 × 502 op `/api/health`, 10 s nadat de nieuwe container begon te antwoorden |
| #127 (24-12) | 341 verzoeken: 0 × 502, wel 1 verzoek op `/api/health` zonder antwoord binnen 15 s |

| #147, #149 (24-12, vóór stap A) | 577 en 567 verzoeken: 0 en 1 fout (time-out) |
| Redeploy van stap A zelf | 24 × 503 in ruim 6 s: oude en nieuwe container hadden even verschillende labels. Eenmalig |
| #153 (na stap A) | 538 verzoeken: 0 × 502/503, 1 time-out |
| #154 | 567 verzoeken: 0 × 502/503, 1 time-out |
| #155 | 575 verzoeken: 0 × 502/503, 1 time-out |
| #156 | 767 verzoeken: 0 × 502/503, 1 time-out |
| #158, #157 | 561 en 569 verzoeken: 0 × 502/503, elk 1 time-out |
| 2 redeploys om het startcommando te wijzigen | elk 1 time-out: hier stopte nog een container met `yarn start` |
| Redeploy daarna (container met het nieuwe commando stopt) | 128 verzoeken: geen time-out, geen fout op de shoppagina's. 2 × 503 "stopping" op `/api/health`: zo meldt de oude container zich af |

De hangende verzoeken waren toen niet verklaard (serverlogs niet gelezen). Waren ze al verstuurd naar de oude container, dan helpt een retry niet. Daarom deel 2 hieronder.

## Uitkomst na stap A

- De 502's zijn weg: vier deploys zonder 5xx.
- De ene time-out valt steeds 9 tot 10 s na de wissel. Dat is het moment waarop Coolify de oude container weghaalt.
- Dat weghalen duurt 1 s, terwijl de leegloop 8 s hoort te duren. De leegloop werkt dus niet.
- **Oorzaak, bewezen in CI (#157):** Coolify start met `yarn start`. Het hoofdproces eindigt dan 0,0 s na het stopsignaal, en daarmee is de container weg. Met node direct duurt de leegloop netjes de ingestelde tijd.
- **Opgelost op 24-12-2026:** Coolify → rc-storefront → **General** → **Start command** van `yarn start` naar

  ```
  node node_modules/next/dist/bin/next start -p 8000
  ```

  Let op: een gewone Redeploy slaat de build over als de commit gelijk is, en dan verandert het startcommando niet. Kies **Redeploy (without cache)**.
  "Removing old containers" duurt nu 8 s (was 1 s): de leegloop werkt. Terug: weer `yarn start`, Save, Redeploy (without cache).

## Oorzaak

1. Coolify start de nieuwe container, wacht op de healthcheck en wacht daarna nog 5 s (rolling update). Dat werkt goed.
2. Dan stopt Coolify de oude container. Next sluit direct zijn poort, maar Traefik verdeelt het verkeer nog heel kort over beide containers.
3. Een verzoek dat dan bij de oude container uitkomt, krijgt "connection refused". Traefik geeft dat door als 502. Er staat geen retry aan.

Een langere wachttijd (drain) of een andere healthcheck helpt niet: het gat ontstaat pas bij het stoppen zelf.
Een vertraagde stop in de app helpt alleen samen met een healthcheck van Traefik zelf: anders haalt Traefik een container pas weg als hij echt gestopt is.

## Fix deel 1: retry van Traefik op de router van deze app

Traefik v3.6 probeert alleen opnieuw als het verzoek nog **niet** naar de container verstuurd is
([retry.go v3.6](https://raw.githubusercontent.com/traefik/traefik/v3.6/pkg/middlewares/retry/retry.go)).
Een bestelling of betaling die de shop al bereikt heeft, wordt dus nooit herhaald. Een 5xx van de shop zelf wordt ook niet herhaald.

De fix staat in de labels van de app zelf. Er komt niets in de gedeelde proxy (geen Dynamic Configuration, geen Restart Proxy).

## Fix deel 2: leegloop (healthcheck van Traefik + nette stop)

De oude container meldt bij het stopsignaal eerst "niet gezond" (`/api/health` geeft 503) en blijft nog 8 s antwoorden.
Traefik vraagt elke seconde de health op en stuurt er dan niets nieuws meer heen. Pas daarna stopt de container.
Code: `src/lib/util/drain.ts`; uit zolang `NEXT_MANUAL_SIG_HANDLE` niet op `true` staat. Getest in CI op de echte build (`scripts/drain-check.mjs`).

### Stappen in Coolify

Deel 1 en 2 gaan samen in één keer, na de merge van de PR met de leegloop.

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
5. Deel 2: zoek de regel `traefik.http.services.https-0-<id>.loadbalancer.server.port=8000` en voeg met dezelfde naam toe:

   ```
   traefik.http.services.https-0-<id>.loadbalancer.healthcheck.path=/api/health
   traefik.http.services.https-0-<id>.loadbalancer.healthcheck.interval=1s
   traefik.http.services.https-0-<id>.loadbalancer.healthcheck.timeout=2s
   ```

   En bij **Environment Variables** (runtime, geen build): `NEXT_MANUAL_SIG_HANDLE=true`.
   De **Stop Grace Period** (Advanced → Operations) moet op 30 s blijven staan; de leegloop duurt 8 s.
6. **Save** → **Redeploy**. Deze eerste deploy kan nog één 502 geven: de oude container heeft de retry nog niet.
7. Meten bij de **volgende** deploy: `node scripts/deploy-watch.mjs --sec 600 --wissel`. Daarna smoke NL en BE.

### Klaar als

- `deploy-watch` meldt 0 fout over twee wissels.
- Smoke NL en BE groen; http → https en het certificaat ongewijzigd.

### Terugdraaien

Container labels → **Reset to defaults** → **Label management** op **Managed by Coolify (auto-generated)** → Save → Redeploy. Daarna `NEXT_MANUAL_SIG_HANDLE` weghalen.

### Nadeel

Met handmatige labels past Coolify de labels niet meer zelf aan. Wijzigt later het domein, de poort of een proxy-instelling van
rc-storefront, dan moet dat ook in de labels ([Coolify-docs](https://coolify.io/docs/knowledge-base/proxy/traefik/custom-middlewares)).

## Meten

`scripts/deploy-watch.mjs` doet 4 GET-verzoeken per seconde op `/api/health`, `/nl` en `/be` en meldt elke 5xx met tijdstip.
