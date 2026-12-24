# Container labels in Coolify: de stand vóór het draaiboek

Gekopieerd uit Coolify op 24-12-2026, vóór stap A en B. Er staan geen geheimen in.
Beide apps stonden op **Managed by Coolify (auto-generated)** en **Escape special characters**.
Terugzetten: **Reset to Defaults** → **Managed by Coolify** → Save → Redeploy. Deze lijst is de controle erachter.

## rc-storefront

```
traefik.enable=true
traefik.http.middlewares.gzip-no-media.compress.excludedcontenttypes=text/event-stream,video/mp4,video/webm,video/ogg,video/quicktime,video/x-matroska,video/x-msvideo,video/mpeg,video/mp2t,video/3gpp,video/x-m4v,video/x-flv,audio/mpeg,audio/mp4,audio/aac,audio/ogg,audio/opus,audio/webm,audio/wav,audio/x-wav,audio/flac,audio/x-m4a,image/jpeg,image/png,image/gif,image/webp,image/avif,application/pdf,application/octet-stream,application/zip,application/gzip,application/x-gzip,application/zstd,application/x-7z-compressed,application/x-rar-compressed,application/x-bzip2,application/x-xz,application/x-tar
traefik.http.middlewares.redirect-to-https-permanent.redirectscheme.permanent=true
traefik.http.middlewares.redirect-to-https-permanent.redirectscheme.scheme=https
traefik.http.middlewares.redirect-to-https.redirectscheme.scheme=https
traefik.http.routers.http-0-y10bcfs18xl9au3d35pj1msn.entryPoints=http
traefik.http.routers.http-0-y10bcfs18xl9au3d35pj1msn.middlewares=redirect-to-https-permanent
traefik.http.routers.http-0-y10bcfs18xl9au3d35pj1msn.rule=Host(`rcchoice.nl`) && PathPrefix(`/`)
traefik.http.routers.http-0-y10bcfs18xl9au3d35pj1msn.service=http-0-y10bcfs18xl9au3d35pj1msn
traefik.http.routers.https-0-y10bcfs18xl9au3d35pj1msn.entryPoints=https
traefik.http.routers.https-0-y10bcfs18xl9au3d35pj1msn.middlewares=gzip-no-media
traefik.http.routers.https-0-y10bcfs18xl9au3d35pj1msn.rule=Host(`rcchoice.nl`) && PathPrefix(`/`)
traefik.http.routers.https-0-y10bcfs18xl9au3d35pj1msn.service=https-0-y10bcfs18xl9au3d35pj1msn
traefik.http.routers.https-0-y10bcfs18xl9au3d35pj1msn.tls.certresolver=letsencrypt
traefik.http.routers.https-0-y10bcfs18xl9au3d35pj1msn.tls=true
traefik.http.services.http-0-y10bcfs18xl9au3d35pj1msn.loadbalancer.server.port=8000
traefik.http.services.https-0-y10bcfs18xl9au3d35pj1msn.loadbalancer.server.port=8000
caddy_0.encode=zstd gzip
caddy_0.handle_path.0_reverse_proxy.stream_close_delay=24h
caddy_0.handle_path.0_reverse_proxy={{upstreams 8000}}
caddy_0.handle_path=/*
caddy_0.header=-Server
caddy_0.try_files={path} /index.html /index.php
caddy_0=https://rcchoice.nl
caddy_ingress_network=coolify
```

## rc-medusa

```
traefik.enable=true
traefik.http.middlewares.gzip.compress=true
traefik.http.middlewares.redirect-to-https.redirectscheme.scheme=https
traefik.http.routers.http-0-w10ufscl3cg9j74kkhpzn4h9.entryPoints=http
traefik.http.routers.http-0-w10ufscl3cg9j74kkhpzn4h9.middlewares=redirect-to-https
traefik.http.routers.http-0-w10ufscl3cg9j74kkhpzn4h9.rule=Host(`api.rcchoice.nl`) && PathPrefix(`/`)
traefik.http.routers.http-0-w10ufscl3cg9j74kkhpzn4h9.service=http-0-w10ufscl3cg9j74kkhpzn4h9
traefik.http.routers.https-0-w10ufscl3cg9j74kkhpzn4h9.entryPoints=https
traefik.http.routers.https-0-w10ufscl3cg9j74kkhpzn4h9.middlewares=gzip
traefik.http.routers.https-0-w10ufscl3cg9j74kkhpzn4h9.rule=Host(`api.rcchoice.nl`) && PathPrefix(`/`)
traefik.http.routers.https-0-w10ufscl3cg9j74kkhpzn4h9.service=https-0-w10ufscl3cg9j74kkhpzn4h9
traefik.http.routers.https-0-w10ufscl3cg9j74kkhpzn4h9.tls.certresolver=letsencrypt
traefik.http.routers.https-0-w10ufscl3cg9j74kkhpzn4h9.tls=true
traefik.http.services.http-0-w10ufscl3cg9j74kkhpzn4h9.loadbalancer.server.port=9000
traefik.http.services.https-0-w10ufscl3cg9j74kkhpzn4h9.loadbalancer.server.port=9000
caddy_0.encode=zstd gzip
caddy_0.handle_path.0_reverse_proxy={{upstreams 9000}}
caddy_0.handle_path=/*
caddy_0.header=-Server
caddy_0.try_files={path} /index.html /index.php
caddy_0=https://api.rcchoice.nl
caddy_ingress_network=coolify
```

## Wat er sinds stap A anders is (rc-storefront, 24-12-2026)

- **Managed manually**. De regel van `https-0` is `…middlewares=gzip-no-media,rc-storefront-retry`.
- Vijf regels erbij: `rc-storefront-retry` (attempts 4, initialinterval 100ms) en de healthcheck van `https-0` (`/api/health`, 1s, 2s).
- Environment: `NEXT_MANUAL_SIG_HANDLE=true`, alleen runtime.
- Wijzigt later domein, poort of een proxy-instelling, dan moet dat ook met de hand in deze labels.

## Wat er sinds stap B anders is (rc-medusa, 24-12-2026)

- **Managed manually**. De regel van `https-0` is `…middlewares=gzip,rc-medusa-headers`.
- Vijf regels erbij voor `rc-medusa-headers`: `stsSeconds=31536000`, `contentTypeNosniff=true`, `frameDeny=true`, `referrerPolicy=strict-origin-when-cross-origin` en `customResponseHeaders.X-Powered-By=` (leeg).
- Bij een wijziging van de labels stopt Coolify de oude container direct ("The proxy labels changed"). Dat gaf 1,5 s een 503; eenmalig.
