# Franstalige feed voor België in Merchant Center

Onderzoek en bouw van 26-12-2026. Sinds 26-12 staat de bron in Merchant Center (na ja van R); 14 van 14 producten zijn goedgekeurd.

## Advies

**Ja, zinvol, maar niet met haast.** Het is gratis en past bij hoe Google werkt. De winst is nu klein: we hebben 14 bestelbare producten en België leverde 7 van de 81 vertoningen op (Search Console, 16 t/m 23 december). Beste moment: nadat Google de Franse pagina's heeft opgenomen (nakijken vanaf 29-12).

## Stand nu

| Bron in Merchant Center 767180961 | Land | Taal | Producten |
|---|---|---|---|
| PRODUCTS SOURCE 4 (`google-nl.xml`) | Nederland | Nederlands | 14 |
| PRODUCTS SOURCE 3 (`google-be.xml`) | België | Nederlands | 14 |
| Gevonden door Google (rcchoice.nl) | automatisch | Nederlands | 18, uitverkocht |

Alle 46 zijn goedgekeurd. In 28 dagen kwamen er 2 klikken uit Merchant Center. Een Franstalige Belg ziet nu alleen Nederlandse producttitels.

## Wat Google vraagt

- Een tweede taal in hetzelfde land mag, met een eigen gegevensbron in die taal ([talen en valuta](https://support.google.com/merchants/answer/160637?hl=en), [meer landen en talen](https://support.google.com/merchants/answer/7448571?hl=en)).
- Dezelfde product-ID's gebruiken in elke taal ([ID](https://support.google.com/merchants/answer/6324405?hl=en)).
- Titel, omschrijving, productpagina en afrekenen in de taal van de feed. Anders vertonen producten minder of worden ze afgekeurd ([landingspagina](https://support.google.com/merchants/answer/4752265?hl=en)).

## Wat ervoor nodig is

| Stap | Wie | Stand |
|---|---|---|
| Franse productpagina's, checkout en juridische pagina's live | C | Klaar sinds 25-12 |
| Nieuw bestand `google-be-fr.xml`: Franse titel, omschrijving, kenmerken en categorie, links naar `/fr`; zelfde ID's, prijzen en voorraad als `google-be.xml` | C | Klaar: `https://rcchoice.nl/feeds/google-be-fr.xml`, 14 producten |
| Feedcontrole en dagelijkse bewaking uitbreiden met de Franse feed | C | Klaar: `scripts/feed-check.mjs` controleert `be-fr` standaard mee |
| Gegevensbron toevoegen: land België, taal Frans, dagelijks ophalen | Claude, na "ja" van R | ✅ 26-12, bron `10807614450`, label BE |
| Verzending en retourbeleid voor België | C | Gelezen 26-12: "Standaard BE" (2 tot 4 dagen) en het retourbeleid (14 dagen, kosten voor de klant) gelden voor alle producten. Niets extra's nodig |
| Na een week de goedkeuringen lezen | C | Daarna |

De bestaande feeds blijven ongewijzigd. Een product zonder goede Franse titel of omschrijving hoort niet in de Franse feed; de feed laat het dan vanzelf weg en `scripts/vertaal-check.mjs` meldt het.

## Risico

- **Klein en terug te draaien:** worden Franse producten afgekeurd, dan verwijder je alleen die bron. De Nederlandse bronnen staan daar los van.
- **Taal:** de Franse teksten zijn niet nagelezen door een moedertaalspreker.

## Niet doen

- **Engelse feed voor Nederland:** kan technisch, maar er is nog geen enkel teken van vraag. Pas bekijken als Search Console Engelse zoekopdrachten uit Nederland laat zien.
- **Duitse feed:** `/de` staat niet live.
