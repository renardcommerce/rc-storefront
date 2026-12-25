#!/usr/bin/env bash
# Bewaking van de live shop (.github/workflows/bewaking.yml): smoke per land en taal, bij een fout één issue.
# Een fout telt pas als hij na een minuut wachten nog bestaat, zodat een deploy geen vals alarm geeft.
set -uo pipefail
SHOP="${SHOP:-https://rcchoice.nl}"
WACHT="${WACHT:-60}"
LABEL="${LABEL:-bewaking}"
MARKTEN="${MARKTEN:-nl be fr en de}"
mkdir -p mandje

controle() { # $1 = land; schrijft uitslag-<land>.txt
  node scripts/smoke.mjs --shop "$SHOP" --index aan --country "$1" --sleutel optioneel --mandje "mandje/$1" > "uitslag-$1.txt" 2>&1
}

twee_keer() {
  controle "$1" && return 0
  echo "$1: fout, over $WACHT s nog een keer"; cat "uitslag-$1.txt"
  sleep "$WACHT"
  controle "$1"
}

declare -A pid
for m in $MARKTEN; do twee_keer "$m" & pid[$m]=$!; done
fout=""
for m in $MARKTEN; do wait "${pid[$m]}" || fout="$fout $m"; done
for m in $MARKTEN; do cat "uitslag-$m.txt"; done

[ -n "${GH_TOKEN:-}" ] || { echo "geen GH_TOKEN: geen issue"; [ -z "$fout" ]; exit; }
gh label create "$LABEL" --description "Automatische bewaking van de live shop" --color B60205 2>/dev/null || true
open=$(gh issue list --label "$LABEL" --state open --limit 1 --json number --jq '.[0].number // empty') || exit 1

if [ -z "$fout" ]; then
  if [ -n "$open" ]; then
    gh issue comment "$open" --body "✅ Hersteld: de controle van alle landen en talen is weer groen. $RUN_URL"
    gh issue close "$open"
  fi
  exit 0
fi

if [ -z "$open" ]; then
  {
    echo "De automatische controle van $SHOP ging twee keer achter elkaar fout voor:$fout."
    echo
    for land in $fout; do echo "**${land^^}**"; echo '```'; grep '❌' "uitslag-$land.txt" || tail -5 "uitslag-$land.txt"; echo '```'; done
    echo
    echo "Volledige uitslag: $RUN_URL"
    echo
    echo "Zolang dit issue open is, komt er geen nieuw issue bij. Is de shop weer goed, dan sluit het vanzelf."
  } > issue.md
  gh issue create --title "Shop-controle faalt:$fout" --label "$LABEL" --assignee "$EIGENAAR" --body-file issue.md
fi
exit 1
