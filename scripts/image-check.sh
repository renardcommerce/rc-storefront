#!/usr/bin/env bash
# Controleert het image uit Dockerfile (CI, job "image"): start, gebruiker, foto's, geen .env, nette stop.
# Gebruik: bash scripts/image-check.sh <image>
set -uo pipefail
IMAGE="${1:?geef de naam van het image}"
NAAM=shop-check
URL=http://127.0.0.1:8000
fout=0
eis() { if [ "$1" = "$2" ]; then echo "✅ $3"; else echo "❌ $3: $1 (verwacht: $2)"; fout=1; fi; }
status() { curl -s -m 5 -o /dev/null -w '%{http_code}' "$@"; }

docker run -d --name "$NAAM" -p 8000:8000 -e NEXT_MANUAL_SIG_HANDLE=true -e DRAIN_SECONDS=4 \
  -e NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=pk_dummy_ci -e MEDUSA_BACKEND_URL=http://localhost:9000 "$IMAGE" >/dev/null || exit 1
trap 'docker rm -f "$NAAM" >/dev/null' EXIT
for _ in $(seq 60); do [ "$(status $URL/api/health)" = 200 ] && break; sleep 0.5; done

eis "$(status $URL/api/health)" 200 "health"
eis "$(docker exec "$NAAM" curl -s -o /dev/null -w '%{http_code}' http://localhost:8000/api/health)" 200 "health met curl in de container (zo meet Coolify)"
eis "$(docker exec "$NAAM" id -un)" node "draait als gewone gebruiker"
eis "$(docker exec "$NAAM" sh -c 'ls -A /app | grep -c "^\.env\|^\.git$"')" 0 "geen .env-bestanden of .git in het image"
# sharp maakt de foto's kleiner; op Alpine is dat een aparte versie, dus hier bewijzen. Uit /assets: andere paden vragen de backend, en die is er in CI niet.
eis "$(curl -s -m 20 -o /dev/null -w '%{http_code} %{content_type}' -H 'Accept: image/webp' "$URL/_next/image?url=%2Fassets%2Ficons%2Frc-choice-shop-icon-512.655819a8.png&w=256&q=75")" "200 image/webp" "foto's verkleinen"
eis "$(status $URL/assets/rc-choice.webmanifest)" 200 "vast bestand"

start=$(date +%s)
docker kill -s TERM "$NAAM" >/dev/null
sleep 1
eis "$(status $URL/api/health)" 503 "health 503 na het stopsignaal"
eis "$(status $URL/assets/rc-choice.webmanifest)" 200 "vast bestand blijft 200 tijdens de leegloop"
eis "$(timeout 20 docker wait "$NAAM")" 0 "netjes gestopt"
duur=$(( $(date +%s) - start ))
eis "$([ $duur -ge 4 ] && [ $duur -le 10 ] && echo ja || echo "$duur s")" ja "leegloop van 4 s gevolgd ($duur s)"
[ $fout = 0 ] || docker logs --tail 40 "$NAAM"
exit $fout
