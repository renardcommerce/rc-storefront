#!/usr/bin/env bash
# Eén keer per dag, vanuit de bewaking: zijn er producten zonder vertaling? Dan één GitHub-issue (GitHub mailt dat).
# Is alles weer vertaald, dan sluit het issue vanzelf. Werkwijze: docs/vertalingen.md.
set -uo pipefail
LABEL="${LABEL:-vertalingen}"
npx --yes tsx scripts/vertaal-check.mjs --md vertalingen.md; uitslag=$?
# 2 = de controle zelf lukte niet (bijvoorbeeld API weg): dat meldt de gewone bewaking al.
[ "$uitslag" -le 1 ] || exit 0
[ -n "${GH_TOKEN:-}" ] || { echo "geen GH_TOKEN: geen issue"; exit 0; }
gh label create "$LABEL" --description "Producten zonder vertaling" --color FBCA04 2>/dev/null || true
open=$(gh issue list --label "$LABEL" --state open --limit 1 --json number --jq '.[0].number // empty') || exit 1

if [ "$uitslag" -eq 0 ]; then
  [ -z "$open" ] || gh issue close "$open" --comment "✅ Alles is weer vertaald. $RUN_URL"
  exit 0
fi
{
  echo "Deze teksten in de winkel hebben nog geen goede vertaling. Klanten zien zolang het Nederlands (of een korte omschrijving); er staat nergens lege tekst."
  echo
  cat vertalingen.md
  echo "Oplossen: vraag Claude om \"de vertalingen aan te vullen\" (werkwijze in \`docs/vertalingen.md\`). Dit issue sluit daarna vanzelf."
  echo
  echo "Laatste controle: $RUN_URL"
} > issue-vertalingen.md
if [ -z "$open" ]; then gh issue create --title "Producten zonder vertaling" --label "$LABEL" --assignee "$EIGENAAR" --body-file issue-vertalingen.md
else gh issue edit "$open" --body-file issue-vertalingen.md; fi
