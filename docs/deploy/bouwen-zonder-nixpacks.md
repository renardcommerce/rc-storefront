# Bouwen zonder Nixpacks: Railpack of een eigen Dockerfile

**Klaar: sinds 25-12-2026 14:24 UTC bouwt Coolify rc-storefront met de eigen `Dockerfile`** (akkoord R), net als rc-medusa. Hieronder het onderzoek en de stappen van die dag.

## Waarom weg van Nixpacks

- Nixpacks wordt niet meer doorontwikkeld. Coolify ondersteunt het nog, maar noemt het "in maintenance mode" ([bron](https://coolify.io/docs/applications/builds/nixpacks/overview)).
- Wij bepalen de Node-versie niet zelf: die staat nergens in de repo.
- Op 10-12 faalde een deploy (#86) doordat het basisimage niet van ghcr.io kwam.

## Vergelijking

| | Railpack | Eigen Dockerfile |
|---|---|---|
| Status in Coolify | **Beta** ([bron](https://coolify.io/docs/applications/builds/railpack)) | Gewoon ondersteund |
| Basisimage | Ook van ghcr.io ([bron](https://railpack.com/architecture/overview)), dus dezelfde kans op de fout van 10-12 | Docker Hub (`node`), zoals rc-medusa |
| Node-versie | Vast te zetten met `engines.node`; anders de nieuwste LTS ([bron](https://railpack.com/languages/node)) | Vast in de eerste regel |
| Yarn 4 | Herkend via `packageManager` | Zelf in het bestand, zoals rc-medusa |
| Healthcheck van Coolify (vraagt `curl` of `wget`) | Niet zeker: klein Debian-image. Zo nodig `RAILPACK_DEPLOY_APT_PACKAGES=curl` | Zelf erin gezet |
| Draait als gewone gebruiker | Niet uitgezocht | Ja |
| Vooraf te testen in CI | Lastig | Ja: image bouwen en `drain-check.mjs` erop |
| Ervaring | Geen | rc-medusa draait er al op |

**Advies: een eigen Dockerfile, geen Railpack.** Railpack lost het probleem met ghcr.io niet op en is in Coolify nog Beta. Met een Dockerfile werken de shop en de backend hetzelfde.

## Wat er staat (25-12-2026)

- `Dockerfile`: Node 22.24 op Alpine, gewone gebruiker `node`, `curl` voor de healthcheck, zelfde startopdracht als nu in Coolify.
- `Dockerfile.dockerignore`: houdt `.env*` en `.git` uit het image. Bewust geen gewone `.dockerignore`: die zou ook een Nixpacks-build raken als we terug moeten.
- CI-job `image`: bouwt het image met dummy-waarden en draait `scripts/image-check.sh` (health, gebruiker, geen `.env`, foto's verkleinen, nette stop).

**Variabelen**

| Wanneer | Namen |
|---|---|
| Bij het bouwen (komen in de pagina's) | `MEDUSA_BACKEND_URL` en alles wat met `NEXT_PUBLIC_` begint |
| Alleen runtime (nooit bij het bouwen: anders staan ze in het image) | `RESEND_API_KEY`, `MAIL_FROM`, `WITHDRAWAL_TO`, `RETURN_SHIPPING_OPTION_ID`, `NEXT_MANUAL_SIG_HANDLE` |

Komt er een nieuwe `NEXT_PUBLIC_`-variabele bij, zet hem dan ook als `ARG` in de Dockerfile.

## Stappen

1. **C:** variabelen op een rij: klaar, zie hierboven.
2. **C:** Dockerfile en CI-job: klaar.
3. **R:** "ja" voor de omzetting: 25-12.
4. Klaar 25-12. Coolify → rc-storefront → **General** → **Build pipeline** → **Build strategy** van Nixpacks naar **Dockerfile**. Eerst een schermafbeelding van de oude stand. Nakijken: de build-variabelen staan op **Available during build**, poort 8000, het eigen startcommando en de Container labels zijn gelijk gebleven.
5. Klaar 25-12: Redeploy, terwijl `node scripts/deploy-watch.mjs --sec 600 --wissel` meet. 674 verzoeken, 0 fouten.
6. Klaar 25-12: smoke NL en BE, redirects, feed, SEO, CSP, checkout tot de betaalstap: alles groen. Daarna een tweede deploy meten.

**Terug:** Build strategy weer op Nixpacks → Redeploy (`NIXPACKS_NODE_VERSION` staat daarvoor nog in Coolify). Sneller: **Rollback** naar het vorige image.

**Risico:** laag tot midden. Mislukt de build, dan blijft de oude container draaien. Kies wel een rustig moment.
