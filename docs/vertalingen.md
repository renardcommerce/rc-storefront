# Nieuwe en gewijzigde producten in andere talen

Medusa blijft Nederlands. De shop vertaalt bij het tonen. Er staat nooit lege tekst: wat niet vertaald is, blijft Nederlands.

## Wat gaat vanzelf goed

| Wat er in Medusa gebeurt | Wat de klant ziet op `/fr` en `/en` |
|---|---|
| Nieuw product, titel volgens de vaste patronen ("HDMI naar HDMI Kabel - 8K 60Hz - 2 Meter") | Vertaalde titel, en een lijstje kenmerken als omschrijving |
| Nieuw product met een onbekend titeldeel ("Extra stevig") | Titel en omschrijving helemaal Nederlands, nooit half vertaald |
| Maat of snelheid gewijzigd bij een product met een eigen vertaling | De oude vertaling vervalt meteen; de titel komt uit de patronen, anders Nederlands |
| Andere woorden, zelfde getallen | De vertaling blijft staan en wordt gemeld als verouderd |
| Nieuwe categorie | Naam en omschrijving Nederlands |

Volgorde: eigen vertaling per product (`src/lib/content/<taal>/products.ts` en `src/lib/content/vertalingen/<taal>.json`), dan de patronen (`src/lib/i18n/titles.ts`), dan het Nederlands.

## Hoe je het merkt

- **Dagelijks:** de bewaking draait één keer per dag `scripts/vertaal-melding.sh`. Mist er iets, dan komt er één issue "Producten zonder vertaling" en mailt GitHub R. Is het opgelost, dan sluit het issue vanzelf. Dit werkt alleen als de bewaking zelf start (zie `docs/LIVEGANG.md`).
- **Zelf kijken:** `npx tsx scripts/vertaal-check.mjs` (alleen lezen; `--talen de` voor een taal die nog niet live is).

| Melding | Betekenis |
|---|---|
| ontbreekt | De klant ziet Nederlands |
| verouderd | Het Nederlands is gewijzigd na de vertaling |
| kort | Te koop, maar de omschrijving is alleen het lijstje uit de titel |

De controle kijkt ook naar schermteksten, categorienamen, materiaal en eigen productteksten.

## Vaste werkwijze (Claude)

1. Schone werkmap op een verse `main`. `npx tsx scripts/vertalen.mjs open` maakt `vertaalwerk.json` (komt niet in git). Met `--kort` ook de te korte omschrijvingen.
2. Vul elke lege tekst in. Zelfde getallen, zelfde HTML, geen prijzen, alleen feiten uit het Nederlands. Bij "verouderd" staat de oude vertaling onder `was`. Woordkeus: kijk naar vergelijkbare producten in `src/lib/content/<taal>/products.ts`.
3. `npx tsx scripts/vertalen.mjs verwerk` keurt alles en slaat pas op als er geen enkele fout is: leeg, andere getallen, Nederlandse woorden, andere opmaak, een prijs.
4. `npx tsx scripts/vertaal-check.mjs` moet groen zijn.
5. `npx tsx scripts/vertalen.mjs pr` draait de tests en opent de PR. Het is een zichtbare wijziging: eerst laten zien, mergen na "ja" van R.

Klopt een "verouderde" vertaling nog (alleen een typefout in het Nederlands hersteld)? Dan `npx tsx scripts/vertalen.mjs bron --handle <handle>`: dat legt het huidige Nederlands vast als basis. Ook dit gaat via een PR.

Kiest een product een nieuw patroon dat vaker terugkomt, maak er dan een regel van in `titles.ts`; voor een los deel is `delen` in `vertalingen/<taal>.json` genoeg.

## Wat er niet onder valt

- De eigen specificatietabel en vragen (`product-texts.ts`) staan vast per product, ook in het Nederlands. Wijzigt een product in Medusa, dan meldt de controle "verouderd"; loop dan ook die tekst na.
- Producten in bestel- en verzendmails (rc-medusa) blijven Nederlands.
- Koopgidsen en servicepagina's: tests in `src/lib/content/local.test.ts` houden tegen dat een taal achterloopt.
