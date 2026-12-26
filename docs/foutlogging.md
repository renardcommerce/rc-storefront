# Foutlogging

De shop houdt zijn eigen fouten bij. Er gaat niets naar een externe dienst (besluit R 25-12-2026: geen Sentry).

## Wat er gebeurt
1. **Serverfout** (pagina, serveractie of route): `onRequestError` in `src/instrumentation.ts` telt hem en schrijft één regel `[fout] {…}` in de serverlog.
2. **Een klant ziet de foutpagina:** `ErrorView` meldt dat bij `POST /api/fout`. Die telt en logt op dezelfde manier.
3. **`GET https://rcchoice.nl/api/fout`** geeft de telling: het laatste half uur, de laatste dag, en per fout de soort, paginasoort, code en het aantal.
4. **De bewaking** leest die telling elke 15 minuten (`scripts/fouten-melding.sh`). Bij 3 of meer fouten in een half uur komt er één GitHub-issue met het label `fouten`; GitHub mailt dat. Een dag zonder fouten sluit het issue vanzelf.

## Privacy
- De telling en het issue zijn openbaar. Er staat daarom nooit een fouttekst, adres, naam of ordernummer in.
- De fouttekst staat alleen in de serverlog. E-mailadressen, ID's, sleutels, telefoonnummers en alles achter een `?` zijn er dan al uit gehaald.
- Er worden geen cookies gezet en geen klantgegevens bewaard.

## Een fout opzoeken
1. Neem de code uit het issue (of uit de foutpagina die een klant stuurt).
2. Coolify, `rc-storefront`, Runtime Logs: zoek op `[fout]` en de code.

## Grenzen
- De telling staat in het geheugen en begint na elke deploy opnieuw. De serverlog van de vorige container is dan ook weg.
- Fouten die de code zelf opvangt (bijvoorbeeld een mislukte adresstap) tellen niet mee; die staan als gewone regel in de serverlog.
- Een fout in de middleware telt niet mee. De shop is dan onbereikbaar en dat ziet de smoke.
- Iedereen kan met moeite een valse browsermelding sturen. Gevolg: hooguit een onterecht issue. Er zit een rem op van 20 per minuut.
- Fouten in `rc-medusa` vallen hierbuiten.
- Een browserfout wordt pas na 1,5 seconde gemeld. Issue 202 (26-12) was loos alarm: Safari breekt een lopend verzoek af als je de pagina verlaat, en meldde dat als fout. Nagebootst op live: 7 van de 10 keer bij direct weggaan, 0 van de 20 keer bij blijven of op de winkelwagen tikken, en nooit een zichtbare foutpagina.

Proef van het alarm: Actions, Bewaking, "Run workflow", vinkje bij "Proefalarm". Sluit de twee proefissues daarna.
