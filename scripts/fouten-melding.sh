#!/usr/bin/env bash
# Vanuit de bewaking: telde de shop het afgelopen half uur 3 of meer fouten? Dan één GitHub-issue (GitHub mailt dat).
# Een dag zonder nieuwe fouten: het issue sluit vanzelf. Het issue is openbaar, dus alleen aantallen, paginasoort en code.
set -uo pipefail
SHOP="${SHOP:-https://rcchoice.nl}"
LABEL="${LABEL:-fouten}"
GRENS="${GRENS:-3}" # 0 = proefalarm
curl -fsS -m 20 --retry 2 "$SHOP/api/fout" -o fouten.json || { echo "foutentelling niet bereikbaar: de smoke meldt dat al"; exit 0; }
half=$(jq -r '.laatsteHalfUur' fouten.json); dag=$(jq -r '.laatsteDag' fouten.json)
case "$half$dag" in ""|*[!0-9]*) echo "onverwacht antwoord"; exit 1;; esac
echo "fouten: $half in het laatste half uur, $dag in de laatste dag"
jq -r '.fouten[:15][] | "| \(.soort) | \(.pagina) | \(.code) | \(.aantal) | \(.laatst) |"' fouten.json | tee fouten.md

[ -n "${GH_TOKEN:-}" ] || { echo "geen GH_TOKEN: geen issue"; exit 0; }
gh label create "$LABEL" --description "Fouten die de shop zelf telde" --color D93F0B 2>/dev/null || true
open=$(gh issue list --label "$LABEL" --state open --limit 1 --json number --jq '.[0].number // empty') || exit 1

if [ "$half" -ge "$GRENS" ]; then
  {
    echo "De shop telde $half fouten in het laatste half uur en $dag in de laatste dag (sinds de laatste deploy)."
    echo
    echo "| Soort | Pagina | Code | Aantal | Laatst |"
    echo "|---|---|---|---|---|"
    cat fouten.md
    echo
    echo "De uitleg per fout staat in de serverlog: zoek in Coolify, rc-storefront, Runtime Logs op \`[fout]\` en de code. Werkwijze: \`docs/foutlogging.md\`."
    echo
    echo "Laatste controle: $RUN_URL"
  } > issue-fouten.md
  titel="De shop telt fouten"; [ "$GRENS" -gt 0 ] || titel="PROEF: $titel"
  if [ -z "$open" ]; then gh issue create --title "$titel" --label "$LABEL" --assignee "$EIGENAAR" --body-file issue-fouten.md
  else gh issue edit "$open" --body-file issue-fouten.md; fi
elif [ -n "$open" ] && [ "$dag" -eq 0 ]; then
  gh issue close "$open" --comment "✅ Geen fouten meer geteld. $RUN_URL"
fi
exit 0
