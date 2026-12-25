# De shop als image. Coolify gebruikt dit bestand pas als "Build strategy" op Dockerfile staat (docs/deploy/bouwen-zonder-nixpacks.md).
FROM node:22.24-alpine
WORKDIR /app
# curl voor de healthcheck van Coolify (node:alpine heeft standaard geen curl).
RUN apk add --no-cache curl && chown node:node /app
# Niet als root draaien: een lek in de app geeft dan geen rechten op de hele container.
USER node
# Precies de versies uit yarn.lock, dezelfde die CI heeft getest.
COPY --chown=node:node package.json yarn.lock .yarnrc.yml ./
COPY --chown=node:node .yarn/releases ./.yarn/releases
RUN node .yarn/releases/yarn-4.12.0.cjs install --immutable && rm -rf /home/node/.yarn
COPY --chown=node:node . .
# Alles wat tijdens de build in de pagina's terechtkomt. Geen geheimen: die horen alleen bij runtime (RESEND_API_KEY).
ARG MEDUSA_BACKEND_URL
ARG NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY
ARG NEXT_PUBLIC_BASE_URL
ARG NEXT_PUBLIC_DEFAULT_REGION
ARG NEXT_PUBLIC_SEO_ENABLED
ARG NEXT_PUBLIC_SITE_INDEXABLE
ARG NEXT_PUBLIC_SHOW_TIER_DISCOUNT
ARG NEXT_PUBLIC_GA_ID
ARG NEXT_PUBLIC_LANG_PREVIEW
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
RUN node node_modules/next/dist/bin/next build && rm -rf .next/cache/webpack
EXPOSE 8000
# Node direct, zonder yarn: anders komt het stopsignaal niet aan en werkt de leegloop niet (docs/deploy/zero-downtime.md).
CMD ["node", "node_modules/next/dist/bin/next", "start", "-p", "8000"]
