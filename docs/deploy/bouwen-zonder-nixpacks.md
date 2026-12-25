# Bouwen zonder Nixpacks: Railpack of een eigen Dockerfile

Onderzoek van 25-12-2026. **Er is niets omgezet.** rc-storefront bouwt met Nixpacks; rc-medusa heeft al een eigen Dockerfile en valt hier dus buiten.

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

## Concept (niet getest, staat bewust niet als `Dockerfile` in de repo)

```dockerfile
FROM node:22-alpine
WORKDIR /app
# curl voor de healthcheck van Coolify.
RUN apk add --no-cache curl && chown node:node /app
USER node
COPY --chown=node:node package.json yarn.lock .yarnrc.yml ./
COPY --chown=node:node .yarn/releases ./.yarn/releases
RUN node .yarn/releases/yarn-4.12.0.cjs install --immutable
COPY --chown=node:node . .
# Deze waarden komen tijdens de build in de pagina's terecht.
ARG NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY NEXT_PUBLIC_BASE_URL NEXT_PUBLIC_DEFAULT_REGION MEDUSA_BACKEND_URL
RUN NODE_ENV=production node node_modules/next/dist/bin/next build
ENV NODE_ENV=production
EXPOSE 8000
# Node direct, zonder yarn: anders werkt de leegloop niet (zero-downtime.md).
CMD ["node", "node_modules/next/dist/bin/next", "start", "-p", "8000"]
```

## Stappen

1. **C:** alle variabelen op een rij die de build nodig heeft (`grep process.env`), en `.dockerignore` (geen `.env*`, `.git`, `node_modules`).
2. **C:** PR met de Dockerfile en een CI-stap: image bouwen, starten, `/api/health` 200, `drain-check.mjs`. Een Dockerfile in de repo verandert in Coolify niets zolang Nixpacks gekozen is.
3. **R:** "ja" voor de omzetting.
4. **R of C na "ja":** Coolify → rc-storefront → **General** → **Build pipeline** → **Build strategy** van Nixpacks naar **Dockerfile**. Eerst een schermafbeelding van de oude stand. Nakijken: de build-variabelen staan op **Available during build**, poort 8000, het eigen startcommando en de Container labels zijn gelijk gebleven.
5. Redeploy, terwijl `node scripts/deploy-watch.mjs --sec 600 --wissel` meet.
6. **C:** smoke NL en BE, redirects, feed, SEO, CSP, checkout tot de betaalstap. Daarna een tweede deploy meten.

**Terug:** Build strategy weer op Nixpacks → Redeploy. Sneller: **Rollback** naar het vorige image.

**Risico:** laag tot midden. Mislukt de build, dan blijft de oude container draaien. Kies wel een rustig moment.
