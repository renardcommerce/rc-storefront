# Livegang shop.rcchoice.nl: checklist

> **Nieuwe chat? Ga direct naar "EINDOVERDRACHT 26-12-2026" verderop.** Het draaiboek hieronder is afgerond.

## DRAAIBOEK na terugkomst Renard (geschreven 24-12-2026)

Volgorde: 0 → A → B → C. Eén stap tegelijk; pas verder als de test groen is. R klikt in Coolify, C meet en test. Kies een rustig moment, reken op ongeveer een uur. Nooit "Restart Proxy". Knopnamen komen uit de Coolify-docs en kunnen iets anders heten. Klopt een scherm niet: stoppen en melden.

### Draaiboek starten (afgerond op 24-12-2026)
- **Startzin van R:** "start draaiboek". Lees dan `CLAUDE.md`, dit draaiboek en het blok OVERDRACHT, en begin bij stap 0.
- **Stand 24-12-2026 (avond): 0, A, B en C zijn gedaan. Het draaiboek is klaar.** Zie "Uitkomst" hieronder.
- R gaf op 24-12 toestemming om 0, A, B en C zelf uit te voeren. Voor nieuwe stappen in Coolify geldt weer: eerst "ja".
- **rc-medusa draait `66065a8`** (#45, sinds 25-12 13:25 UTC). Terug kan via **Rollback** naar `affdbe3`; laat `AUTH_MFA_ENCRYPTION_KEY` dan staan.
- Controles na elke stap: `node scripts/smoke.mjs --index aan`, hetzelfde met `--country be`, `node scripts/redirect-check.mjs`, `node scripts/feed-check.mjs`, `node scripts/seo-check.mjs`.

### Uitkomst (24-12-2026)
| Stap | Uitkomst |
|---|---|
| 0. Back-up | Gemaakt 24-12 15:12 UTC, 686 KB, ook op S3. Lokaal teruggezet in een tijdelijke Postgres 16: geen fouten, 166 producten, 18 categorieën, 9 bestellingen, 3 promoties |
| A. rc-storefront | Labels, healthcheck en leegloop staan aan. Sinds het nieuwe startcommando (`node node_modules/next/dist/bin/next start -p 8000`) loopt de oude container 8 s leeg en blijft er geen verzoek meer hangen. Metingen: `docs/deploy/zero-downtime.md` |
| B. rc-medusa | Headers staan op API en admin, `X-Powered-By` is weg. Draait `8f8db63` (zelfde app als `c48f43e`). 1,5 s onderbreking bij de wissel |
| C. #36 | **Live sinds 24-12 16:27 UTC**: Medusa 2.25.4, Node 22, commit `5e85f34`. Verse back-up vooraf: 16:22:53 UTC, 697 KB, ook op S3. Migratie zonder fouten, 116 van de 166 producten aan het standaard verkoopkanaal gekoppeld. Producten, categorieën, prijzen en voorraad in de winkel-API zijn exact gelijk aan ervoor. Bij de wissel 1 van 768 verzoeken zonder antwoord. Terug kan via **Rollback** naar `8f8db63` |

De labels van vóór A en B staan in `docs/deploy/coolify-labels.md`.

### 0. Vooraf
1. R zegt "start draaiboek". C draait smoke NL en BE, redirects en feed. Alles groen, anders niet beginnen.
2. R maakt een back-up: Coolify → de Postgres van rc-medusa → **Backups** → bij het bestaande schema **Back up now**.
3. Onder **Executions** staat een nieuwe regel met *Success* en een grootte (was ongeveer 630 KB op 14-12).
4. **Download backup** en bewaar het bestand op de eigen pc. Er staan klantgegevens in: niet in de chat, GitHub of de projectmap.
5. Aangeraden: één keer proberen terug te zetten in een losse, tijdelijke Postgres van dezelfde versie (zie "Back-up terugzetten"). Op 24-12-2026 één keer gelukt, lokaal. Daarna die tijdelijke database weer weghalen.

### A. rc-storefront: geen fouten meer bij een deploy
Achtergrond: `docs/deploy/zero-downtime.md`.

1. Coolify → rc-storefront → **General** → **Container labels**: kopieer alles naar een kladblok.
2. **Label management** op **Managed manually**.
3. Voeg toe:

   ```
   traefik.http.middlewares.rc-storefront-retry.retry.attempts=4
   traefik.http.middlewares.rc-storefront-retry.retry.initialinterval=100ms
   ```

4. Zoek `traefik.http.routers.https-0-<id>.middlewares=…` en zet er `,rc-storefront-retry` achter. Bestaat die regel niet: stoppen.
5. Zoek `traefik.http.services.https-0-<id>.loadbalancer.server.port=8000`. Voeg toe, met precies dezelfde `<id>`:

   ```
   traefik.http.services.https-0-<id>.loadbalancer.healthcheck.path=/api/health
   traefik.http.services.https-0-<id>.loadbalancer.healthcheck.interval=1s
   traefik.http.services.https-0-<id>.loadbalancer.healthcheck.timeout=2s
   ```

6. **Environment Variables**: `NEXT_MANUAL_SIG_HANDLE` = `true` (runtime, niet bij de build). **Stop Grace Period** blijft 30 s.
7. **Save** → **Redeploy**.

**Test A**
- R: shop openen op de telefoon, product in het mandje.
- C: `/nl`, `/be` en `/api/health` geven 200, http gaat naar https, smoke NL en BE, redirects 34 van 34, checkout tot de betaalstap.
- C meet de twee volgende deploys met `node scripts/deploy-watch.mjs --sec 600 --wissel` (een docs-PR is genoeg: elke merge naar `main` deployt). Klaar bij 0 fouten. De redeploy van stap 7 zelf mag nog een fout geven.

**Terug:** Container labels → **Reset to defaults** → **Managed by Coolify** → `NEXT_MANUAL_SIG_HANDLE` weg → Save → Redeploy.

### B. rc-medusa: beveiligingsheaders op api.rcchoice.nl
Nog niet eerder uitgeprobeerd. De redeploy bouwt de huidige versie opnieuw; daarom is de back-up van stap 0 er al.

1. Coolify → rc-medusa → **General** → **Container labels**: kopieer alles naar een kladblok.
2. **Label management** op **Managed manually**.
3. Voeg toe:

   ```
   traefik.http.middlewares.rc-medusa-headers.headers.stsSeconds=31536000
   traefik.http.middlewares.rc-medusa-headers.headers.contentTypeNosniff=true
   traefik.http.middlewares.rc-medusa-headers.headers.frameDeny=true
   traefik.http.middlewares.rc-medusa-headers.headers.referrerPolicy=strict-origin-when-cross-origin
   traefik.http.middlewares.rc-medusa-headers.headers.customResponseHeaders.X-Powered-By=
   ```

4. Zoek `traefik.http.routers.https-0-<id>.middlewares=…` en zet er `,rc-medusa-headers` achter. Bestaat die regel niet: stoppen.
5. **Save** → **Redeploy**. Wacht tot de log `Server is ready on port: 9000` toont.

**Test B**
- R: inloggen op `api.rcchoice.nl/app`, een bestelling en een product met foto openen.
- C: `/health` 200 met de nieuwe headers en zonder `X-Powered-By`, smoke NL en BE, feed, checkout tot de betaalstap.

**Terug:** Reset to defaults → Managed by Coolify → Save → Redeploy.

### C. rc-medusa #36: Medusa 2.25.4
1. B is groen en er loopt geen bestelling of retour.
2. Maak een **nieuwe back-up** (stap 0.2 t/m 0.4). Noteer het tijdstip.
3. Vraag R of #36 de 116 producten mag koppelen aan het standaard verkoopkanaal. Zonder "ja" niet mergen: dan verdwijnen ze uit de shop.
4. Coolify → rc-medusa → **Rollback**: noteer welke versie nu draait en of er onder **Available images** al images staan.
5. R zegt "ja, merge #36". C merget. Dat zet nog niets live (rc-medusa deployt alleen met de hand).
6. R: **Redeploy**. Wacht tot de log `Server is ready on port: 9000` toont. De oude versie hoort door te draaien tot de nieuwe gezond is; reken toch op een paar minuten waarin bestellen kan haperen.
7. Mislukt de deploy, dan blijft de oude versie draaien: niets terugzetten, de log laten staan en C roepen.

**Test C**
- R: inloggen op de admin; bestellingen, producten en voorraad bekijken.
- C: `/health`, smoke NL en BE (6 betaalmethodes), feed (14 per land), SEO-controle, menu, checkout tot en met het doorsturen naar de betaalpagina.
- Eerste echte bestelling: samen volgen in Mollie, de bevestigingsmail en ChannelDock. Dat is vooraf niet te testen.

**Terug, in deze volgorde**
1. rc-medusa → **Rollback** → oude image → **Roll back to this image**. Staat hij er niet: C maakt een revert-PR, R doet Redeploy. De database hoeft niet terug: in de proef werkte de oude versie op de bijgewerkte database.
2. Test C opnieuw.
3. Alleen als er gegevens beschadigd zijn: de back-up terugzetten.

### Back-up terugzetten
Alles van na de back-up verdwijnt uit Medusa, ook betaalde bestellingen. Noteer die eerst uit Mollie en ChannelDock.

1. Coolify → rc-medusa → **Stop**.
2. De Postgres → **Backups** → **Import backup** → **File** → het gedownloade bestand.
3. **Replace objects that already exist** aanzetten (staat standaard uit; zonder deze optie kan het terugzetten mislukken).
4. Controleer dat dit de juiste database is. Start het terugzetten en wacht op een geslaagde uitkomst onder **Database Restore Output**.
5. rc-medusa weer starten met de versie die bij de back-up hoort (**Rollback**).
6. Test C, en het aantal bestellingen vergelijken met Mollie.

Voor de proef in een losse database: alleen stap 2 t/m 4, in de tijdelijke database. rc-medusa blijft dan gewoon draaien.

Bronnen: Coolify-docs [back-ups](https://coolify.io/docs/databases/backups), [terugzetten](https://coolify.io/docs/databases/restore) en [rollbacks](https://coolify.io/docs/applications/deployments/rollbacks), gelezen op 24-12-2026.

## EINDOVERDRACHT 26-12-2026 (lees dit eerst)

**De fase is afgerond: 100% binnen scope** (`docs/100-punten.md`, besluit R). Er loopt niets meer. Dit blok is de stand; alles eronder is logboek.

### Nieuwe chat starten
Open een nieuwe chat in de map `rc-storefront` en plak:

> Lees CLAUDE.md en "Eindoverdracht" in docs/LIVEGANG.md. Draai de vaste controles op live en meld de stand. Daarna: [wat je wilt].

### Wat staat live
| Onderdeel | Stand |
|---|---|
| Shop | `https://rcchoice.nl`: `/nl`, `/be`, `/fr`, `/en` en `/de`. Elke merge naar `main` gaat vanzelf live |
| Backend | `https://api.rcchoice.nl`, rc-medusa `675fc64`, Medusa 2.25.4. Uitrollen alleen met de hand in Coolify, na "ja" van R en een verse back-up |
| Betalen en verzenden | Mollie live; ChannelDock en E-Freight aan |
| Assortiment | 166 producten, 14 bestelbaar (besluit R) |
| Mails | Bestelling, verzending, wachtwoord, retour en herroeping in NL, FR, EN en DE |
| Google | Drie eigen feeds (NL, BE en BE-Frans) met elk 14 producten; geen Duitse feed (besluit R); Klantreviews aan op alle vijf adressen; sitemap met 255 adressen. De automatische productbron is uitgezet op 26-12 na ja van R |
| Duits | Live sinds 26-12 op letterlijk ja van R. Levering alleen in Nederland en België, met een melding op elke pagina van `/de`. Voorwaarden en uitzetten: `docs/i18n.md`, sectie Duits |
| Uit | Sentry en betaald adverteren: besluit R, niets aan doen |

### Vaste controles (na elke uitrol, alleen lezen)
1. `node scripts/smoke.mjs --index aan --country nl`, en hetzelfde met `be`, `fr`, `en` en `de`. Gaat tot de betaalstap; er wordt niets betaald.
2. `node scripts/feed-check.mjs`
3. `node scripts/redirect-check.mjs`
4. `node scripts/seo-check.mjs`

Meten tijdens een uitrol: `node scripts/deploy-watch.mjs --sec 420 --wissel`. Iets terugdraaien: de pull request terugdraaien (shop) of Rollback in Coolify (backend; `AUTH_MFA_ENCRYPTION_KEY` laten staan).

### Bewaking
- Draait elke 15 minuten vanzelf op vijf adressen. Gaat er iets mis, dan komt er een GitHub-issue en stuurt GitHub een mail. Is het weer goed, dan sluit het issue vanzelf.
- Meldt ook fouten in de shop (`docs/foutlogging.md`) en ontbrekende vertalingen van nieuwe producten (`docs/vertalingen.md`).
- Nakijken: `gh run list --repo renardcommerce/rc-storefront --workflow bewaking.yml`.
- **De GitHub-token verloopt op 26-12-2027.** Daarna stopt de bewaking zonder melding. R maakt vóór die datum een nieuwe token en plaatst hem in Coolify bij `rc-assets` als `GH_BEWAKING_TOKEN` (Runtime, Lock, Redeploy). C typt of leest hem nooit.

### Open bij de eerste echte klantorder
R meldt dat er een order is; C kijkt alleen mee. Een testorder doen we nu niet (besluit R 26-12); de controlelijst staat in `docs/testorder.md`.
1. Betaling in Mollie en de bestelmail in de juiste taal.
2. Eén order in ChannelDock en E-Freight.
3. **Track & trace in de mail en in het account: daarmee sluit punt 18.**
4. Na verzending de knop "Retour aanmelden".
5. De vraag voor Google Klantreviews op de bevestigingspagina.

### Later nakijken
- **GitHub Actions ligt stil sinds 27-12-2026 19:00 UTC:** GitHub meldt een betalingsprobleem op het account. Bewaking en CI starten niet; de shop werkt gewoon (vaste controles 29-12 met de hand: 0 fouten). R betaalt zelf en zet het budget op 0. Er wordt niets gemerged tot R "GitHub werkt" typt. Dan in deze volgorde:
  1. CI van #211 opnieuw starten, mergen, vaste controles.
  2. Tak `claude/bewaking-server` (alleen lokaal op de laptop, commit 5e3dfb0) pushen als PR, mergen, vaste controles. Inhoud: bewaking als eigen kleine app op de server (`bewaking/`, uitleg in `docs/bewaking.md`), geen klok meer in GitHub, artifacts 1 dag, dubbele typecheck weg uit CI.
  3. App `rc-bewaking` in Coolify: R zei op 29-12 ja, maar wil de instellingen vooraf zien (voorgelegd 29-12, tabel in `docs/bewaking.md` op tak `claude/bewaking-server`). Na zijn akkoord op die instellingen aanmaken; R plakt zelf een nieuwe token (alleen `rc-storefront`, alleen Issues read/write). Na twee groene rondes de taak `bewaking-start` op `rc-assets` uitzetten.
  4. Na een ja van R: 35 oude artifacts van 26-12 verwijderen (53 MB).
  - De rekening komt waarschijnlijk niet van de shop: `rc-storefront` en `rc-medusa` zijn openbaar en daar is GitHub Actions gratis. Van de privérepo's die C mag bekijken gebruikt alleen `rc-cashflow-widget` echt minuten en opslag (84 runs, 204 MB).
- **Vanaf 29-12:** Search Console. De sitemap hoort 255 pagina's te tonen, met `/de` erbij.
- **Productfoto's:** voorstel klaar (29-12): 60 van de 65 sets, 1920 foto's in vier talen, ook in het Drive-archief. R keurde de eerste versie af: er stonden foto's van andere producten in. Alles is opnieuw gemaakt met alleen foto's van exact dit product, plus een controle die andere foto's weigert. Oordeel over de 65 sets: 17 OK, 24 aangepast, 24 twijfel (R beslist). Foto 4 van de 45 beeldsets heeft nu een gevuld scherm met het label uit de titel. Niets vervangen; wacht op ja van R. 10 sets niet gemaakt omdat foto en producttekst elkaar tegenspreken; R beslist. Zie `docs/productfotos.md`. **Nog open bij R:** de paren met dezelfde foto, foto 1 van 8720648987700 en 8720648987885 (beide invulvakjes kwamen leeg terug), de tien twijfelsets (`product-studio/twijfel-10.html`) en "verguld" uit drie omschrijvingen in Medusa. 16K 60Hz: check leverancier, niet claimen.
- **CAT8 "UTP":** R zoekt dit zelf uit; niets wijzigen.
- **Nalezen** van Frans, Engels en Duits door een moedertaalspreker en van de juridische teksten door een jurist: niet gedaan, R beslist.
- **Categorietitel "Netwerkkabels"** blijft gelijk tot 18-01-2027.

## OVERDRACHT 25-12-2026 (logboek)

De actuele stand staat in "Eindoverdracht" hierboven. De werkafspraken van Renard (account, LOG IN-stops, AKKOORDLIJST, wat zelfstandig mag, vorm van berichten) staan in `CLAUDE.md` in de root van deze repo en gelden voor elke sessie. De secties A t/m N hieronder zijn het logboek per fase.

### Logboek per punt (tot 26-12-2026)
1. **Wat draait er:** rc-storefront `main` met vijf adressen: `/nl`, `/be`, `/fr`, `/en` en `/de`, en rc-medusa `675fc64` (alleen met de hand). Audit per punt: `docs/100-punten.md`.
2. **Talen: Frans en Engels live sinds 25-12-2026 16:48 UTC** (#180 en #181). Gecontroleerd: smoke `nl`, `be`, `fr` en `en`, feeds NL en BE byte-voor-byte gelijk aan ervoor, SEO 192 sitemap- en 540 interne adressen, hreflang en canonical op alle 192 adressen met teruglink, 0 fouten. **Terug: `status` van `fr` en `en` in `src/lib/i18n/markets.ts` op `concept` en deployen.** Nulmeting Search Console vlak ervoor: 56 geïndexeerd, 82 niet (17 omleiding, 15 × 404, 24 gevonden, 13 gecrawld, 11 + 1 dubbel, 1 alternatief).
3. **rc-medusa #49 en #50: live sinds 25-12-2026 16:55 UTC** (`e6a61d1`), door C uitgevoerd in Coolify na "ja" en inloggen van R. Back-up vooraf: 16:47:07 UTC, 792 KB, ook op S3. Tijdens de wissel 238 verzoeken, 0 fout. Winkel-API (166 producten, prijzen, voorraad, 18 categorieën) en feeds exact gelijk aan ervoor; smoke op vier adressen, feed, redirects en SEO groen. Eén Franse wachtwoordmail naar R: bezorgd, tekst en link naar `/fr` kloppen. **Terug:** Rollback naar `66065a8`; `AUTH_MFA_ENCRYPTION_KEY` laten staan.
4. **renardcommerce.nl:** klaar. Geverifieerd in Search Console en geïmporteerd in Bing; de sitemap (1 pagina) is in beide ingediend, in Bing met status Success.
5. **Talen nakijken in Search Console vanaf 29-12:** sitemap hoort 255 pagina's te tonen, met Duits erbij (stond op 25-12 nog op 96), en er horen geen nieuwe redenen bij "niet geïndexeerd" te staan. De live-test van `/fr` op 25-12: "URL is beschikbaar voor Google".
6. **Bewaking: start sinds 26-12 vanzelf, elke 15 minuten.** GitHub deed dat zelf nooit; de klok is nu de geplande taak `bewaking-start` (`*/15 * * * *`) in Coolify bij `rc-assets`, met de token van R in `GH_BEWAKING_TOKEN` (Runtime, op slot; C leest hem nooit): `curl -fsS -m 20 -X POST -H "Authorization: Bearer $GH_BEWAKING_TOKEN" -H "Accept: application/vnd.github+json" -d '{"ref":"main"}' https://api.github.com/repos/renardcommerce/rc-storefront/actions/workflows/bewaking.yml/dispatches`. Runs staan in GitHub als `workflow_dispatch`: `gh run list --repo renardcommerce/rc-storefront --workflow bewaking.yml`. Bewijs: op 25-12 om 18:45:04 en 19:00:08 UTC vanzelf gestart en groen. **Verloopt de token, dan stopt de bewaking stil:** de taak in Coolify staat dan op Failed met 401. Nieuwe token plaatsen vraagt opnieuw een Redeploy van `rc-assets`.
7. **`rc-assets` opnieuw uitrollen is veilig (gedaan 26-12 na ja van R):** Coolify bouwt hem uit de privérepo `rc-assets` (`main`, `f7e403a`), zonder vaste opslag. Vooraf alle 516 productfoto's vergeleken met de repo (naam en grootte gelijk); tijdens de wissel 194 verzoeken, 0 fout; daarna 516 foto's gelijk. Zet dus nooit een foto los in de container: die verdwijnt bij de volgende uitrol.
8. **Bij de eerste echte order:** track & trace en account bekijken, en na verzending de knop "Retour aanmelden".
9. **Bedrijfssite:** R plakt `docs/rc-web-handoff.md` in de chat RC WEB CODE.
10. **Nieuwe producten vertalen (#185, live 25-12 17:21 UTC):** `docs/vertalingen.md`. De dagelijkse bewaking meldt een ontbrekende of verouderde vertaling als GitHub-issue (label `vertalingen`); zonder vertaling staat er Nederlands, nooit een lege tekst. Eén keer op GitHub gedraaid: Frans en Engels compleet.
11. **Duits (`/de`): gebouwd in #186, live sinds 26-12, zie de Eindoverdracht.** Vóór die tijd: bestaat alleen met `NEXT_PUBLIC_LANG_PREVIEW=de`; zonder die instelling zit er geen Duitse tekst in de bundel. Getest in een lokale productiebuild: 136 pagina's, smoke, zoeken en de checkout tot het adres. Live zetten en wat nog nodig is: `docs/i18n.md`, sectie Duits. Eén keer door AI nagelezen, niet door een moedertaalspreker of jurist.
12. **Franse feed voor België:** de shop levert `/feeds/google-be-fr.xml` (14 producten, zelfde ID's en prijzen als `google-be.xml`). Toegevoegd in Merchant Center op 26-12 na ja van R (bron `10807614450`: België, Frans, label BE, dagelijks). 14 van 14 goedgekeurd, bestand zonder problemen; de bronnen NL en BE zijn niet aangeraakt. Zie `docs/seo/feed-be-frans.md`.
13. **Marketinggesprek met R:** agenda in `docs/marketing-gesprek.md`.
14. **Werkwijze sinds 26-12:** storefront-PR's merget C zelf, ook zichtbare. Alleen vragen bij `rc-medusa`, Coolify/DNS/server, juridisch, prijzen/voorraad/productdata, kosten en nieuwe accounts. Zie `CLAUDE.md`.
15. **Eigen foutlogging (#189, live 26-12):** `docs/foutlogging.md`. De telling staat op `/api/fout`; de bewaking opent een issue bij 3 of meer fouten in een half uur. Vond meteen een echte fout: uitgelogd `/account/orders` openen gaf een serverfout op de achtergrond (klant zag gewoon de inlogpagina); hersteld in #190.
16. **De 15 mislukte verzoeken bij de uitrol van #189 (18:29:47 tot 18:29:50 UTC) lagen niet aan de shop.** Een VPN op de meetcomputer verbond in die seconden opnieuw en hield alle verkeer tegen (`EACCES` komt van Windows zelf; het Windows-logboek toont de nieuwe VPN-dienst om 18:29:48). `deploy-watch.mjs` meldt zulke fouten nu apart. De uitrollen erna (#190, `rc-assets`, #192): 0 fouten.
17. **QA op alle schermen (26-12, #194):** 9 schermen (360 tot 1920 en liggende telefoon), licht en donker, vier adressen, plus de ingelogde pagina's met testgegevens. Hersteld: intern label "CONCEPT" op de Franse en Engelse herroepingspagina, onleesbare tekst in donker op bestelbevestiging en account, Nederlandse namen in het Franse en Engelse account, scrollen opzij bij besteldetails op 360 px, tikvlakken onder 44 px, afgekapte productnamen, onscherpe foto's op precies 1024 px, header op een liggende telefoon. Gebruik voor kleuren alleen de themakleuren (`bg-surface`, `text-ink`, `border-line`), nooit `bg-white` of `gray`: die zijn in donker onleesbaar. Live sinds 25-12 20:09 UTC (26-12 bij R), smoke op vier adressen, feeds, 34 redirects en SEO daarna groen. Tabel per pagina en scherm, Lighthouse en wat nog bekend is: `docs/qa-schermen.md`. **Terug:** #194 terugdraaien.
18. **Startpagina op de telefoon (26-12, #196, wens van R):** titel, knop, drie beloftes, categorieën, snelkoppelingen en de eerste producten in ongeveer één scherm. Desktop gelijk. Live 25-12 20:36 UTC: 347 verzoeken tijdens de wissel, 0 fout; Lighthouse mobiel 94/100/100/100. **Terug:** #196 terugdraaien.
19. **Logboek, achterhaald: Duits is sinds 26-12 weer live op letterlijk ja van R.** Daarvoor stond het uit (besluit R 26-12): achter de flag, `/de/…` gaat tijdelijk (307) naar dezelfde pagina in een taal die live is.** Live zetten alleen na een letterlijk "ja, Duits live"; stappen in `docs/i18n.md`. Het openen in de taal van het toestel blijft; een Duits toestel krijgt Engels, of de volgende taal in zijn lijst. **Geschiedenis (#197, 25-12 20:43 UTC tot 26-12):** vijf adressen, sitemap 240 pagina's, levering alleen Nederland en België. C zette Duits live na een los chatbericht van R ("we knallen gelijk ook duitse taal erbij"), terwijl R eerder die dag "nog NIET live" had besloten; C had dat eerst moeten navragen. **Uitgezet in #206, 26-12 14:32 UTC:** 192 verzoeken tijdens de wissel, 0 fout; daarna smoke op vier adressen, feeds gelijk, 34 redirects en SEO (204 en 552 adressen) 0 fouten; geen `/de` in sitemap, hreflang, taalkiezer of de drie feeds. De Duitse mails in rc-medusa #51 worden niet gebruikt.
20. **Taalkeuze onthouden en Duitse klantmails (26-12, akkoord R "alles mag live"):** de shop onthoudt de taal die een klant zelf kiest (#199, regels in `docs/i18n.md`). Bestel-, verzend- en wachtwoordmail in het Duits: rc-medusa #51, geen databasewijziging. **Live:** shop 25-12 21:17 UTC (352 verzoeken, 0 fout), backend `675fc64` 25-12 21:19 UTC (204 verzoeken, 0 fout). Back-up vooraf: 21:14:19 UTC, 825 KB. Winkel-API exact gelijk aan ervoor. Niet getest: een echte Duitse mail in een inbox; de techniek is dezelfde als bij de Franse, die wel is bezorgd. **Terug:** Coolify, rc-medusa, Rollback naar `e6a61d1`.
21. **Safari, iPhone en Android, snelheid en Google (26-12, #201):** `scripts/toestellen/check.mjs` draait via de workflow `toestellen` op GitHub in WebKit (de motor van Safari) en Chromium, op alle adressen, tot en met de betaalmethodes; er wordt niets betaald. Bestellen werkte overal. Hersteld: iPhones zoomden in op invulvelden, de knop "In winkelwagen" brak af op 320 px, en paginatitels waren te lang voor Google. Drie nieuwe gidsen (17 t/m 19) in vier talen. Uitkomsten: `docs/qa-schermen.md`.
22. **Stille React-fout #418: oorzaak gevonden (26-12).** Een fout in React zelf: valt een stuk van de pagina precies in een pauze van het opbouwen binnen, dan telt React één element te ver en bouwt het de hele pagina opnieuw op. Next 16 heeft de reparatie, 15.5.31 niet. `src/lib/react-hydratie.js` neemt hem over tijdens de bouw. Nagebootst: zonder reparatie 20 van de 20 keer fout, met reparatie 0 van de 20. **Bij een nieuwe Next:** stopt de bouw met een melding over dit bestand, lees dan de uitleg bovenin.
23. **#201 live sinds 26-12 13:36 UTC.** 602 verzoeken tijdens de wissel, 0 fout; vaste controles groen op vijf adressen, 255 adressen in de sitemap, feeds gelijk.
24. **Google Klantreviews:** live op NL, BE, FR, EN en DE na akkoord R op de privacytekst (26-12; Duits later die dag). Overeenkomst was al ondertekend (23-10-2024). Zie `docs/klantreviews.md`.
25. **Besluiten R uit het marketinggesprek (26-12):** kortere Google-titels bij netwerkkabels (gedaan), Klantreviews voorbereiden (24), voorraad blijft 14 producten, betaald adverteren pas later.
26. **Merchant Center toonde 62 producten:** 42 uit onze drie feeds en 20 uit de automatische productherkenning van Google (bron `rcchoice.nl`, type "Online winkel", 15 NL en 5 BE, alleen gratis vermeldingen). Het zijn 19 verschillende producten, allemaal niet op voorraad; geen overlap met onze feeds. **Uitgezet op 26-12 na ja van R** (Gegevensbronnen → bron `rcchoice.nl` → menu → "Stoppen met producten beheren"); onze drie feeds met elk 14 producten zijn niet aangeraakt. **Terug:** Gegevensbronnen → "Alle gevonden producten toevoegen". Niet kiezen: "Alle automatisch gevonden producten verbergen". Gevolg volgens [Google](https://support.google.com/merchants/answer/7538732): mogelijk iets minder verkeer; gewone zoekresultaten blijven. Klantenservicegegevens: door R zelf ingevuld op 26-12 (voorkeur e-mail).
27. **Testorder: niet nu (besluit R 26-12).** De controles uit `docs/testorder.md` doen we bij de eerste echte klantorder.

**Taal in de mails (25-12, in #181 en rc-medusa #50):** de shop zet bij het opslaan van het adres `metadata.market` (`nl`, `be`, `fr` of `en`) op de winkelwagen; Medusa kopieert dat naar de bestelling. De wachtwoordaanvraag stuurt hetzelfde veld mee. Retour- en herroepingsmail stuurt de shop zelf, teksten in `src/lib/content/mail-texts.ts`; de andere drie in rc-medusa, `src/modules/resend/mail-texts.ts`. Getest: Nederlandse mails gelijk aan de vorige versie, adresstap in `/fr` en `/nl` zet de juiste waarde. Niet getest: een echte Franse of Engelse mail in een inbox.

**Nachtronde 25-12:**
- #178 live na een proef met een nagemaakte order: knop, formulier, bevestiging en klantmail (aangekomen bij R, retouradres klopt). De kopie aan de klantenservice is alleen als tekst bekeken. Tijdens de wissel 306 verzoeken, 0 fouten; daarna alle vaste controles groen.
- Staffelkorting staat live en klopt op de cent; de audit had het mis.
- Een lokale productiebuild met indexering aan meldt na 2 minuten adressen bij IndexNow. Start zo'n build daarom altijd met uitgaand verkeer geblokkeerd, behalve naar de API en het CDN.
- Besluiten R: geen Sentry; niets doen aan afmetingen en voorraad.

**Gevonden bij het nalezen, niet aangepast:** CAT8-kabels heten "UTP", terwijl CAT8 volgens de standaard afgeschermd hoort te zijn (R controleert dit zelf; niets wijzigen, geen contact met de leverancier); de gids "Netwerkkabel verlengen" toonde het verkeerde koppelstuk (1 naar 2; hersteld op 26-12, nu 1 naar 1 zodra dat op voorraad is, met een kabel van 3 meter ernaast); het account noemde "ruiling", dat nergens anders wordt aangeboden (hersteld in #190); de checkout noemde een knop "Bestelling plaatsen" die "Betalen en bestelling plaatsen" heet (hersteld in #192, akkoord R 26-12: de zin neemt de knoptekst nu letterlijk over, in alle talen; Duits, niet live: "Zahlungspflichtig bestellen").

**Avondronde 25-12:**
- #176: de shop zoekt zelf (`src/lib/util/product-search.ts`) in plaats van via Medusa: synoniemen, lengtes, EAN, typefouten, sorteren op relevantie. Een nieuw synoniem komt in `SYNONYMS`. Te hoog paginanummer gaat ook met filters naar de laatste pagina.
- #177: bestellingen kwamen uit de cache, waardoor een klant een oude status zag; nu altijd vers. Regio's en verzendopties verversen elke 5 minuten. Track & trace in het account. Het e-mailformulier in "Mijn gegevens" meldde succes maar wijzigde niets en is vervangen. Afrekenen zonder winkelwagen gaat naar de winkelwagen.
- In rc-medusa zet niets een bestelling op "bezorgd". #178 rekent daarom vanaf de verzenddatum.
- Na #177: smoke, redirects, feed en SEO groen, 324 verzoeken tijdens de wissel zonder fout. Checkout in de browser: BE goed; NL ging één keer mis bij het opslaan van het adres, daarna 2 van 2 goed. Waarschijnlijk omdat NL en BE in de test tegelijk hetzelfde e-mailadres gebruikten; niet bewezen. Draai ze na elkaar.

**Docker en de cache (sinds 25-12, belangrijk):**
- Verandert alleen `docs/`, `.github/` of de Dockerfile-uitleg, dan gebruikt Docker de vorige build opnieuw. Zo'n deploy duurt een halve minuut in plaats van ruim 2,5. Dat is goed, geen fout.
- Gevolg: gegevens die bij de build zijn opgehaald, worden dan niet ververst. Producten, prijzen, voorraad, categorieën en collecties verversen daarom zelf elke 5 minuten (`revalidate: 300` in `src/lib/data/`; categorieën en collecties sinds #174, bewaakt door `catalog-cache.test.ts`).
- Regio's en verzendopties doen dat sinds #177 ook. Bestellingen komen nooit uit de cache.
- Komt er een nieuwe `fetch` met `force-cache` bij, geef hem dan ook een `revalidate`.

**GitHub-token voor de bewaking (R doet dit zelf, alleen als punt 2 leeg is):** GitHub → foto rechtsboven → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token. Resource owner `renardcommerce`; einddatum kiezen en in de agenda zetten; Repository access: Only select repositories → alleen `rc-storefront`; Permissions → Repository permissions → **Actions: Read and write** (Metadata komt er vanzelf bij), verder niets. De token nooit in de chat: R plakt hem zelf in Coolify, alleen Runtime. Spreek eerst af in welke container de taak draait; liever niet in die van de shop, want dan staat de token naast de openbare website.

### Stand
- De shop draait live op `https://rcchoice.nl` (NL en BE), backend `https://api.rcchoice.nl`. Mollie live, ChannelDock/E-Freight aan, indexering aan, Google-tag met Consent Mode v2 en cookiebanner aan (GA4 `G-NVK7MCYD1W`).
- Alle oude domeinen (shop.rcchoice.nl, www, rcchoice.com, rc-choice.nl/.com) geven een 301 met pad naar rcchoice.nl (J). Oude Shopify-paden geven een 301 naar het juiste product of de juiste categorie (L).
- Google Merchant Center 767180961: 3 feeds (`/feeds/google-nl.xml`, `/feeds/google-be.xml`, `/feeds/google-be-fr.xml`), 14 producten per feed, goedgekeurd; gratis vermeldingen aan (K).
- Search Console (`sc-domain:rcchoice.nl`) en Bing Webmaster Tools hebben de sitemap `https://rcchoice.nl/sitemap.xml` (204 adressen sinds 26-12; op 25-12 in beide opnieuw ingediend). `renardcommerce.com` staat ook in allebei, met `https://renardcommerce.com/sitemap.xml` (1 adres). Search Console is sinds 22-12 gekoppeld aan Merchant Center 767180961.
- IndexNow (sinds 22-12, #113): de site meldt de adressen uit de sitemap zelf aan Bing, twee minuten na elke start van de server (dus na elke deploy), alleen op productie met indexering aan (`src/instrumentation.ts`, `src/lib/seo/indexnow.ts`). Het sleutelbestand staat in `public/` en is openbaar; de sleutel is geen geheim. Met de hand: `node scripts/indexnow.mjs` (`--dry` toont alleen wat er gemeld zou worden).
- 166 producten, 14 bestelbaar. 18 categorieën, waarvan 2 nieuw sinds 21-12: Platte netwerkkabels (44 producten) en DisplayPort naar HDMI (17 producten).
- Eigen tekst (ronde 2, live sinds 22-12): de 14 bestelbare productpagina's hebben een eigen specificatietabel, "Geschikt voor" en 4 vragen (`src/lib/content/product-texts.ts`, sleutel = handle); de homepage heeft een korte intro met links naar Netwerkkabels, Audio & Video en 7 subcategorieën (`home.ts`); alle 9 categorieën met bestelbare producten hebben tekst en FAQ (#167). De 152 andere productpagina's zijn ongewijzigd.
- Kennisbank: 16 koopgidsen, **alle 16 gepubliceerd** (gids 13 t/m 16 sinds 25-12, #167; gids 11 en 12 sinds 24-12, #159; gids 7 sinds 24-12, #138; de rest sinds 22-12: indexeerbaar, canonical, in de sitemap voor NL en BE, gelinkt in het blok "Koopgidsen" op 8 categoriepagina's; `guidesForCategory` in `src/lib/content/guides.ts`). Gids 7 (`laptop-aansluiten-op-tv-of-monitor`) is op 24-12 herschreven (#127) en gaat alleen over DisplayPort en Mini DisplayPort. De sitemap heeft nu 96 adressen. Paden: `docs/seo/zichtbaarheid-plan.md`, sectie 5. Publiceren of terugzetten: `concept` in `guides.ts` (gids 1 t/m 3) of `guide-texts.ts` (gids 4 t/m 12).
- Merge op 22-12: #109 (ronde 2: productteksten, homepage-intro, koopgids 4 t/m 10 als concept, CAT6-nuance). Controle na de deploy op 22-12:
  - smoke NL en BE groen (6 betaalmethodes), feed-check NL en BE groen (14 per land), redirect-check 34 van 34;
  - live nagelopen voor NL en BE: 28 productpagina's (blok aanwezig, 4 vragen, 1 `FAQPage`, 1 H1), 20 gidspagina's (noindex, CONCEPT-label), homepage (9 links), CAT6 en Netwerkkabels (nuance staat erin, tabel houdt 1000 Mbps); sitemap 64 URL's, geen gids erin;
  - Rich Results Test: productpagina (CAT8 plat 2 m) 3 geldige items (Productfragmenten met alleen de 2 optionele meldingen over reviews, Verkopersvermeldingen, Broodkruimels); homepage 2 geldige items (Organisatie, Retourbeleid); conceptgids: "URL is niet beschikbaar voor Google", met als reden "noindex gedetecteerd" (crawl toegestaan, pagina ophalen geslaagd). Dat is de bedoeling zolang een gids concept is. De `FAQPage` van de productpagina toont de test niet als uitgebreid resultaat (zie het plan, sectie 3);
  - Lighthouse 12 mobiel, productpagina DisplayPort naar VGA, één meting: prestaties 100, toegankelijkheid 100, best practices 100, SEO 100, LCP 1,4 s (21-12: 100 en 1,3 s).
- CAT6 en 10 Gbps: de gids "CAT6, CAT7 of CAT8" en de categorieën CAT6 en Netwerkkabels noemen dat de CAT6-standaard op korte afstand (tot ongeveer 55 meter) tot 10 Gbps aankan, met erachter "Onze CAT6-kabels zijn opgegeven tot 1000 Mbps". Die laatste zin is op 22-12 getoetst aan Medusa: alle 22 CAT6-producten hebben "tot 1000Mbps" in de titel en "snelheden tot 1000 Mbps" in de omschrijving. Verandert de productdata, dan ook deze zin (`CAT6_10G_ONZE_KABELS` in `category-texts.ts`).
- Leesronde en consoles, nacht van 22-12 (alleen gelezen, niets gewijzigd buiten de code):
  - Koopgidsen: alle 10 getoetst aan de titels en omschrijvingen van de 166 producten. Cijfers klopten; te sterke en onduidelijke zinnen aangepast in #111 (gemerged 22-12). Gids 7 dekt alleen DisplayPort en Mini DisplayPort; zie de kanttekening in het plan, sectie 5.
  - Search Console: sitemap Succesvol, laatst gelezen 21-12, 60 pagina's (live staan er 64). Indexering (rapport van 18-12): 30 geïndexeerd, 33 niet. De 15 404's en de 5 "gecrawld, niet geïndexeerd" zijn oude Shopify-URL's; ze geven nu allemaal een 301 naar een pagina met 200. Geen nieuwe 404's. De 2 "dubbel" zijn `/be` en `/be/content/algemene-voorwaarden`; canonical en hreflang staan goed. Prestaties: 7 vertoningen, 0 klikken, dezelfde 3 zoekopdrachten (data t/m 19-12). Geen handmatige acties, geen beveiligingsproblemen. Search Console is niet gekoppeld aan Merchant Center.
  - Merchant Center: 28 producten goedgekeurd (14 per land), 0 beperkt, 0 afgekeurd; gratis vermeldingen Aan; 1 klik in 28 dagen. Verzendbeleid NL en BE "Afgerond", retourbeleid "Geverifieerd". Winkelkwaliteit: nog geen score. Vierkant logo: wordt beoordeeld. **Rechthoekig logo: niet goedgekeurd** ("tekst moet op kleinere schermen leesbaar zijn"). Melding: klantenservicekanalen valideren.
  - Bing Webmaster Tools: sitemap Geslaagd (60 URL's, 21-12). Nog geen geïndexeerde pagina's en geen zoekdata; `site:rcchoice.nl` geeft op Bing nog niets. IndexNow stond toen nog niet aan (sinds de avond van 22-12 wel, #113).
  - Lighthouse 12 mobiel, één meting: homepage 97 (LCP 2,5 s), Netwerkkabels 98 (LCP 2,4 s); toegankelijkheid, best practices en SEO 100.
- Avondronde 22-12 (akkoord R per punt):
  - Merges: #111 (gidsen nagelezen, `db711ee`), #112 (9 gidsen gepubliceerd en blok "Koopgidsen" op de categorie, `db226ef`), #113 (IndexNow, `701dffe`). Na elke deploy smoke NL en BE groen.
  - Gidsen live gecontroleerd voor NL en BE: 18 gidspagina's met 200, geen noindex, canonical op het eigen adres, in de sitemap, geen CONCEPT-label, 8 links onder "Meer uit de kennisbank"; gids 7 met noindex, CONCEPT-label en niet in de sitemap; 8 categorieën tonen het juiste aantal gidsen (Netwerkkabels 5, CAT8 3, DisplayPort 3, CAT6 2, Platte netwerkkabels 2, DisplayPort naar HDMI 2, RJ45-koppelstukken 1, Mini DisplayPort 1). Sitemap 82 adressen.
  - IndexNow: sleutelbestand op de site geeft 200 als platte tekst; een melding met de hand (`node scripts/indexnow.mjs`) gaf status 202 voor 82 adressen (ontvangen, sleutel wordt gecontroleerd). De automatische melding na de deploy is niet gelezen (dat staat in de Coolify-log, regel `[indexnow]`). De pagina IndexNow in Bing Webmaster Tools toonde op 22-12 nog alleen de uitleg, geen meldingen.
  - Search Console: sitemap opnieuw ingediend, status Succesvol, 82 pagina's ontdekt. Koppeling met Merchant Center bevestigd ("Merchant Center-account gekoppeld"); vooraf gecontroleerd dat alleen `account@renardcommerce.com` toegang heeft tot de property. Weghalen kan via Instellingen > Koppelingen. De 5 berichten gelezen (koppeling 22-12; validatie van de 15 404's loopt, 21-12; nieuwe redenen voor niet-indexeren, 21-12: 404, omleiding, dubbel, alternatieve pagina; vertoningen sinds 18-12, 20-12; welkomstbericht 17-12). Geen bericht vraagt om actie.
  - Bing Webmaster Tools: sitemap opnieuw ingediend ("ingediend voor verwerking"); het overzicht toonde daarna nog 60 URL's van 21-12, status "Verwerken".
  - Rechthoekig logo: nieuw bestand `C:\TECH\rc-webshop\merk\rc-choice-logo-2x1-horizontaal.png` (2000×1000, PNG, 49 kB), gemaakt van het bestaande horizontale logo (`_logo/rc-choice-logo-horizontal.svg`): beeldmerk links, "RC Choice" rechts, tekst ongeveer 1,6 keer zo groot als in het afgekeurde bestand. **Niet geüpload**; wacht op "ja" van R.
  - Klantenservicekanalen (Merchant Center, alleen bekeken): de melding opent het formulier "Contactgegevens van de klantenservice opgeven" (`/mc/merchantprofile/customerservicecontact/edit`). Website-URL (`/nl/content/contact`), e-mail en telefoonnummer staan er al in; "Voorkeursmethode voor contact" is leeg; live chat en chatbot staan uit. Onderaan staat "Doorgaan"; wat daarna komt is niet bekeken (niet geklikt). De hulppagina van Google (answer/13661344) beschrijft alleen invullen, voorkeursmethode kiezen en opslaan; over een code staat er niets.
  - Een niet-bestaand adres in de root met een punt erin gaf 200 in plaats van 404. Opgelost op 24-12 (#115).
- Controle van 24-12 (akkoord R per punt):
  - Search Console, Indexering > Pagina's: 56 geïndexeerd (was 30), 82 niet. Per reden bekeken:
    - "Pagina met omleiding" (17). Verwacht, 11: 7 adressen op `shop.rcchoice.nl`, `http://www.rcchoice.nl/`, `http://rcchoice.nl/`, `https://rcchoice.nl/` (307 naar `/nl`) en `/content/algemene-voorwaarden` (307 naar `/nl`). Verwacht, 2: BE-productpagina's (DP naar HDMI 4K 60Hz compact, DP naar HDMI 4K 30Hz 3 m) die gewoon 200 geven; de URL-inspectie van de eerste toont "Pagina ophalen: Geslaagd" en als canonical van Google de NL-pagina. **Fout, 4:** `/products/<handle>` van producten die nu bestaan ging naar de categorie in plaats van naar het product; opgelost in #115.
    - "Google heeft een andere canonieke pagina gekozen" (11): allemaal `/be`-pagina's (home, store, categorieën Audio & Video en DisplayPort naar HDMI, 3 gidsen, 4 servicepagina's) waarvoor Google de NL-versie kiest. Verwacht: NL en BE hebben dezelfde tekst. Canonical en hreflang zijn goed. Verdwijnt alleen met eigen tekst voor België.
    - "Dubbele pagina zonder canonieke versie" (1): `https://cdn.rcchoice.nl/`, de standaardpagina van nginx op de fotoserver ("Welcome to nginx!"). Niet in deze code; zie open punten.
    - "Alternatieve pagina" (1) en minstens 2 van de 13 "gecrawld" (10 bekeken): oude Shopify-URL's uit 2023, geven nu een 301.
  - Alle 82 sitemap-adressen gecontroleerd, voor en na de deploy: direct 200, canonical op zichzelf, geen noindex, hreflang NL, BE en x-default gelijk aan de sitemap. Geen omleidende adressen in de sitemap.
  - #115 gemerged (`1b50569`): (1) alleen `nl` en `be` zijn geldige landen (`src/app/[countryCode]/layout.tsx`), de rest is 404; robots, sitemap, IndexNow-sleutel, feeds en favicon blijven 200. (2) `/products/<handle>` zonder landcode: de middleware vraagt Medusa of het product bestaat (1 uur cache, max. 3 s) en stuurt dan met 301 naar `/nl/products/<handle>`; anders naar de categorie, zoals eerst. Google haalt die paden zonder landcode uit de paginadata; de zichtbare links hebben altijd `/nl` of `/be`. Smoke NL en BE groen (met twee nieuwe stappen), 97 van 97 oude Shopify-paden goed.
  - Sitemap opnieuw ingediend in Search Console: Succesvol, 82 pagina's, gelezen op 24-12. "Oplossing valideren" niet aangeklikt: de vier adressen blijven een omleiding (nu naar het product), dus Google zou de validatie afkeuren. De validatie van de 15 404's loopt nog (sinds 21-12).
  - Bing: `site:rcchoice.nl` geeft op 24-12 nog geen resultaten. Webmaster Tools niet gelezen (Bing vroeg om opnieuw in te loggen), dus of de 82 adressen verwerkt zijn is niet bekend.
- Tweede ronde 24-12:
  - Thema: licht is sinds #117 (`f173309`, akkoord R) de standaard voor iedereen die nog niets gekozen heeft; eerst volgde de shop het apparaat. De knop in de header bewaart de keuze in localStorage (`rc-theme`, geen cookie, geen tracking). Smoke NL en BE groen; op live gecontroleerd op 375 px in licht en donker (homepage, productpagina, categorie Netwerkkabels) en de winkelwagen in donker: geen horizontaal scrollen, keuze blijft na herladen.
  - Winkelnaam en logo (alleen gelezen): Merchant Center 767180961 heeft als bedrijfsnaam **Renard Commerce**. Dat is ook de winkelnaam die klanten zien bij gratis vermeldingen en advertenties; de site, het logo en de sitenaam heten RC Choice. Google: de bedrijfsnaam mag de bedrijfsnaam of de websitenaam zijn (answer/12159159); een logo wordt afgekeurd als het bij een ander bedrijf hoort of niet bij de huidige merkuitstraling past (answer/15098801).
  - **Besluit R 24-12: de naam in Merchant Center blijft "Renard Commerce" (KvK-naam)**; niet wijzigen. Daar hoort dan het Renard Commerce-logo bij. In deze projectmap stond het niet; het origineel komt van renardcommerce.com. De eerste versies in `C:\TECH\rc-webshop\merk` (`renard-commerce-logo-vierkant-512.png`, het donkere app-icoon, en `renard-commerce-logo-2x1.png`, transparant) zijn door R afgekeurd: niet gebruiken. **Geüpload** zijn de versies op wit, zie de derde ronde. Kanttekening: de site rcchoice.nl toont het RC Choice-logo; Google kan een logo afkeuren dat niet bij de huidige merkuitstraling past. Het Organization-schema blijft: `name` RC Choice, `legalName` Renard Commerce.
  - Logostatus in Merchant Center op 24-12, vóór de upload (`/mc/branding`): vierkant (RC Choice) "wordt beoordeeld", rechthoekig (RC Choice) "niet goedgekeurd" (tekst te klein).
- Derde ronde 24-12 (akkoord R):
  - Renard Commerce-logo's **geüpload** in Merchant Center 767180961, in plaats van de twee RC Choice-logo's: `renard-commerce-logo-vierkant-512-wit.png` (512×512, de volledige vos gecentreerd op wit) en `renard-commerce-logo-2x1-wit.png` (1000×500, het hele logo op wit). Beide gemaakt uit het origineel van renardcommerce.com (`renard-commerce-logo-licht.png`, 717×348), zonder transparantie. Na herladen: allebei "Wordt beoordeeld"; Google noemt 5 tot 7 werkdagen.
  - Vertalingen: onderzocht en door R geparkeerd. De shop is alleen Nederlands. Voorstel voor later: eerst Frans voor België.
  - Toegang tot de repo's op GitHub: onderzocht, niets gewijzigd. Bevindingen en plan staan in het rapport aan R van 24-12, bewust niet hier.
  - Controle na de upload: beide logo's staan in Merchant Center op "Wordt beoordeeld"; het afgekeurde RC Choice-logo staat er niet meer.
  - Productfeed: `g:brand` is "RC Choice" bij alle producten (14 van 14 in NL, 14 van 14 in BE); vaste waarde `FEED_BRAND` in `src/lib/seo/google-feed.ts`.
  - Coolify: bron van rc-storefront en rc-medusa van de openbare URL naar de GitHub App `renard-commerce` (akkoord R 24-12, één voor één). Terugzetten naar "Public GitHub" kan niet via het scherm. Instellingen vlak vóór de omzetting (v4.7.13, zonder env-waarden):

    | Instelling | rc-storefront | rc-medusa |
    |---|---|---|
    | Repo | `renardcommerce/rc-storefront` | `renardcommerce/rc-medusa` |
    | Bron | Public GitHub | Public GitHub |
    | Branch / commit | `main` / HEAD | `master` / HEAD |
    | Buildpack | Dockerfile (`/Dockerfile`), sinds 25-12-2026; daarvoor Nixpacks (Dynamic) | Dockerfile (`/Dockerfile`) |
    | Base directory | `/` (publish `/`) | `/` |
    | Install / build / start | uit de Dockerfile | uit de Dockerfile |
    | Poort | 8000 | 9000 |
    | Domein | `https://rcchoice.nl` | `https://api.rcchoice.nl` |
    | Auto deploy | Deploy on push | Deploy on push |
    | Webhook op de GitHub-repo | ja (`push`, handmatige Coolify-webhook) | geen, dus redeploy met de hand |
    | Healthcheck | GET `/api/health`, 200, start 60 s | GET `/health`, 200, "OK", start 180 s |
    | Healthcheck-ritme | 10 s, timeout 5 s, 6 pogingen | 10 s, timeout 5 s, 6 pogingen |
    | Container | rolling updates, netwerk `coolify` | rolling updates, netwerk `coolify`, geen opslag |
    | Git | submodules en LFS aan, shallow clone | submodules en LFS aan, shallow clone |

  - **Uitkomst: beide apps staan sinds 24-12 op de GitHub App**, geen onderbreking gemeten:
    - rc-storefront: één redeploy geslaagd, smoke NL en BE groen. Auto-deploy getest met de merge van #121: de App startte precies één deploy; de oude webhook op de repo antwoordde "skipped, already queued". Die webhook staat er nog en doet geen kwaad.
    - rc-medusa: één redeploy geslaagd (`c48f43e`). Live stond `84773f2`, dus #27 (terugvaladressen naar rcchoice.nl, geen databasewijziging) ging mee. Health en admin 200, smoke NL en BE tot en met de betaalstap groen, feed-check en redirect-check groen.
    - **rc-medusa deployt alleen handmatig, na het "ja" van R.** Auto deploy staat sinds 24-12 op "Manual deployments only" (gecontroleerd na herladen). Een merge naar `master` zet dus niets live.
  - **502 bij het wisselen (rc-storefront, 24-12, nog niets gewijzigd):** bij de deploy van #122 gaf één verzoek op `/nl` een 502, in dezelfde seconde waarin de oude container stopte (09:24:49 UTC). De healthcheck en rolling update werken al goed: de oude container blijft tot de nieuwe gezond is, plus 5 s. In die 5 s verdeelt Traefik (v3.6.14) het verkeer nog over beide containers; stopt de oude, dan kan een verzoek daar nog op uitkomen. Er is geen retry ingesteld. Voorstel: Traefik-retry via de labels van de app.

- Vierde ronde 24-12 (blokken A t/m G, opdracht R):
  - **A, 502 bij een deploy:** oorzaak en stappen staan in `docs/deploy/zero-downtime.md` (#124); meten kan met `node scripts/deploy-watch.mjs --sec 420 --wissel`. De code voor een nette stop zit in **#126 (open, wacht op R)** en doet niets zolang `NEXT_MANUAL_SIG_HANDLE` niet op `true` staat. Gemeten: #124 en #127 elk 0 × 502 en 1 verzoek zonder antwoord binnen 15 s; #125 1 × 502. In Coolify is niets gewijzigd.
  - **B, Search Console:** 6 groepen productpagina's hadden dezelfde meta description; elk van de 14 bestelbare producten heeft nu een eigen tekst (veld `meta` in `product-texts.ts`). `/collections/alle-producten` heeft `/store` als canonical (#125). Nieuwe controle: `node scripts/seo-check.mjs` (sitemap, canonicals, hreflang, dubbele titels en omschrijvingen, interne links): 82 sitemap-adressen en 256 interne adressen, 0 fout. In de sitemap staan geen omleidende adressen. Over: `cdn.rcchoice.nl/` (server) en `/be`-pagina's waarvoor Google de NL-versie kiest (verwacht).
  - **C en D, repo's en beveiliging:** onderzocht. Bevindingen staan bewust niet hier maar in het rapport aan R. **#128 (Next.js 15.5.31 en sharp 0.35.6) is gemerged na "ja" van R (`af5c6c3`)**; de beeldverwerking accepteert alleen nog `cdn.rcchoice.nl`. Klaargezet: rc-medusa #28 (oude sjabloon-workflows weg, open, wacht op R).
  - **E, SEO-rest:** gids 7 herschreven (#127, blijft concept). De 28 productpagina's (14 producten, NL en BE) hebben geldige structured data, "Geschikt voor" en zichtbare vragen. Rich Results Test op live (DisplayPort naar HDMI 4K 60Hz 3 m): 3 geldige items, alleen niet-kritieke meldingen.
  - **F, talen:** neutrale basis in **#129 (open, niet mergen zonder "ja")**: `/fr` en `/en` als concept, taalschakelaar naast licht/donker. Zonder `NEXT_PUBLIC_LANG_PREVIEW` verandert er niets. Wat nog nodig is voor een taal live kan: `docs/i18n.md` in die PR.
  - **G, status:** staffelkorting live nagemeten met een testmandje: 2, 4 en 8 stuks geven 4, 8 en 12%. Alle 166 producten hebben foto's (minstens 4). Geen Engelse zinnen gevonden in de shop of in de producten; wel vaktermen in de productdata: "Male"/"Female" en 120 keer "Plug & Play".
  - Controle na #128: smoke NL en BE groen (6 betaalmethodes), feed-, redirect- en SEO-controle groen; in het browserpaneel met testgegevens tot en met de betaalstap (geen betaling), geen consolefouten; Lighthouse mobiel op de productpagina DisplayPort naar HDMI 4K 60Hz 3 m, één meting: 99/100/100/100, LCP 1,3 s (vóór de merge 100, 1,5 s). Deploy gemeten: 550 verzoeken, 0 × 502, 1 verzoek zonder antwoord. Direct na een deploy laden foto's eenmalig iets later (lege fotocache).
  - Na elke merge smoke NL en BE groen (6 betaalmethodes).

- Vijfde ronde 24-12 (akkoord R per nummer):
  - **Gemerged en live gecontroleerd:** #131, #126 (nette stop bij een deploy, uit tot de env-variabele aan staat), #129 (talen), #138 (gids 7), #139 (menu vraagt categorieën op zoals nieuwe Medusa-versies het toestaan), #141 (Frans: winkel, 14 producten, categorieën, gidsen) en rc-medusa #28. Na #141: smoke NL en BE groen (6 betaalmethodes), redirects 34 van 34, SEO-controle 84 en 258 adressen zonder fout, feeds goed, canonical en hreflang van 84 adressen gelijk, zichtbare tekst van 91 pagina's gelijk. Checkout tot en met de betaalstap op live gecontroleerd na #129 (niets betaald).
  - **Frans (België) is een concept:** `/fr` bestaat alleen met `NEXT_PUBLIC_LANG_PREVIEW`; op live niet bereikbaar, niet in de sitemap en niet in hreflang. Werking en wat nog nodig is: `docs/i18n.md`. Open: #142 (winkelwagen, afrekenen, account) en #143 (klantenservice en juridisch, met CONCEPT-label).
  - **Klaar om te mergen na "ja":** #140 (kleine beveiligingsfixes), #144 (pakketten bijwerken, vervangt Dependabot #132 t/m #137), rc-medusa #36 (Medusa 2.25.4 en Node 22; volgorde en terugdraaien in `docs/MEDUSA-UPDATE.md` van die PR; eerst een back-up).
  - GitHub: Dependabot-beveiligingsupdates staan aan voor rc-storefront en rc-medusa; rc-coming-soon is privé.
  - Deploys: bij de gemeten wissels ging steeds 1 verzoek mis (502 of geen antwoord). Dat blijft tot de stappen in Coolify gedaan zijn.

- Zesde ronde 24-12 (akkoord R per nummer):
  - **Gemerged, één voor één, elk live gecontroleerd:** #140 (kleine beveiligingsfixes, `cf2ec61`), #144 (pakketten, `04b3de9`; Dependabot #132 t/m #137 zijn daarna gesloten), #142 (Frans: winkelwagen, afrekenen, account, `5bbf68d`) en #143 (Frans: juridisch, concept, `9faad1d`). Na elke merge: smoke NL en BE groen (6 betaalmethodes), redirects 34 van 34, SEO- en feedcontrole goed, checkout met testgegevens tot en met de betaalstap. Na #142 en #143: tekst van 91 pagina's en canonical/hreflang van 84 adressen gelijk aan ervoor.
  - **Extra bij #140:** cookiebanner werkt, zonder toestemming laadt er niets van Google, na akkoord stuurt GA4 `G-NVK7MCYD1W` een `page_view`; doorsturen naar `pay.ideal.nl` werkt (niet betaald, de open betaling verloopt vanzelf). Eén CSP-melding in de console: een meetpixel van Google op het landdomein van de bezoeker (`www.google.la` bij de test). Alleen `.com`, `.nl` en `.be` zijn toegestaan; dat was vóór #140 al zo. Bezoekers uit NL en BE raakt het niet.
  - **Engels (concept, achter dezelfde flag):** #146 gemerged (winkel, 14 producten, categorieën, 10 gidsen, `d418ee9`) en #148 (juridisch als concept, plus de Franse klantenservice en betaalmethodes, `b46ae69`). Na beide: dezelfde controles groen, 91 pagina's gelijk, `/fr` en `/en` niet bereikbaar op live en niet in de sitemap. Open: #149 (winkelwagen, afrekenen, account). Nalezen: `engels-nalezen.html` en `frans-nalezen-juridisch.html` in de projectmap van R. Duits wordt niet gebouwd (R 24-12).
  - **Niet gemerged:** R gaf op 24-12 "ja" op #147 en #149, alleen als ze volledig achter de taal-flag zitten en NL/BE ongewijzigd laten. Geen van beide voldoet, dus ze staan nog open. #147 wijzigt de FAQ en artikel 6 van de voorwaarden in het Nederlands en heeft geen flag. #149 is Engels achter de flag, maar wijzigt ook één Nederlandse zin in het account (`account.linkMailed` in `messages/nl.ts`: "Transfer request email sent to" wordt "E-mail met koppelverzoek verstuurd naar").
  - rc-medusa #36 wacht op stap C van het draaiboek.
  - Deploys: bij elke wissel gingen 1 of 2 verzoeken mis, tot de stappen in Coolify gedaan zijn. Bij #150 waren het er 9: 8 kregen geen antwoord in een venster van 5 seconden, ruim vóór de wissel. Oorzaak onbekend; daarna 40 van 40 verzoeken goed.
  - **Search Console, alleen gelezen op 24-12 (rapport van Google nog van 21-12):** 56 geïndexeerd, 82 niet; niets veranderd sinds vanochtend. De drie redenen: "Pagina met omleiding" 17, "Google heeft een andere canonieke pagina gekozen" 11, "Dubbele pagina zonder canonieke versie" 1. De eerste is in de code opgelost (#115; voorbeeld live nagelopen: 301 naar het product), de tweede is verwacht (`/be` lijkt op `/nl`), de derde is `cdn.rcchoice.nl/` (later). Verder: gevonden maar nog niet gelezen 24, gecrawld 13, 404 15 (validatie loopt), alternatief 1. Sitemap gelezen op 24-12: Succesvol, 82 pagina's; de 2 adressen van gids 7 kwamen er daarna bij.
  - **Gids 7 live gecontroleerd (NL en BE):** 200, geen noindex, geen conceptlabel, canonical op zichzelf, hreflang NL, BE en x-default, in de sitemap, gelinkt vanaf DisplayPort en Mini DisplayPort. Google kent het adres nog niet ("URL is onbekend bij Google"); normaal op de dag van publicatie. Indexering is niet aangevraagd.

- Zevende ronde 24-12 (draaiboek, vooraf goedgekeurd door R):
  - **Gemerged:** #147 (betaalmethodes, `1de3f09`), #149 (Engels, achter de flag, `44c7414`), #153 (labels in docs, `ca1a78f`), #154 (koopgidsen op de 14 productpagina's, `5a6b498`), #155 (producten onder de 10 koopgidsen, `4b6193b`), #156 (toegankelijkheid, `a77a28b`), #158 (gewone melding bij een adresfout). Na elke merge smoke NL en BE, redirects, SEO, feed en tekstvergelijking van 90 pagina's. Na #155 gaf zoeken in de smoke één keer een time-out tijdens het meten; daarna drie keer groen.
  - **Checkout in een echte browser (live):** NL op 375 px en BE op 1280 px tot en met de betaalkeuze, zonder fouten. Niet betaald, geen bestelling. In Medusa staat hierdoor een gastklant `checkout-test@example.invalid`.
  - **Staffelkorting 4, 8 en 12% bij 2, 4 en 8 stuks** bestond al en staat live sinds 7-12 (rc-medusa #8, storefront #62). Niets gebouwd of gewijzigd.
  - **Inlog- en resetlimieten:** reset op live aangetoond (4e poging geeft 429). Inloggen (429 vanaf poging 11) is lokaal aangetoond met dezelfde code; op live kan dat niet binnen de afgesproken 10 pogingen.
  - **Lighthouse 12 mobiel, één meting:** home 96, categorie 99, product 98, winkelwagen 99, checkout 99. Toegankelijkheid 100, checkout 96 (contrast, opgelost in #156). Winkelwagen en checkout zijn bewust noindex.
  - **SEO:** `docs/seo/kansenlijst.md`. Search Console 16 t/m 22-12: 26 vertoningen, 1 klik.

- Achtste ronde 24-12 (avond, vraagblok 1 t/m 5 "ja" van R):
  - **Startcommando shop** gewijzigd in Coolify, met een redeploy zonder cache. Gemeten bij de wissel daarna: geen time-out.
  - **rc-medusa #36 live.** Gecontroleerd: `/health`, admin-loginpagina, winkel-API met 18 categorieën, de 14 bestelbare producten in NL en BE, smoke NL en BE, redirects, SEO, feed, tekstvergelijking van 90 pagina's (0 verschil), checkout in Chrome tot de betaalkeuze (NL 375 px, BE 1280 px). Log zonder fouten of waarschuwingen. ChannelDock: module geladen, webhook geeft 401 zonder handtekening. **Niet gezien:** een echte bestelling en de doorgifte daarvan naar ChannelDock op 2.25.
  - **Staffelkorting live nagerekend** in winkelwagen en checkout: 1 stuk 0%, 2 en 3 stuks 4%, 4 stuks 8%, 8 stuks 12% (NL en BE). Klopt op de cent.
  - **Koopgidsen 11 en 12** als concept in #159, **loginlimiet 5** als voorstel in rc-medusa #37.
  - **Lighthouse mobiel opnieuw, één meting:** home 93, categorie 100, product 100, winkelwagen 100, checkout 100. Toegankelijkheid overal 100 (checkout was 96).
  - **Testklant** `checkout-test@example.invalid` verwijderd (akkoord R; geen bestellingen). Weer 9 klanten. Ingelogd in de admin laden ook bestellingen (9), producten (166) en voorraad (166) op 2.25.
  - De back-up van 15:12 UTC is na de terugzettest van de pc verwijderd, net als de tijdelijke databases.

- Negende ronde 24-12 (avond, beveiliging en inlog, opdracht van R):
  - **Loginlimiet live (rc-medusa #37, `85d7a07`):** alleen mislukte logins tellen, 5 per e-mailadres per 15 minuten. Geldt voor klant en admin en voor elke schrijfwijze van het adres. Back-up vooraf: 17:15:57 UTC, 763 KB, ook op S3. Live getest met een verzonnen adres: 5 keer 401, daarna 429. Verder groen: `/health`, admin-loginpagina, smoke NL en BE, feed, redirects 34 van 34, checkout in de browser tot de betaalstap (NL). Geen mislukt verzoek gezien bij de wissel.
  - **Klantcookie (#161, `e58cb39`):** `_medusa_jwt` blijft 1 dag staan, net als de login zelf (was 7 dagen). Cookieoverzicht aangepast in NL, FR en EN.
  - **Koopgidsen 11 en 12 gepubliceerd (#159, `97b8833`):** eerst getoetst aan de 166 producten. Frans en Engels staan achter de vlag.
  - **Admin extra afschermen: rc-medusa #44 (open).** Keuze: de ingebouwde tweestapsverificatie van Medusa (gratis, app op de telefoon plus herstelcodes). Een tweede wachtwoord via Traefik basicAuth is plan B: niet uitgeprobeerd, en het kan botsen met het inloggen van de admin. De PR stopt een adminsessie ook altijd 10 uur na het inloggen en zet de admincookie op SameSite=Strict. R maakt de sleutel zelf; stappen in `docs/ADMIN-MFA.md` van rc-medusa. Getest in CI zonder Redis; met Redis (productie) nog niet.
  - **Cookies nagelopen:** de inlogcookies van admin en klant zijn HttpOnly en Secure; klant SameSite=Strict, admin Lax (wordt Strict met #44).
  - **2FA per dienst:** klikpaden in `docs/2fa-klikpaden.md`.

- Tiende ronde 25-12 (beveiliging admin, opdracht van R):
  - **Tweestapsverificatie admin live (rc-medusa #44, `affdbe3`).** Vooraf lokaal getest met Postgres 16 en Redis: koppelen, inloggen met code, herstelcode, sessie stopt na 10 uur. Zonder sleutel blijven shop, API en admin werken; alleen koppelen kan dan niet. Back-up vooraf: 25-12 11:20:22 UTC, 765 KB, ook op S3. Bij de wissel 471 verzoeken, 0 fouten. Daarna groen: health, admin-loginpagina, smoke NL en BE, feed, redirects, checkout in de browser tot de betaalstap.
  - R heeft zijn telefoon gekoppeld en getest: de admin vraagt om een code. `AUTH_MFA_ENCRYPTION_KEY` in Coolify nooit wijzigen of weghalen: dan werken app-codes niet meer, alleen nog herstelcodes. Nieuwe admingebruikers koppelen zelf hun telefoon (Settings > Profile).
  - **Bewaking:** `.github/workflows/bewaking.yml` draait elke 15 minuten de smoke voor NL en BE. Gaat het twee keer achter elkaar fout, dan opent GitHub een issue met label `bewaking` (R krijgt mail); is het weer goed, dan sluit het vanzelf. Eén winkelwagen per land per dag. Testen: Actions > Bewaking > Run workflow > Proefalarm. GitHub zet geplande taken uit na 60 dagen zonder activiteit in de repo. Winkelwagen en checkout worden pas bewaakt als het Actions-secret `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` bestaat (R zet dat).
  - Voor de bewaking zijn **Issues** aangezet op de repo (stonden uit).
- Elfde ronde 25-12 (zelfstandige ronde, blokken A t/m E):
  - **Strengere CSP (#165):** inline scripts werken alleen nog met een nonce per verzoek of een vaste hash. Live getest: 16 paginasoorten, cookiebanner, Google Analytics (paginaweergave verstuurd) en checkout tot de betaalstap. Uitzetten: `SECURITY_HEADERS=off` + Redeploy, of #165 terugdraaien. De advertentiepixel van Google mag alleen op google.com, .nl en .be; vanuit een ander land geeft dat een onschuldige melding in de browserconsole.
  - **Pakketten:** storefront bijgewerkt (#166). Voor rc-medusa staat **#45** klaar (alleen de lockfile, tests groen); die vervangt de losse Dependabot-PR's daar. Wacht op "ja" van R.
  - **SEO (#167):** koopgidsen 13 t/m 16 live, Audio & Video heeft tekst en vragen: alle 9 categorieën met bestelbare producten zijn nu klaar. "Meer uit de kennisbank" toont de 6 best passende gidsen. Sitemap: 96 adressen.
  - **Merchant Center:** het rechthoekige logo was afgekeurd omdat de tekst op kleine schermen niet leesbaar is. Vervangen door dezelfde vos zonder tekst (1000 × 500); staat op "Wordt beoordeeld", 5 tot 7 werkdagen. Het vierkante logo is goedgekeurd.
  - **Search Console:** sitemap opnieuw ingediend, indexering aangevraagd voor gids 13 t/m 16 (NL); gids 7, 11 en 12 staan al in Google. 56 pagina's geïndexeerd (21-12: 30). Google ziet `/be` als kopie van `/nl` en toont er één: dat hoort bij gelijke tekst, geen fout. Geen nieuwe validaties gestart: de 404's lopen al, de andere redenen zijn geen fouten van ons.
  - **Talen:** go-live-checklist per taal in `docs/i18n.md`; naleesbestanden via `scripts/nalezen.mjs`.
  - **Bouwen zonder Nixpacks:** onderzoek en plan in `docs/deploy/bouwen-zonder-nixpacks.md`. Advies: eigen Dockerfile, geen Railpack. Niets omgezet.
  - Bij de drie deploys van deze ronde 1.538 verzoeken, 0 fouten.

- Twaalfde ronde 25-12 (middag, antwoorden van R en koppeling met renardcommerce.com):
  - **rc-medusa #45 live (`66065a8`):** alleen onderliggende pakketten, Medusa blijft 2.25.4. Back-up vooraf: 25-12 13:21:51 UTC, 775 KB, ook op S3. Bij de wissel 868 verzoeken, 1 keer 502. Daarna: winkel-API gelijk (166 producten, 18 categorieën, prijzen en voorraad), alle vaste controles groen, checkout in de browser tot de betaalstap (NL, 375 px). Hierdoor staat de gastklant `checkout-test@example.invalid` weer in Medusa.
  - **Bewaking:** de sleutel werkt. Mandje, betaalstap en checkout worden getest voor NL en BE (run van 13:18 UTC). **Vanzelf gestart is hij op 25-12 om 13:50 UTC nog nooit**, alleen met de hand. De instellingen kloppen (taak actief, op `main`, Actions aan); de taak is uit en weer aan gezet zodat GitHub het schema opnieuw inleest. De repo is een fork; daar start GitHub geplande taken niet altijd. Nakijken: `gh run list --repo renardcommerce/rc-storefront --workflow bewaking.yml --event schedule`.
  - **Renard Commerce gekoppeld (#169):** het Organization-schema is nu het bedrijf (KvK, logo met de vos) met merk RC Choice, `url` en `sameAs` naar renardcommerce.com. De sitenaam in Google blijft RC Choice. Footer: "RC Choice is een merk van Renard Commerce" met link. Rich Results Test: Organisatie en Retourbeleid geldig. Dit vervangt het besluit van 24-12 over `name` in het schema.
  - **Bedrijfssite:** opdracht voor de chat RC WEB CODE staat in `docs/rc-web-handoff.md`. Gemeten op 25-12: renardcommerce.nl en beide www-adressen geven zelf de pagina in plaats van een 301.
  - **Search Console:** domeinproperty's voor renardcommerce.com en .nl aangemaakt, nog niet geverifieerd. R zet de TXT-records bij Namecheap.
  - **Engels (#171):** de Engelse conceptteksten beloven antwoord in het Engels per e-mail (akkoord R). `/en` blijft onzichtbaar.
  - **Dockerfile (#170):** Node 22.24 en geen root, staat in de repo met een eigen CI-test. Coolify bouwt nog met Nixpacks; omzetten vraagt een apart "ja".
  - Serverherstart: later (R).

- Dertiende ronde 25-12 (antwoorden van R op het vraagblok van de middag):
  - **Coolify bouwt rc-storefront nu met onze Dockerfile (akkoord R).** Omgezet om 14:24 UTC, zelfde commit `ba4a33b`, build 2 min 45. Labels, poort 8000 en variabelen zijn gelijk gebleven; `RESEND_API_KEY` staat alleen op Runtime. Meting: 674 verzoeken, 0 fouten. Daarna groen: smoke NL en BE, redirects, SEO, feed, de bewaking met mandje, betaalstap en checkout, en de checkout in de browser tot de betaalkeuze (NL, 375 px).
  - **Terug als het misgaat:** Coolify, rc-storefront, Rollback, image `064bf67` (de laatste met Nixpacks, zolang Coolify hem bewaart). Of Build strategy weer op Nixpacks en Redeploy; laat `NIXPACKS_NODE_VERSION` daarvoor nog staan.
  - **Search Console:** renardcommerce.com geverifieerd en `https://renardcommerce.com/sitemap.xml` ingediend. Voor renardcommerce.nl gaven de nameservers van Namecheap het TXT-record om 14:32 UTC nog niet.
  - **Bewaking:** nog steeds geen geplande run. R zegt ja tegen een andere klok (geplande taak in Coolify), maar alleen als hij op 26-12 nog niet vanzelf start. R maakt de GitHub-token dan zelf: fijnmazig, alleen `rc-storefront`, alleen Actions (lezen en schrijven).
  - **Gastklant `checkout-test@example.invalid` verwijderd** uit Medusa (akkoord R); had geen bestellingen. Elke volgende checkouttest in de browser maakt weer een gastklant aan.

- Veertiende ronde 25-12 (einde middag, akkoord R):
  - **Bing Webmaster Tools** (R ingelogd via Google, `account@renardcommerce.com`): `rcchoice.nl` stond er al; de sitemap was op 24-12 gelezen (Success, 82 adressen) en is opnieuw ingediend. `renardcommerce.com` geïmporteerd uit Search Console (alleen-lezen toegang) en de sitemap ingediend. Beide staan op "Processing". De pagina IndexNow toont de meldingen van de shop: het werkt.
  - **renardcommerce.nl:** niet geverifieerd en dus niet te importeren; het TXT-record staat niet in de DNS.
  - **Categorieën en collecties (#174):** verversen elke 5 minuten. In een lokale productiebuild met lege cache gecontroleerd; daarvoor bleven ze een jaar in de cache staan.

- Laatste merges op 21-12: #104 (proefpagina Netwerkkabels), #106 (categorieteksten ronde 2, kruimelpad drie niveaus, koopgids 1 t/m 3 als concept), #107 (structured data met verzending en retour, Organization, alt-teksten, feedkwaliteit). Controle na de deploy: smoke NL en BE groen (6 betaalmethodes), feed-check NL en BE groen, redirect-check 34 van 34, sitemap 64 URL's (9 categorieën per land), 7 categorieteksten live met FAQ en kruimelpad, de 3 conceptgidsen op noindex en niet in de sitemap. Rich Results Test op live: productpagina 3 geldige items en de verkopersvermelding zonder meldingen (was 2 optionele meldingen); homepage Organisatie en Retourbeleid geldig. Lighthouse mobiel vóór → na (prestaties, één meting per pagina): home 96 → 98, categorie 97 → 98, product 94 → 100 (LCP 2,7 s → 1,3 s); SEO, toegankelijkheid en best practices blijven 100.

### Open punten
| Punt | Wie | Wanneer |
|---|---|---|
| Franse en Engelse bestel- en verzendmail in een echte inbox bekijken (de wachtwoordmail is gedaan) | bij de eerste order in die taal | open |
| Eerste echte bestelling op Medusa 2.25 volgen: Mollie, bevestigingsmail, ChannelDock | C kijkt mee | bij de eerste order |
| 2FA nalopen bij alle diensten (`docs/2fa-klikpaden.md`) | R, met telefoon | open |
| ~~Bewaking start niet vanzelf~~ Opgelost 26-12, zie "Eindoverdracht". De token verloopt op 26-12-2027 | R | bij verlopen |
| `docs/rc-web-handoff.md` in de chat RC WEB CODE plakken; daarna de 301's, het schema en de sitemap van buitenaf controleren | R plakt, C controleert | open |
| Server herstarten (kernel); afstemmen met Codex | R | later |
| CAT8-kabels heten "UTP"; CAT8 hoort volgens de standaard afgeschermd te zijn. Niets wijzigen, geen contact met de leverancier | R controleert zelf | open |
| Franse en Engelse teksten laten nalezen door een moedertaalspreker, en de juridische pagina's door een jurist. Ze staan live; bij verschil geldt de Nederlandse tekst | R | open |
| Titels categoriepagina's naar "… kopen \| RC Choice"; eerst de zoekopdrachten van 21-12 t/m 18-01 uitlezen in Search Console | C, na "ja" van R | 18-01-2027 (zie N) |
| `https://shop.rcchoice.nl` uit `STORE_CORS` en `AUTH_CORS` van rc-medusa halen, daarna Redeploy | R (Coolify) | rond 01-01-2027 |
| Certificaten van de 8 redirect-hosts: vernieuwing controleren (nu geldig tot 29-01-2027) | C: `node scripts/redirect-check.mjs` | na 30-12-2026 |
| Merchant Center: status van het rechthoekige logo lezen (vos zonder tekst, geüpload 25-12) | C leest | vanaf 05-01-2027 |
| Toegang tot de repo's op GitHub: plan van 24-12 (rapport aan R) | R beslist | open |
| Klantenservicekanalen in Merchant Center: voorkeursmethode kiezen en op "Doorgaan" klikken (formulier is verder al ingevuld) | R zelf, of C na "ja" met de gekozen voorkeursmethode | open |
| Bing Webmaster Tools: lezen of de sitemaps van rcchoice.nl (96) en renardcommerce.com (1) verwerkt zijn en of er pagina's geïndexeerd zijn | C leest, R logt in | vanaf 28-12 |
| `cdn.rcchoice.nl/` toont de standaardpagina van nginx en Google heeft die gezien. Netter: de root een 404 laten geven. Onschuldig; de foto's werken gewoon | R (server), of C na "ja" | open, geen haast |
| Bedrijfsprofiel: servicegebied België stond 21-12 "in behandeling" | C leest de status | volgende sessie |
| Search Console: validatie van de 404's loopt sinds 21-12; nieuwe 404's toevoegen aan `docs/seo/shopify-oude-urls.txt`; ook kijken of de 4 adressen `/products/…` nu naar het product gaan | C | wekelijks kijken |
| Het `purchase`-event van de Google-tag is nooit in de browser getest (vraagt een echte bestelling) | R bestelt, C kijkt mee | bij de eerste echte order |
| Apple Pay is nooit getest (geen iPhone); eerste echte Apple Pay-betaling volgen | C | bij de eerste betaling |
| Cut-off van E-Freight navragen; daarna `src/lib/util/levering.ts` en "Order cutoff time" in Merchant Center | R vraagt, C past aan | open |
| Tekst voor categorieën die later voorraad krijgen, en een blok in `product-texts.ts` voor elk product dat later bestelbaar wordt (plan: `docs/seo/zichtbaarheid-plan.md`) | C, demo en "ja" per ronde | als er voorraad bij komt |
| Link op renardcommerce.com wijst nog naar `shop.rcchoice.nl` | chat RC WEB CODE | staat in `docs/rc-web-handoff.md` |
| Verwerkersovereenkomsten ChannelDock/E-Freight en Hetzner bevestigen | R | open |
| Healthcheck-screenshot Coolify (V3) | R | open |
| Overige tekstvoorstellen uit `docs/seo/kansenlijst.md` (5, 6, 7 en 9) | R kiest | open |
| Klein, niet gepland: postcodecontrole in de checkout; geen MPN in de feed (zit niet in de productdata); Tag Manager-container "Renard Commerce" nooit geopend | — | — |

### Akkoordlijst: stand per 24-12
| Punt | Besluit R | Stand |
|---|---|---|
| #106 mergen | ja | gemerged (`bcd13ef`) |
| #107 mergen | ja | gemerged (`f224786`) |
| Rechthoekig logo in Merchant Center (`rc-choice-logo-2x1.png`, 2000×1000) | ja | geüpload 21-12, wordt beoordeeld |
| Kleuren in Merchant Center: hoofdkleur `#FFFFFF`, accent `#111317` | ja | opgeslagen 21-12, na herladen gecontroleerd |
| Bedrijfsprofiel: adres verbergen, servicegebied NL en BE | ja | "Bedrijfsadres aan klanten tonen" stond al uit en Nederland stond er al; België toegevoegd 21-12 (in behandeling). De beheerdersweergave toont het adres nog; de openbare weergave is niet gecontroleerd |
| Bedrijfsprofiel: website blijft renardcommerce.com | laten staan | niets gedaan |
| Link op renardcommerce.com aanpassen | niet doen | ligt bij RC WEB |
| #109 mergen (ronde 2) | ja (22-12) | gemerged (`264da4f`), live gecontroleerd 22-12 |
| Zin "Onze CAT6-kabels zijn opgegeven tot 1000 Mbps" | blijft staan, mits gelijk aan de productdata | getoetst 22-12: 22 van 22 CAT6-producten; zin staat er |
| #111 mergen (gidsen nagelezen) | ja (22-12) | gemerged (`db711ee`), smoke NL en BE groen |
| Koopgidsen 1 t/m 6 en 8 t/m 10 publiceren; gids 7 blijft concept | ja (22-12) | gemerged (#112, `db226ef`), live gecontroleerd voor NL en BE |
| IndexNow-PR mergen | ja (22-12) | gemerged (#113, `701dffe`), sleutelbestand live, melding met de hand gaf 202 |
| Sitemap opnieuw indienen in Search Console en Bing | ja (22-12) | gedaan 22-12; Search Console toont 82 pagina's, Bing verwerkt nog |
| Search Console koppelen aan Merchant Center 767180961 | ja (22-12) | gekoppeld 22-12 |
| Rechthoekig RC Choice-logo (`rc-choice-logo-2x1-horizontaal.png`) uploaden | nog niet (22-12, 24-12) | vervallen zolang de naam Renard Commerce blijft |
| Licht als standaardthema (#117) | ja (24-12) | gemerged (`f173309`), smoke groen, 375 px gecontroleerd |
| Naam in Merchant Center wijzigen in "RC Choice" | nee (24-12) | blijft "Renard Commerce" |
| Renard Commerce-logo's uploaden (de versies op wit) | ja (24-12) | geüpload 24-12, beide "Wordt beoordeeld" |
| Klantenservicekanalen valideren | alleen uitzoeken | bekeken 22-12, niets ingevuld of verstuurd |
| Fouten uit Search Console en de 404 in de root oplossen en mergen | ja (24-12) | gemerged (#115, `1b50569`), smoke NL en BE groen |
| Sitemap opnieuw indienen in Search Console | ja (24-12) | gedaan 24-12, 82 pagina's |
| "Oplossing valideren" bij gefixte redenen | ja (24-12) | niet gedaan: geen reden waarbij het kan slagen (zie de controle van 24-12) |
| Google Ads-campagne (Shopping, € 5 per dag) | nee, eerst alles wat gratis kan | niet gestart |
| Interne modus / GA4-filter intern verkeer actief maken | nee | filter staat op "Testen" |

**Akkoorden van 25-12, late nacht (R):** talen live (#180, #181): gedaan. rc-medusa #49 en #50 met back-up en redeploy door C: gedaan. Franse wachtwoordmail naar R: gedaan. Bing-import: gedaan. CAT8 "UTP": niets wijzigen, R controleert zelf.

**Akkoorden van 25-12, nacht (R):** #178 mergen na een proefmail: gedaan. renardcommerce.nl verifiëren met sitemap: gedaan in Search Console, Bing half. Sentry: nee. Talen: klaarmaken, nog niet live.

**Akkoorden van 25-12 (R):** rc-medusa #45 live: gedaan. Coolify naar de Dockerfile: gedaan. Gastklant verwijderen: gedaan. Categorieën en collecties verversen: gedaan (#174). Bing-import en sitemaps: gedaan voor rcchoice.nl en renardcommerce.com. Andere klok voor de bewaking: ja, alleen als hij op 26-12 nog niet vanzelf start. Google Bedrijfsprofiel voor renardcommerce.com: niet aanmaken. Server herstarten: later.

Een akkoord geldt alleen voor dat punt. Nieuwe externe wijzigingen gaan opnieuw via een AKKOORDLIJST.

### Accounts en toegang
- Google (Search Console, Merchant Center 767180961, Ads 658-260-6395, Analytics, Tag Manager, Bedrijfsprofiel): alleen `account@renardcommerce.com`; rechtsboven controleren. Bing Webmaster Tools: inloggen via Google met hetzelfde account.
- Ads 658-260-6395 is het enige Ads-account dat aan Merchant Center gekoppeld blijft (het verzoek naar 803-991-5982 is ingetrokken).
- Coolify (`coolify.renardcommerce.nl`) en de Medusa-admin (`api.rcchoice.nl/app`): R logt zelf in in het browserpaneel na `LOG IN: <site>`. Nooit "Restart Proxy"; andere apps niet aanraken.
- GitHub: `gh --repo renardcommerce/rc-storefront` en `renardcommerce/rc-medusa`. Storefront `main` deployt automatisch; rc-medusa `master`: deployt alleen handmatig, na het "ja" van R.
- ChannelDock: alleen lezen. Mollie, Resend en DNS (Namecheap): niet aanraken zonder akkoord. Geen keys of wachtwoorden in chat, commits of PR's.

### Zo begin je een nieuwe sessie
1. Lees `CLAUDE.md` en dit blok, te beginnen bij "Eindoverdracht"; bekijk `git log --oneline -10` van beide repo's.
2. Nulmeting: `node scripts/smoke.mjs --index aan`, `node scripts/smoke.mjs --country be --index aan`, `node scripts/feed-check.mjs`, `node scripts/redirect-check.mjs`, `node scripts/seo-check.mjs`.
3. Tests lokaal op Windows: `shopt -s globstar && npx tsx --test src/lib/**/*.test.ts src/modules/**/*.test.ts` (het npm-script vindt daar geen tests) en `npx tsc --noEmit`.
4. Preview: `.claude/launch.json` in `C:\TECH\rc-webshop` heeft de configuratie `rc-storefront` (poort 8000). Lokaal staan SEO en indexering uit; voor een preview met JSON-LD, sitemap en feed tijdelijk `.env.development.local` met `NEXT_PUBLIC_SEO_ENABLED=true`, `NEXT_PUBLIC_SITE_INDEXABLE=true` en `NEXT_PUBLIC_BASE_URL=https://rcchoice.nl`, en dat bestand daarna weer verwijderen.
5. De categorielijst is op productie gecachet: een nieuwe categorie in Medusa verschijnt pas na een deploy van de storefront in menu en sitemap.

Stand: 24 december 2026: **shop live op `https://rcchoice.nl`**; de actuele stand, open punten en akkoorden staan in het blok OVERDRACHT hierboven. Stand op 17 december: **shop live op `https://rcchoice.nl`** (domeinverhuizing J klaar 17-12; shop.rcchoice.nl, www en de oude domeinen 301 met pad). Volgende fase: Google Merchant Center (K, feed in PR). Mollie live (H3–H5 ✅), redirect van 8 domeinen live (I1), indexering aan (stap 7), eindcheck I3 groen; open: Search Console (I2). Daarvoor 16 december: de livedag-voorbereiding (I: redirect, Search Console, eindcheck), één indexeringsvlag en sitemap (#96), iDEAL 2.0-fix (#95) en G8; daarvoor het testplan live-key (H); daarvoor #92 (CONCEPT-labels weg), V2 (DPA) en V4 (backup). Per punt: wie, wat, en hoe het terug kan.
**R** = Renard (handen, sleutels, akkoord). **C** = Claude (code, PR's, controle).
Een vinkje zetten we pas na een live-controle.

## Kort: wat staat nog open tot 100% live

| Punt | Wie | Status |
|---|---|---|
| ~~Bancontact~~ | | Aan sinds 15-12 (H1); testorder #8 groen (H2a) |
| ~~Mollie live-key~~ | | Live sinds 15-12; echte iDEAL-betaling #9 betaald, geannuleerd en terugbetaald (H3–H5, 16-12) |
| E-Freight / ChannelDock | — (G8 ✅ 12-12) | Staat AAN sinds 11-12 (voorraadsync UIT). Testorder #7: G0–G7 groen; bugs gevonden en opgelost (rc-medusa #25, #26) |
| ~~Voorraad 14 EAN's~~ | | Klaar 10-12 (zie A) |
| ~~Apple Pay testen~~ | | Overgeslagen 16-12 (geen iPhone, besluit R). Blijft aangeboden; eerste echte Apple Pay-betaling volgen (B13) |
| ~~Juridische check + CONCEPT-labels weg~~ | | Labels weg 14-12 op verzoek van R (#92). Open: R bevestigt verwerkersovereenkomsten (ChannelDock/E-Freight, Hetzner) |
| ~~Redirect `rcchoice.nl` → shop~~ | | Live 17-12: 8 domeinen, 16 varianten 301 naar de shop (I1) |
| ~~Indexering aan~~ | | Aan sinds 17-12 (stap 7). Open: Search Console (I2) |
| ~~Echte testorder via E-Freight~~ | | #7 bezorgd 12-12; G0–G8 groen |

## Checklist livegang (strak, in deze volgorde)

**Stand na rc-medusa #24** (✅ klaar · ⏳ open · ⛔ geblokkeerd). Stap 3 en 4 mogen vóór stap 1: de testorder loopt in Mollie-testmodus.

| # | Stand | Wie is aan zet |
|---|---|---|
| V0 Voorraad | ✅ 10-12; ochtendcheck 11-12 groen (14 juist, 152 op 0, menu alleen Audio & Video + Netwerkkabels) | — |
| V1 Juridisch akkoord | ✅ 14-12: CONCEPT-labels weg op verzoek van R (#92); privacybeleid noemt Hetzner Online GmbH (EU) en fulfilment door E-Freight via ChannelDock. Nog te bevestigen door R: verwerkersovereenkomsten met ChannelDock/E-Freight en Hetzner | R |
| V2 Resend-DPA | ✅ 14-12: PDF opgeslagen in de administratie (gemeld door R; door C niet gezien). De DPA noemt de SCC's (§6.2) en het EU-VS Data Privacy Framework (§11.1), zoals het privacybeleid | — |
| V3 Healthcheck storefront | ⏳ `/api/health` geeft 200; Coolify-screenshot nog niet ontvangen | R |
| V4 Databasebackup | ✅ 14-12 (gemeld door R): dagelijks schema 03:00 UTC op de Medusa-database, 14 runs, laatste 14-12 03:00 UTC *Success* (~630 KB), externe S3-opslag bij Hetzner. Terugzettest nog niet gedaan (zie D) | — |
| V5 Geheimen | ✅ 10-12; rc-medusa start niet meer zonder (rc-medusa #21, live na Redeploy 10-12) | — |
| V6 Mollie live-profiel | ✅ 14-12 (gemeld door R): iDEAL, kaarten, Apple Pay, Google Pay, PayPal en Bancontact actief in live | — |
| V7 Apple Pay testen | ⏭ overgeslagen 16-12 (geen iPhone, besluit R). Apple Pay blijft aan; de eerste echte Apple Pay-betaling volgen (betaald, mail, ChannelDock) | — |
| V8 Nulmeting | ✅ 11-12: smoke NL/BE groen; Lighthouse mobiel home 99/100/100, /store 96/100/100 (prestaties/toegankelijkheid/best practices). SEO 66 alleen door indexering UIT (klopt) | — |
| 1 Mollie live-key | ✅ 15/16-12: live-key in Production (Preview houdt de test-key); H3–H5 groen, zie H | — |
| 2 Bancontact | ✅ 15-12: aangevinkt (H1), testorder #8 groen (H2a) | — |
| 3 ChannelDock aan | ✅ 11-12: `CHANNELDOCK_ENABLED=true`, webhook WEBSHOP actief (alleen `shipment.created`), webhook geeft 401 zonder handtekening; voorraadsync en lage-voorraadmelding UIT | — |
| 4 Eerste echte order | ✅ testorder #7: G0–G8 ✅ (11–13 december; pakket 12-12 bezorgd). Zie "Uitkomst testorder #7" onder G | — |
| 5 CONCEPT-labels weg | ✅ 14-12 (#92, live gecontroleerd: 8 pagina's NL en BE zonder label, smoke groen) | — |
| 6 Redirect 8 domeinen | ✅ 17-12: rc-coming-soon gestopt, 16 varianten 301 naar `https://shop.rcchoice.nl/`, certificaten geldig (I1) | — |
| 7 Indexering aan | ✅ 17-12: vlag + Redeploy door R; smoke `--index aan` NL en BE groen; sitemap 60 URL's, alle 200 | — |
| 8 Search Console | ⏳ na 7 | R |

Eén stap tegelijk; pas door als "Klaar als" klopt. Details per stap: zie E. Na elke stap: `yarn smoke` (F).

| # | Stap | Wie | Klikroute / commando | Klaar als | Rollback |
|---|---|---|---|---|---|
| **Vooraf** | | | | | |
| V0 | ~~Voorraad apply (B18)~~ klaar 10-12 | R → C | Coolify → rc-medusa → Terminal: CSV opnieuw in `/tmp` (na elke herstart), dan `cd /app && npx medusa exec ./src/scripts/voorraad-efreight.ts csv=/tmp/voorraad.csv rest-op-nul apply` | C: `node scripts/voorraad-check.mjs --csv <pad>` groen (14 juist, rest 0, oververkoop geweigerd, bestelbaar eerst, smoke NL/BE) | Script opnieuw met de gewenste stand, of per variant "Manage inventory" uit in de admin |
| V1 | Juridisch akkoord AV + privacy (B9) | R (jurist) | n.v.t. | Akkoord op de teksten; C zet de PR "CONCEPT-labels weg" klaar met preview | n.v.t. |
| V2 | Resend-DPA (B7) | R | resend.com/legal/dpa → sectie 6 (SCC's) → getekende PDF bewaren | PDF bewaard; DPA noemt SCC's (zo niet: C past de privacytekst aan) | n.v.t. |
| V3 | Healthcheck storefront (B2) | R → C | Coolify → rc-storefront → Configuration → Healthcheck: aan, `/api/health`, poort 8000 | Screenshot met status *healthy* | Healthcheck uit + Redeploy |
| V4 | Databasebackup | R | Coolify → database van rc-medusa → Backups → schema aan + Backup now | Screenshot met geslaagde backup van vandaag | n.v.t. |
| V5 | ~~Geheimen rc-medusa~~ klaar 10-12 | R | Coolify → rc-medusa → Environment Variables: `JWT_SECRET` en `COOKIE_SECRET` bestaan (waarden niet delen) | R meldt "ja, gezet" | n.v.t. |
| V6 | Mollie live-profiel | R | Mollie → Instellingen → Websiteprofielen → shop → Betaalmethoden: iDEAL, Creditcard, PayPal, Apple Pay, Google Pay actief in **live** (Bancontact na goedkeuring) | Methodes op "Actief" | Methode uitzetten |
| V7 | Apple Pay testen (B13) | R | iPhone → Safari → shop → afrekenen → Apple Pay (testmodus) → daarna terugbetalen | Testbetaling betaald + terugbetaald | Provider uitvinken in Regions |
| V8 | Nulmeting | C | `yarn smoke`, `yarn smoke --country be`, Lighthouse mobiel | Alles groen, Lighthouse ≥ 90 | n.v.t. |
| **Livegang-dag** | | | | | |
| 1 | Mollie live-key | R → C | Coolify → rc-medusa → `MOLLIE_API_KEY=live_…` → Save → Redeploy | Geen fouten in de logs; smoke groen; betaalstap toont dezelfde methodes | Testkey terug + Redeploy; live-betalingen terugbetalen in Mollie |
| 2 | Bancontact | R → C | Admin → Settings → Regions → Netherlands → Edit → `pp_mollie_bancontact` → Save | `yarn smoke --country be` toont bancontact | Vinkje weg |
| 3 | ChannelDock aan, voorraadsync UIT | R → C | Testplan G0–G2: Coolify → rc-medusa → `CHANNELDOCK_WEBHOOK_SECRET` + `CHANNELDOCK_ENABLED=true` (`CHANNELDOCK_STOCK_SYNC` en `LOW_STOCK_ALERT` blijven uit) → Redeploy; daarna pas webhook WEBSHOP in ChannelDock | C: webhook geeft 401 zonder handtekening (was 404); geen `[channeldock]`-fouten in de logs | `CHANNELDOCK_ENABLED=false` + Redeploy; webhook op inactief |
| 4 | Eerste echte order | R (C kijkt mee) | Testplan G3–G8: testklant, 1 st van de 14, Mollie testmodus, eigen adres; R wijst toe aan E-Freight | Precies 1 order in ChannelDock, verzonden, track & trace in Medusa, verzendmail binnen | Per stap in G |
| 5 | CONCEPT-labels weg | R "ja" → C | C merget de PR van V1 | Servicepagina's live zonder CONCEPT; smoke groen | Revert-PR |
| 6 | Redirect 8 domeinen (rcchoice/rc-choice .nl/.com, met en zonder www) | R → C | Coolify → Servers → Proxy → Dynamic Configurations: [rcchoice-redirect.yaml](deploy/rcchoice-redirect.yaml); als laatste app rc-coming-soon Stop. Zie I1 | C: `node scripts/redirect-check.mjs`: 16 varianten 301 naar de shop | rc-coming-soon → **Deploy** in Coolify (niet Start) |
| 7 | Indexering aan (als laatste) | R → C | Coolify → rc-storefront → `NEXT_PUBLIC_SITE_INDEXABLE=true` (Build Variable) → Redeploy. Eén vlag sinds #96 | `yarn smoke --index aan` groen (NL en BE) | `false` + Redeploy |
| 8 | Search Console | R | Domeinproperty `rcchoice.nl` (DNS-TXT bij Namecheap) → Sitemaps → `https://shop.rcchoice.nl/sitemap.xml`. Zie I2 | Sitemap "Geslaagd" | Verwijderingen-tool |

Op de livegang-dag zelf: volg daarnaast **E. Draaiboek livegang-dag** hieronder. Vóór en na elke deploy: `yarn smoke` (zie F).

## A. Klaar (live gecontroleerd)

- [x] Ontbindingsknop, modelformulier, retour/herroeping, voorwaarden, privacy, bedrijfsgegevens (#53)
- [x] Mailen van ontbindingen via Resend; testmails `RC-ONT-TEST-0001` volgens Resend afgeleverd (5-12)
- [x] Btw zichtbaar in de winkelwagen (#56)
- [x] Categorieën licht opgehaald: 4,5 MB → 14 kB (#57)
- [x] Security-headers: CSP, HSTS, nosniff, frame/referrer/permissions (#58)
- [x] Kleinere JS-bundle (home 341 → 113 kB) en vlaggen zonder jsdelivr (#60)
- [x] Lighthouse mobiel live (6-12): home 100, categorie 99, product 98–99; a11y en best practices 100
- [x] `/api/health` voor de Coolify-healthcheck (#54)
- [x] Geen tracking-cookies, dus geen cookiebanner nodig
- [x] Staffelkorting 2/4/8 st = 4/8/12% (rc-medusa #8, storefront #62). Live getest 7-12: 2 st −€ 1,20, 4 st −€ 4,78, 8 st −€ 14,35
- [x] Rate-limit op inloggen/registreren/reset (rc-medusa #15), admin-login werkt
- [x] Mollie-bedragen bij annuleren/terugbetalen (rc-medusa #16), Google Pay met terugval op creditcard (rc-medusa #17)
- [x] Checkout: iDEAL, Bancontact, Creditcard, Apple Pay, Google Pay, PayPal met logo's; NL begint met iDEAL, BE met Bancontact (#63). Geen Klarna
- [x] Inloggen/registreren met gevulde of afgerekende winkelwagen (#65) + vaste integratietest (rc-medusa #18)
- [x] Orderbevestigingsmail met juiste regelbedragen, aantallen en btw (rc-medusa #19 + #20, getest met #6 op 8-12)
- [x] Annuleren + terugbetalen per methode: #3 Creditcard, #4 PayPal, #5 Google Pay, #6 iDEAL staan op Refunded (8-12)
- [x] Donkere modus, volgde standaard het apparaat (sinds 24-12 is licht de standaard, #117); knop in de header (#67, live 8-12)
- [x] Redis aan: `MEDUSA_REDIS_MODULES=true`; volgens R in de logs event-bus, cache, locking en workflow-engine verbonden (8-12)
- [x] Mijn account: geannuleerde orders tonen het echte totaal, statuskolom, datum in NL-tijd (#68, live 9-12)
- [x] Echte 404 (geen soft 404) voor onbekende producten/categorieën (#70, live 9-12)
- [x] Toegankelijkheid: checkoutvelden, landkeuze en "wachtwoord vergeten" met gekoppelde labels; h1 op checkout (#71, live 9-12)
- [x] Donkere modus ook op 404-pagina's (#72, #73, live 9-12)
- [x] Smoke-test `yarn smoke` (#74), live groen 9-12
- [x] QA-ronde 9-12: 19 pagina's × 375/1280 px × licht/donker (home, categorie, product, zoeken, winkelwagen, checkout tot verzendadres, account, alle servicepagina's, herroepen, 404). Geen horizontale scroll, geen kapotte afbeeldingen, geen console-fouten. Gevonden en opgelost: #70–#73
- [x] Lighthouse mobiel live (9-12): performance 97–100, toegankelijkheid 100, best practices 100 op home, categorie, product, winkelwagen, FAQ. SEO 66–69 komt alléén door `is-crawlable` (indexering staat bewust uit)
- [x] Logo zonder witte tegel; in donker het witte logo (zelfde vorm), zelfde maat in header/footer/checkout (#76, live 9-12); op retina-schermen sinds #77 ook zichtbaar
- [x] `/account` weer 200 (catch-all uit #76 gaf een 500); onbekende paden 404 mét header via de algemene 404; logo als vaste 3x-bestanden zonder image-optimizer (#77, live 9-12: account 200, logo OK op 2× en 3× in licht/donker, smoke NL/BE 18/18)
- [x] CORS: `STORE_CORS`, `ADMIN_CORS` en `AUTH_CORS` live zoals bedoeld; `/auth` alleen shop + api, vreemde domeinen en `localhost` geweigerd (B6, gemeten 9-12)
- [x] SEO-metadata klaar voor B11 (lokaal getest met `NEXT_PUBLIC_SEO_ENABLED=true`): canonical op home/categorie/product/servicepagina's, hreflang nl-NL/nl-BE/x-default, JSON-LD op productpagina's, zoekresultaten `noindex, follow`, titels met "| RC Choice"
- [x] Checkout met de testklant tot en met de betaalkeuze (9-12, niet betaald): opgeslagen adres, verzending € 6,95 onder € 20 en gratis vanaf € 20, betaalmethodes iDEAL, Creditcard, Google Pay, PayPal (Apple Pay alleen in Safari; Bancontact wacht op Mollie)
- [x] Keuzerondjes in de checkout: één rondje per optie, met naam voor schermlezers (#80, live 9-12)
- [x] Checkout-samenvatting: e-mailadres breekt na de @, verzendmethode op 375 px op één regel (#81, live 9-12)
- [x] Voorraadstap B18 uitgevoerd (10-12): 14 EAN's met 1 doos per artikel, overige 152 op 0, locatie "E-Freight". Live gecontroleerd met `scripts/voorraad-check.mjs`: aantallen exact, te veel bestellen geweigerd, bestelbaar eerst, smoke NL/BE groen
- [x] Menu, footer en home-tegels tonen alleen categorieën met minstens één bestelbaar product; komt vanzelf terug bij voorraad (#86)
- [x] Voorraad in de storefront: aantal begrensd op de vrije voorraad, regel "Er zijn er nog X op voorraad.", Nederlandse melding bij te weinig voorraad (#82, live 9-12). Werkt zodra producten voorraadbeheer hebben (B18)

### Testbetalingen (Mollie testmodus, read-only gecontroleerd in Medusa)

| Order | Methode | Bedrag | Btw | Korting | Verzending | Provider | Status |
|---|---|---|---|---|---|---|---|
| #1 (7-12) | iDEAL | € 25,90 | € 4,50 (NL21) | geen | € 6,95 | `pp_mollie_ideal` | betaald; geannuleerd, maar terugbetaling faalde (fix #16) |
| #3 (7-12) | Creditcard | € 36,38 | € 6,31 (NL21) | STAFFEL-2: −€ 1,52 (2 × € 18,95) | gratis | `pp_mollie_creditcard` | betaald + captured |
| #4 (7-12) | PayPal | € 25,90 | € 4,50 (NL21) | geen | € 6,95 | `pp_mollie_paypal` | betaald + captured |
| #5 (7-12) | Google Pay | € 25,90 | € 4,50 (NL21) | geen | € 6,95 | `pp_mollie_googlepay`, bij Mollie als `creditcard` (terugval werkt) | betaald; geannuleerd + terugbetaald (8-12) |
| #6 (8-12) | iDEAL | € 25,90 | € 4,50 (NL21) | geen | € 6,95 | `pp_mollie_ideal` | betaald; geannuleerd + terugbetaald (8-12) |

#3 en #4 zijn op 8-12 ook geannuleerd en terugbetaald. Medusa: `canceled` / `refunded` met een Mollie-refund-id per betaling (status bij aanmaken "pending"; Mollie-dashboard niet door C gezien). #1 blijft staan (van vóór fix #16).

Mail: #1–#5 toonden € 0,00 per regel; opgelost met rc-medusa #19 en #20. De mail van #6 is goed (regelbedrag, aantal, btw, geen dubbele productnaam).

Nog niet getest: Apple Pay (alleen iPhone/Safari), Bancontact (wacht op Mollie).

## B. Vóór livegang

| # | Wat | Wie | Hoe | Terugdraaien |
|---|---|---|---|---|
| B1 | ~~Testmails ontbinding~~ afgeleverd (zie A) | | | |
| B2 | Healthcheck storefront aan | R → C checkt | Zie [deploy/healthcheck.md](deploy/healthcheck.md). Eerst in de Coolify-terminal `command -v curl wget` | Healthcheck uit + redeploy |
| B3 | ~~Terugbetalen per methode~~ klaar (zie A) | | | |
| B4 | ~~Staffelkorting~~ klaar | | Uitzetten: promoties STAFFEL-2/4/8 inactief; strook verbergen met `NEXT_PUBLIC_SHOW_TIER_DISCOUNT=false` + redeploy | |
| B5 | ~~Rate-limit inloggen~~ klaar | | Noodgeval: `AUTH_RATE_LIMIT=false` + redeploy | |
| B6 | ~~CORS opschonen (rc-medusa env)~~ klaar (9-12, zie hieronder) | | | Oude waarden terug + redeploy |
| B7 | Resend: doorgifte naar de VS | R | De privacytekst noemt al de standaardcontractbepalingen (SCC's), en de Resend-DPA (resend.com/legal/dpa, sectie 6) gebruikt ook SCC's. R: DPA lezen en de getekende PDF bewaren. Noemt de DPA iets anders, dan past C de tekst aan (met preview) | n.v.t. |
| B8 | Mollie live-key | R | Na B3: Coolify rc-medusa `MOLLIE_API_KEY=live_…` + redeploy; in Mollie live alle 6 methodes actief (Bancontact na goedkeuring). Eerste echte order klein houden en terugbetalen | Testkey terug + redeploy |
| B9 | Juridische check AV en privacy | R (jurist) | Daarna haalt C de CONCEPT-labels weg (visueel, met akkoord) | Labels terug via revert |
| B10 | Redirect `rcchoice.nl` → `https://shop.rcchoice.nl` | R | DNS/Coolify (Traefik redirect, 301) | Redirect weg |
| B11 | Indexering aan | R (akkoord) → C | Storefront `NEXT_PUBLIC_SITE_INDEXABLE=true` + redeploy (één vlag sinds #96); daarna sitemap in Google Search Console | `false` + redeploy |
| B12 | Eén echte testorder via E-Freight | R | Testplan G (Mollie testmodus, echte verzending). Na de live-key (B8) optioneel nog één kleine echte betaling + terugbetalen | Per stap in G |
| B13 | Betaalmethodes | R → C | iDEAL, Creditcard, PayPal, Google Pay getest, inclusief terugbetalen (zie A). Open: Apple Pay op iPhone (Safari: product in winkelwagen → afrekenen → bij de betaalstap staat Apple Pay; in Mollie-testmodus afronden en terugbetalen); Bancontact na goedkeuring Mollie → admin → Settings → Regions → Netherlands → Edit → `pp_mollie_bancontact` aanvinken → test-order met BE-adres | Provider uitvinken (geen deploy) |
| B14 | ~~Redis voor productie~~ aan (zie A) | | | Noodgeval: `MEDUSA_REDIS_MODULES=false` + redeploy |
| B15 | ~~Mail-fix orderbevestiging~~ klaar (rc-medusa #19, #20) | | | |
| B16 | ~~Bestellijst in Mijn account~~ klaar (#68) | | | |
| B17 | ~~PR #77: `/account` 500 + logo op retina~~ klaar (#77, live 9-12) | | | |
| B18 | Voorraad 14 EAN's (besluit R 9-12: alleen artikelen met ≥ 2 dozen FC-voorraad bij E-Freight; webshop krijgt precies 1 doos, minimaal 1 dichte doos blijft voor LVB. Bron: ChannelDock-export) | R → C | rc-medusa #10 mergen (na "ja") + Redeploy rc-medusa. Dan in de Coolify-terminal van rc-medusa: dry-run met de CSV, output naar C, daarna `apply rest-op-nul`. Zie E, stap 3b | Script opnieuw met de oude stand, of per variant `manage_inventory` uit in de admin |

### B6: CORS-waarden (Coolify → rc-medusa → Environment Variables)

De admin draait op dezelfde origin (`https://api.rcchoice.nl/app`) en heeft daarom geen CORS nodig. De storefront praat server-side met de API.

```
STORE_CORS=https://shop.rcchoice.nl
ADMIN_CORS=https://api.rcchoice.nl
AUTH_CORS=https://api.rcchoice.nl,https://shop.rcchoice.nl
```

1. Noteer de huidige drie waarden (rollback).
2. Zet de nieuwe waarden en redeploy.
3. Test: admin-login op `https://api.rcchoice.nl/app`, klant-login op de shop, product in de winkelwagen.
4. Gaat iets mis: oude waarden terug en redeploy.

Gemeten op 7-12 (vóór de wijziging): geen enkel domein krijgt `Access-Control-Allow-Origin`.

Gemeten op 8-12 (na de wijziging; R: admin-login, klant-login en winkelwagen werken):

| Route | shop | api | localhost:8000 | vreemd domein |
|---|---|---|---|---|
| `/store/*` (GET) | ✅ | – | – | – |
| `/admin/*` | – | ✅ | – | – |
| `/auth/*` | ❌ verwacht wel | ❌ verwacht wel | – | – |

✅ = krijgt `Access-Control-Allow-Origin`, – = geen header (zo bedoeld), ❌ = geen header terwijl dat wel de bedoeling is.

`/auth` accepteert nog alleen `http://localhost:9000`: dat is de standaardwaarde uit `medusa-config.ts` als `AUTH_CORS` leeg is of ontbreekt. Functioneel merk je er niets van (admin draait op dezelfde origin, de shop logt server-side in), maar de instelling is nog niet zoals bedoeld. Controleren: naam precies `AUTH_CORS`, waarde zonder aanhalingstekens/spaties, als runtime-variabele (niet alleen build), daarna redeploy.

Gemeten op 9-12 (R: `AUTH_CORS=https://api.rcchoice.nl,https://shop.rcchoice.nl` in het Production-blok, Redeploy = Finished). Preflight `OPTIONS` met `Access-Control-Request-Method: POST`:

| Route | shop | api | localhost:9000 | localhost:8000 | vreemd domein |
|---|---|---|---|---|---|
| `/auth/customer/emailpass`, `/auth/user/emailpass` | ❌ | ❌ | ✅ (standaard) | – | – |
| `/store/carts` | ✅ | – | – | – | – |
| `/admin/users/me` | – | ✅ | – | – | – |

Conclusie: `STORE_CORS` en `ADMIN_CORS` komen aan, `AUTH_CORS` niet. Bij een fout gespelde *waarde* (bijv. met aanhalingstekens) zou ook `localhost:9000` geweigerd worden; dat het die standaard krijgt, betekent dat de variabele in de container leeg is of ontbreekt. De Dockerfile bouwt en start in één `CMD`, dus de variabele moet als runtime-variabele beschikbaar zijn. Te controleren in Coolify: naam exact `AUTH_CORS` (geen spatie), staat in hetzelfde blok als `STORE_CORS`, "Available at Runtime" aan, daarna Redeploy (niet alleen Restart).

**Opgelost op 9-12** (R: `AUTH_CORS` opnieuw in het Production-blok gezet, Redeploy = Finished). Opnieuw gemeten, zelfde methode:

| Route | shop | api | localhost:9000 | localhost:8000 | vreemd domein |
|---|---|---|---|---|---|
| `/auth/customer/emailpass`, `/auth/user/emailpass`, `/auth/session` | ✅ | ✅ | – | – | – |
| `/store/carts` | ✅ | – | – | – | – |
| `/admin/users/me` | – | ✅ | – | – | – |

De standaardwaarde `localhost:9000` is weg, dus `AUTH_CORS` komt nu in de container aan. Daarna: admin `/app` en shop `/nl/account` 200, smoke-test groen. Echte logins heeft C niet getest (wachtwoorden): R controleert admin- en testklant-login.

Lokale preview (`localhost:8000` tegen de live API) werkt zonder CORS: de storefront roept de API alleen server-side aan.

### B14: Redis (Coolify → rc-medusa)

De code staat klaar (opt-in in `medusa-config.ts`): event bus, cache, workflow-engine en locking via Redis. Events en workflows overleven dan een herstart en geplande jobs lopen niet dubbel.

Stand 8-12: aan (zie A). De stappen hieronder blijven staan als naslag.

1. Controleer of `REDIS_URL` bestaat in de Environment Variables van rc-medusa. Zo niet: Coolify → + New → Database → Redis op hetzelfde server/netwerk, interne URL overnemen als `REDIS_URL`.
2. Zet `MEDUSA_REDIS_MODULES=true` en klik Redeploy.
3. Logs: `Connection to Redis in module 'event-bus-redis' established` en `[Workflow-engine-redis] Connection to Redis … established`. Daarna `/health` 200, admin-login, product in de winkelwagen (C checkt live).
4. Rollback: `MEDUSA_REDIS_MODULES=false` + redeploy.

## C. Spoor C: ChannelDock / E-Freight (code live, staat UIT)

Code: rc-medusa #23 (volgens de publieke API-docs, voorraad alleen verlagen) en #24 (onbekende EAN → order on hold, toewijsmail per webshoporder). Stappenplan en risico's: rc-medusa `docs/CHANNELDOCK-SESSIE.md`.

- [x] API-key "webshop" + secret in Coolify (`CHANNELDOCK_API_KEY`, `CHANNELDOCK_API_SECRET`); alleen-lezen testcall door R: HTTP 200, EAN gevonden
- [x] `CHANNELDOCK_STOCK_LOCATION` = naam van E-Freight zoals in ChannelDock (klopt met de testcall)
- [x] Koppeling matcht op EAN (SKU is leeg in ChannelDock)
- [x] Besluit R: fase 1 = `auto_assign_orders` UIT, R wijst elke webshoporder met de hand toe; fase 2 (auto-assign voor de 14 EAN's) later, na check door regie
- [x] Voorraadregel (besluit R): eenmalig 1 doos per artikel; de sync mag alleen verlagen. Sync staat UIT
- [x] Webhook-secret + aanzetten + webhook WEBSHOP (G0–G2, 11-12)
- [x] Testorder #7 end-to-end G3–G7 (11–13 december); bugs opgelost in rc-medusa #25 en #26
- [ ] G8: pakket #7 ontvangen (R)
- [ ] Vraag aan E-Freight: waarom kreeg #7 eerst een label "GEEN VERZENDREGEL" (zonder vervoerder) en pas daarna via "Extra shipment" het echte label? Met #26 is dat onschuldig voor de shop, maar het kost E-Freight een extra handeling
- [ ] Vragen aan ChannelDock-support: telt `available_stock` open bol/LVB/Amazon-orders mee; maximum per kanaal voor Amazon; gaat track & trace van E-Freight automatisch naar Amazon; gaat een regel "do not forward" vóór `auto_assign_orders = 1` (nodig voor fase 2)
- [ ] Afmetingen/gewicht (rc-medusa #11): alleen als E-Freight of ChannelDock ze nodig heeft

## D. Open punten zonder vaste eigenaar

- Coolify-build van rc-storefront weg van Nixpacks (R, 11-12): onderzocht op 25-12, zie `docs/deploy/bouwen-zonder-nixpacks.md`. rc-medusa heeft al een eigen Dockerfile.
- Melding bij minder dan 10 stuks webshopvoorraad: gebouwd als optie (rc-medusa #23, dagelijks 07:00 UTC mail naar service@). Staat UIT; aanzetten met `LOW_STOCK_ALERT=true` + Redeploy als R dat wil.
- 152 van de 166 producten zijn niet bestelbaar. Bestelbare producten staan vooraan op home, winkel, zoeken en categorieën (controlescript), en het menu toont alleen categorieën met voorraad (#86). Open: of er een label "niet op voorraad" op de productkaart moet komen (visueel, met akkoord R).

- Foto's: volgens de store-API hebben alle 166 gepubliceerde producten een foto. Welke "10 ontbrekende" bedoeld zijn: R levert de lijst.
- Backup terugzetten (na livegang, R + C): één keer een backup terugzetten in een losse database om te bewijzen dat hij bruikbaar is. Coolify meldt alleen dat het bestand gemaakt is.
- Healthcheck storefront (B2): of Coolify hem gebruikt, is van buitenaf niet te zien; `/api/health` geeft 200.
- rc-medusa: de geplande GitHub-workflow "Update Medusa" (uit het starter-template) faalde op 7-12. Geen invloed op de shop; uitzetten of laten staan is een keuze van R.
- rc-medusa PR's (10-12): #4, #5 en #6 gesloten na controle. Branches van #5 en #6 blijven staan; de branch van #4 is verwijderd (bevatte een beveiligingsnotitie). Inhoud van #4 staat lokaal bij R in een archiefmap, niet in een repo.
  - #5 (Mollie) en #6 (Redis): code staat (nieuwer) in master; `.env.template` verschilde alleen in commentaar.
  - #4 (inventaris 1–3 december): vervangen door dit document. Nog geldig en hierheen overgenomen: EAN = SKU = barcode bij alle 166 varianten (1 variant per product).
  - #11 (afmetingen en gewicht): open, laten staan tot R weet of E-Freight/ChannelDock gewicht of afmetingen nodig heeft.
- CAT6 plat 2 m (EAN 8721042980212): € 14,95 is juist (besluit R 4-12). De € 10,95 uit de overdracht vervalt.
- rc-storefront: geen open PR's behalve deze.
- 404 met header en footer voor een niet-bestaand pad: gemerged in #76 (akkoord R). De catch-all-route daarvan brak `/account` (500); #77 lost het op via de algemene 404 (live 9-12).

## E. Draaiboek livegang-dag

Volgorde is bewust: eerst betalen en verzenden echt werkend, dan de teksten, en pas als laatste de deur open (redirect en indexering). Elke stap staat los en kan apart terug. Na elke stap: `yarn smoke` (zie F). Gaat een stap mis: rollback van díe stap, de rest blijft staan.

**Wie:** R doet alles in Coolify, Mollie, ChannelDock, DNS en de admin. C merget PR's, meet en controleert live.

### Vooraf (dag ervoor)

| # | Wat | Wie | Klaar als |
|---|---|---|---|
| V1 | Juridische check AV en privacy (B9) | R (jurist) | Akkoord op de teksten. C zet de PR "CONCEPT-labels weg" klaar en toont hem live; R zegt "ja" |
| V2 | Mollie live-profiel goedgekeurd; in **live**-modus actief: iDEAL, Creditcard, PayPal, Apple Pay, Google Pay, en Bancontact zodra goedgekeurd | R (Mollie-dashboard) | Methodes staan op "Actief" in live |
| V3 | ChannelDock: code live en sleutels in Coolify (klaar); testplan G gedaan | R → C | G8 groen. Zonder G gaan orders **niet** naar E-Freight; dan eerst beslissen: wachten, of tijdelijk handmatig verzenden |
| V4 | Backup van de Medusa-database | R (Coolify → database van rc-medusa → Backups → Backup now) | Backup staat in de lijst. Controleren of backups in Coolify aanstaan: door C niet gezien |
| V5 | Nulmeting | C | `yarn smoke` groen, Lighthouse mobiel ≥ 90, admin-login werkt (R) |

### Op de dag

**Stap 1: Mollie live-key** (±15 min)
1. Coolify → rc-medusa → Environment Variables → noteer de huidige `MOLLIE_API_KEY` (rollback, niet in de chat plakken).
2. Zet `MOLLIE_API_KEY=live_…` → Save → Redeploy → wacht op Finished.
3. Logs van rc-medusa: geen Mollie- of startfouten.
4. C: `yarn smoke`; de betaalstap toont dezelfde methodes als nu.
- **Rollback:** testkey terug + Redeploy. Let op: live-betalingen die al gedaan zijn, terugbetalen in het Mollie-dashboard (Medusa praat dan met de testomgeving).

**Stap 2: Bancontact** (±5 min, alleen als Mollie hem in live heeft goedgekeurd)
1. Admin (`https://api.rcchoice.nl/app`) → Settings → Regions → Netherlands → Edit → `pp_mollie_bancontact` aanvinken → Save. Geen deploy nodig.
2. C: `yarn smoke --country be`; bij de betaalstap staat `bancontact` erbij.
- **Rollback:** vinkje weg → Save.

**Stap 3: ChannelDock / E-Freight aan** (±20 min; kan al vóór stap 1, in Mollie-testmodus)
Volg testplan G, stap G0–G2. Kort: secret maken → Coolify `CHANNELDOCK_WEBHOOK_SECRET` + `CHANNELDOCK_ENABLED=true` → Redeploy → pas dan webhook WEBSHOP in ChannelDock.
- **Rollback:** `CHANNELDOCK_ENABLED=false` + Redeploy; webhook in ChannelDock op inactief.

**Stap 3b: Voorraad 14 EAN's** (gedaan 10-12; alleen opnieuw bij een nieuwe doos, besluit R)
1. Coolify → rc-medusa → Terminal. CSV in de container zetten (sku = EAN zoals in Medusa, aantal = vrije E-Freight-voorraad):
   ```
   cat > /tmp/voorraad.csv <<'CSV'
   sku;aantal
   8721042980526;10
   CSV
   ```
2. Dry-run (wijzigt niets): `cd /app && npx medusa exec ./src/scripts/voorraad-efreight.ts csv=/tmp/voorraad.csv rest-op-nul`. Output naar C: locatie, 7 regels "ZOU ZETTEN", geen "SKU niet in Medusa", en "… en nog N varianten" op 0.
3. Na akkoord: hetzelfde commando met `apply` erachter. Geen Redeploy nodig.
4. C controleert live met `node scripts/voorraad-check.mjs --csv <pad naar de CSV>` (de CSV staat niet in de repo): de 14 hebben het juiste aantal, de rest 0, te veel bestellen wordt geweigerd, bestelbaar eerst op home, categorieën en zoeken, smoke NL en BE.
- **Rollback:** script opnieuw met een CSV met de gewenste stand, of in de admin per variant "Manage inventory" uit.

**Stap 4: Eerste echte bestelling** (±15 min + verzendtijd E-Freight)
Volg testplan G, stap G3–G8 (Mollie-testmodus, echte verzending naar het adres van R). Na de live-key (stap 1) optioneel nog één kleine echte betaling, daarna terugbetalen.
- Voorraadsync blijft **UIT** (`CHANNELDOCK_STOCK_SYNC=false`). De sync mag alleen verlagen (rc-medusa #23); aanzetten is een apart besluit van R.
- **Rollback:** per stap in G.

**Stap 5: CONCEPT-labels weg** (±10 min)
1. C merget de PR van V1 → auto-deploy → C controleert alle servicepagina's live en draait `yarn smoke`.
- **Rollback:** C revert de PR (één klik in GitHub) → auto-deploy.

**Stap 6: Redirect `rcchoice.nl` → shop** (±15 min)
Exacte klikroute: zie **I1**. Kort: Traefik-redirect als Dynamic Configuration in Coolify ([deploy/rcchoice-redirect.yaml](deploy/rcchoice-redirect.yaml)), als laatste de app rc-coming-soon stoppen (8 domeinen).
- **Rollback:** rc-coming-soon → **Deploy** in Coolify (niet Start). De app wint dan meteen weer; het bestand mag blijven staan.

**Stap 7: Indexering aan** (±20 min, als laatste, alleen na akkoord R). Sinds #96 is dit **één vlag**: `NEXT_PUBLIC_SITE_INDEXABLE=true` zet ook de SEO-uitvoer aan (canonical, hreflang, JSON-LD, titels).
1. Coolify → rc-storefront → Environment Variables:
   - `NEXT_PUBLIC_SITE_INDEXABLE=true` (met "Build Variable" aan, als Coolify die optie toont);
   - controleer `NEXT_PUBLIC_BASE_URL=https://shop.rcchoice.nl` (ook build-variabele);
   - `NEXT_PUBLIC_SEO_ENABLED` mag blijven staan of weg; die is niet meer nodig.

   Dit zijn `NEXT_PUBLIC_`-variabelen: Next bakt ze in bij het bouwen. Alleen Save is niet genoeg.
2. Klik Redeploy (nieuwe build).
3. C: `yarn smoke --index aan` en `yarn smoke --index aan --country be`. Dan horen de volgende dingen te kloppen:
   - `robots.txt` laat toe (alleen `/*/checkout`, `/*/cart`, `/*/account`, `/*/order` dicht) en verwijst naar `https://shop.rcchoice.nl/sitemap.xml`;
   - de `X-Robots-Tag` is weg;
   - `/sitemap.xml`: alleen bestelbare producten en categorieën met voorraad, voor NL én BE, met hreflang; alle URL's op `https://shop.rcchoice.nl` (preview 16-12: 60 URL's = 2 × (home, /store, 7 servicepagina's, 7 categorieën, 14 producten), alle 200);
   - canonical en hreflang staan op de pagina's.
4. R: Search Console (stap 8, zie I2).
- **Rollback:** `NEXT_PUBLIC_SITE_INDEXABLE=false` + Redeploy. Is er al geïndexeerd, dan in Search Console via "Verwijderingen".

### Na de livegang (eerste 24 uur)

- R: Mollie (betalingen, mislukte webhooks), Resend (bezorging mails), ChannelDock (orders binnen?), Coolify-logs van rc-medusa en rc-storefront.
- C: `yarn smoke --index aan` 's ochtends en 's middags, Lighthouse mobiel, en een read-only check of nieuwe orders betaald en doorgezet zijn.

### Rollback in één oogopslag

| Stap | Terug | Deploy nodig |
|---|---|---|
| 1 Mollie live | testkey terug; live-betalingen terugbetalen in Mollie | ja (rc-medusa) |
| 2 Bancontact | vinkje weg in Regions | nee |
| 3 ChannelDock | `CHANNELDOCK_ENABLED=false` | ja (rc-medusa) |
| 4 Eerste order | annuleren in de admin + in ChannelDock | nee |
| 5 CONCEPT-labels | revert-PR | auto |
| 6 Redirect | rc-coming-soon → **Deploy** in Coolify (niet Start) | nee (de app komt terug, het bestand mag blijven) |
| 7 Indexering | `NEXT_PUBLIC_SITE_INDEXABLE=false` | ja (rc-storefront) |

## F. Smoke-test vóór en na elke deploy

Vanuit `rc-storefront` (de publishable key komt uit `.env.local`):

```
yarn smoke                 # NL, indexering moet UIT staan
yarn smoke --country be    # België
yarn smoke --index aan     # na stap 7: indexering moet AAN staan
```

De test duurt ±15 s en doorloopt 18 stappen (vanaf #77): health van shop en backend, home, `/account` (200), onbekend pad (404 mét header), indexering, regio, product, productpagina, categorie, zoeken, 404, 8 servicepagina's, winkelwagen met btw, verzendmethode, betaalmethodes en de checkoutpagina. Hij maakt één anonieme winkelwagen aan (alleen het land), zonder betaalsessie, bestelling of mail. Exitcode 1 = niet deployen, of terugdraaien.

## G. Testplan eerste testorder end-to-end (ChannelDock → E-Freight)

Doel: één order van de webshop gaat precies 1 keer naar ChannelDock, R wijst hem toe aan E-Freight, E-Freight verzendt echt, de track & trace komt terug in Medusa en de klant krijgt de verzendmail. Betaling in **Mollie-testmodus** (geen geld); de verzending door E-Freight is echt.

Eén stap tegelijk. Klopt "Zien" niet: stoppen, melden aan C, rollback van díe stap.

| # | Wie | Waar / klikken | Zien (klaar als) | Gaat het mis / terugdraaien |
|---|---|---|---|---|
| G0 Vooraf | R + C | **R:** Admin → Orders: alle orders van de laatste 7 dagen (testorders #1–#6) staan op *Canceled* of zijn niet betaald. ChannelDock: `auto_assign_orders` bij E-Freight = 0, geen doorstuurregel die handmatige orders doorstuurt. Mollie-key in Coolify begint met `test_`. **C:** health, controlescript, smoke | Alles klopt. Waarom de orders: na aanzetten stuurt de vangnet-job (elke 15 min) betaalde, niet-geannuleerde orders van de laatste 7 dagen naar ChannelDock | Betaalde open testorder: eerst annuleren in de admin |
| G1 Aanzetten | R | Secret maken op je eigen pc (PowerShell, waarde niet delen): `$b=New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ($b\|%{$_.ToString('x2')}) -join ''`. Coolify → rc-medusa → Environment Variables (Production): `CHANNELDOCK_WEBHOOK_SECRET` = dat secret, `CHANNELDOCK_ENABLED=true`. `CHANNELDOCK_STOCK_SYNC` en `LOW_STOCK_ALERT` niet zetten of `false`. Save → Redeploy | Finished; logs zonder `[channeldock]`-fouten. **C:** webhook-URL geeft 401 zonder handtekening (was 404), smoke groen | `CHANNELDOCK_ENABLED=false` + Redeploy |
| G2 Webhook | R | ChannelDock → Settings → API & Webhooks → webhook toevoegen: naam `WEBSHOP`, URL `https://api.rcchoice.nl/hooks/channeldock`, event alleen `shipment.created`, secret = hetzelfde als in G1 → opslaan, actief | Webhook actief. Bol-zendingen krijgen van ons ook 200 (genegeerd), dus de delivery log blijft groen | Webhook op inactief of verwijderen |
| G3 Bestellen | R (testklant) | `shop.rcchoice.nl/nl` → inloggen als testklant → 1 st van de goedkoopste van de 14 → afrekenen → eigen adres → iDEAL → in het Mollie-testscherm *Paid* | Bedankpagina met ordernummer #N; bevestigingsmail binnen; Admin → Orders: #N betaald | Admin → order #N → Cancel (Mollie-testbetaling terug; de ChannelDock-order wordt verwijderd zolang hij niet is toegewezen) |
| G4 In ChannelDock | automatisch (binnen ~1 min, vangnet elke 15 min) | ChannelDock → Orders → zoek `RC-<N>` | Precies 1 order, juiste EAN, 1 st, adres goed; niet *on hold* en niet *Shipping address check needed*. Toewijsmail op service@: "Toewijzen aan E-Freight Forwarding BV: webshoporder #N" | Geen order na 15 min: Coolify-logs van rc-medusa, regels met `[channeldock]` naar C. *On hold*: EAN onbekend in ChannelDock → C. Twee orders: één annuleren in ChannelDock, melden aan C |
| G5 Toewijzen | R | ChannelDock → Orders → `RC-<N>` → *Assign to fulfillment center* → E-Freight Forwarding BV | Order staat bij E-Freight (status toegewezen/in behandeling) | Vóór het picken: toewijzing intrekken of order annuleren in ChannelDock (zo nodig E-Freight mailen), daarna Cancel in de admin |
| G6 Verzenden | E-Freight | — (1–2 werkdagen) | ChannelDock-order op *shipment* met track & trace; pakket komt aan bij R | Pakket houden of retour; geen actie in de shop |
| G7 Track & trace terug | automatisch (webhook) | ChannelDock → Settings → API & Webhooks → delivery log van WEBSHOP; Admin → order #N | Delivery log: `shipment.created` → 200. Order #N: fulfilment *Shipped* met trackingnummer. Coolify-log: `[channeldock] zending … {"action":"created"…}` | 401: secret verschilt → in beide opnieuw dezelfde waarde, Redeploy, levering opnieuw sturen (als de delivery log dat aanbiedt). 404: vlag of secret niet actief. Geen event: ChannelDock-support vragen of zendingen van het FC naar de seller-webhook gaan. Noodgreep: Admin → order → *Fulfill items* + *Mark as shipped* met het trackingnummer (zelfde verzendmail) |
| G8 Verzendmail | automatisch | Mailbox testklant; **C:** Resend-log (alleen lezen) | Mail "verzonden" met track & trace-link, afgeleverd | Geen mail: C kijkt in Resend en de logs en zoekt de oorzaak; de klant krijgt de track & trace zo nodig met de hand |

### Uitkomst testorder #7 (11–13 december)

| Stap | Status | Toelichting |
|---|---|---|
| G0 Vooraf | ✅ 11-12 | #2–#6 geannuleerd en terugbetaald; #1 geannuleerd (betaalstatus "Partially captured", testrest). Code bevestigd: geannuleerde orders gaan nooit naar ChannelDock |
| G1 Aanzetten | ✅ 11-12 | Webhook 401 zonder handtekening; niets naar ChannelDock gestuurd |
| G2 Webhook | ✅ 11-12 | WEBSHOP actief, alleen `shipment.created` |
| G3 Bestellen | ✅ 11-12 | #7: 1 st, € 18,90 incl. btw, Mollie testmodus; bevestigingsmail afgeleverd |
| G4 In ChannelDock | ✅ 11-12 | Precies 1 order `RC-7`, juiste EAN, 1 st, adres goed gelezen, niet on hold; toewijsmail afgeleverd. **Bug:** ordertotaal in ChannelDock € 21,41 i.p.v. € 18,90 (btw dubbel geteld) → opgelost in rc-medusa #25 (geldt vanaf de volgende order) |
| G5 Toewijzen | ✅ 11-12 | Met de hand toegewezen aan E-Freight Forwarding BV |
| G6 Verzenden | ✅ 11-12 | E-Freight verzond met DHL eCommerce. Eerst een label "GEEN VERZENDREGEL" zonder vervoerder, daarna via "Extra shipment" het echte label |
| G7 Track & trace terug | ✅ 13-12 | **Bug:** het label zonder vervoerder gaf een fulfilment en een verzendmail zónder track & trace; het echte label werd overgeslagen. Opgelost in rc-medusa #26 (zending zonder tracking wordt geparkeerd; latere tracking aan de fulfilment, dan pas de mail). #7 hersteld met `channeldock-tracking-herstel.ts` (`apply`, zonder mail): `tracking_added`, `mailed=false` |
| G8 Pakket ontvangen | ✅ za 12-12 14:38 | DHL bezorgd in de brievenbus (gemeld door R 15-12). Voor #7 is de verzendmail mét track & trace bewust niet opnieuw gestuurd; de nieuwe werkwijze (#26) bewijzen we bij de eerstvolgende order |

Resend (alleen gelezen, 13-12): na de herstelactie geen nieuwe mail.

Na G8: stap 4 op ✅. De webshopvoorraad van dat artikel is 1 lager (de order); C past de verwachting van het controlescript aan (de CSV staat niet in de repo). Voorraadsync blijft UIT.

## H. Testplan live-key (akkoord R 15-12)

Volgorde: eerst Bancontact en Apple Pay in **testmodus** (H1–H2), dan pas de live-key (H3–H5). Eén stap tegelijk; klopt "C controleert" niet, dan alleen díe stap terug. Geen keys in de chat. C schrijft niet in ChannelDock (alleen lezen).

Code (15-12 gecontroleerd): Bancontact zit al in rc-medusa (`pp_mollie_bancontact` in `medusa-config.ts`, behandeld als iDEAL) en in de storefront (naam, logo; BE bovenaan, NL onderaan). Annuleren in de admin verwijdert de ChannelDock-order zolang die niet is toegewezen (`cancelOrder` in rc-medusa).

| # | R doet / ziet | C controleert | Terug |
|---|---|---|---|
| H0 Vooraf | Geen betaalde open testorders. Huidige test-key veilig bewaren (niet in de chat) | ✅ 15-12: smoke NL en BE groen; betaalmethodes: applepay, creditcard, googlepay, ideal, paypal | — |
| H1 Bancontact aan | Admin → Settings → Regions → Netherlands → Edit → `pp_mollie_bancontact` aanvinken → Save (geen deploy) | `yarn smoke --country be` toont bancontact; BE-checkout begint met Bancontact (375 px + desktop) | Vinkje weg → Save |
| H2 Testmodus: Bancontact + Apple Pay (V7) | Als testklant: order met BE-adres via Bancontact; order op iPhone (Safari) via Apple Pay; Mollie-testscherm *Paid*. Daarna beide orders Cancel in de admin. **Niet** toewijzen in ChannelDock | Medusa *canceled* / *refunded*; ChannelDock-order RC-N weg (alleen lezen); bevestigingsmails afgeleverd (Resend) | Fout bij Bancontact: methode staat in Mollie niet aan in **test**modus |
| H3 Live-key | Coolify → rc-medusa → `MOLLIE_API_KEY=live_…` → Save → Redeploy → *Finished* | `/health` 200; smoke NL en BE groen met dezelfde 6 methodes; geen Mollie-fouten in de logregels die R doorgeeft | Test-key terug + Redeploy |
| H4 Echte betaling | Als testklant 1 st van het goedkoopste van de 14 (± € 23 incl. verzending), iDEAL eigen rekening; Mollie-pagina zonder test-melding; bedankpagina + mail. **Niet** toewijzen aan E-Freight; toewijsmail negeren | Precies 1 order RC-N in ChannelDock, totaal = Medusa-totaal (bewijs #25); mail afgeleverd | — |
| H5 Annuleren + terugbetalen | Admin → order → Cancel; Mollie (live) → betaling → terugbetaald | Medusa *canceled* / *refunded*; ChannelDock-order weg; voorraad van het artikel weer als vóór de order | Lukt de refund via Medusa niet: terugbetalen in het Mollie-dashboard. ChannelDock-order blijft staan: R annuleert hem daar met de hand |

**Uitkomst (gemeld door R, gecontroleerd door C, alleen lezen):**
- H0 ✅ 15-12. H1 ✅ 15-12: 6 providers in de regio, BE-checkout begint met Bancontact.
- H2a ✅ 15-12: Bancontact-testorder #8 (BE, € 18,90) geannuleerd + terugbetaald; RC-8 weg uit ChannelDock; mails *delivered*; voorraad gelijk. H2b (Apple Pay) overgeslagen: geen iPhone (zie V7).
- H3 ✅ 15-12: live-key in Production, Redeploy *Finished*; health 200, smoke NL en BE groen met 6 methodes.
- H4: eerste poging (15-12) faalde met "Betalen is nu niet mogelijk": iDEAL 2.0 stuurt in live naar `pay.ideal.nl`, de shop liet alleen `*.mollie.com` toe. Opgelost in #95 (strikte allowlist). Daarna ✅ 16-12: order #9 echt betaald met iDEAL, € 18,90; ChannelDock RC-9 = € 18,90 (bewijs #25), niet toegewezen.
- H5 ✅ 16-12: #9 *canceled* + *refunded*; Mollie "Terugstorting"; RC-9 automatisch weg uit ChannelDock; bevestigings- en toewijsmail *delivered*; DP→VGA terug op 75, voorraadcheck groen. De open pogingen zonder betaling (15-12 en 16-12 22:27) verlopen vanzelf.

**Stoppen bij:** 5xx, Mollie-fout in de logs, of twee orders in ChannelDock. Na een rollback naar de test-key ziet Medusa de live-betalingen niet meer: die terugbetalen in het Mollie-dashboard. Of Mollie een terugbetaling direct na de eerste live-betaling toestaat bij een laag saldo, is niet gecontroleerd: R ziet dat in Mollie.

## I. Livedag: redirect, Search Console, eindcheck (voorbereid 16-12)

Uitgevoerd 17-12: I1 ✅, stap 7 ✅, I3 ✅; I2 (Search Console) open bij R. Volgorde op de dag: H4/H5 groen → I1 redirect → stap 7 indexering (#96 gemerged + vlag) → I2 Search Console → I3 eindcheck.

### I1. Redirect alle 8 domeinen van `rc-coming-soon` → `https://shop.rcchoice.nl/` (301)

Gemeten door C (17-12, alleen lezen): de app **rc-coming-soon** (Coolify v4.7.11) heeft 8 domeinen: `rcchoice.nl`, `rcchoice.com`, `rc-choice.nl`, `rc-choice.com`, elk met en zonder `www.`. Alle 8 wijzen naar 94.130.150.162 (de Coolify-server); `http://` geeft 307 naar `https://`, `https://` geeft 200 van nginx ("Komt binnenkort"). Elke host heeft een eigen Let's Encrypt-certificaat, geldig tot 29-01-2027. DNS hoeft niet te veranderen.

**Gekozen route: Traefik-bestand** ([deploy/rcchoice-redirect.yaml](deploy/rcchoice-redirect.yaml)). De ingebouwde redirect van Coolify kan alleen tussen www en zonder-www van hetzelfde domein ("No redirect / Redirect to www / Redirect to non-www", [Coolify-docs Domains](https://coolify.io/docs/knowledge-base/domains)), niet naar een ander domein. Het bestand heeft `priority: 10`: zolang rc-coming-soon draait winnen de routers van de app (prioriteit = lengte van de regel, [Traefik-docs](https://doc.traefik.io/traefik/reference/routing-configuration/http/routing/rules-and-priority/)), dus het bestand doet pas iets als de app gestopt is. `tls.domains` heeft één entry per host: elk een eigen certificaat; de bestaande certificaten worden hergebruikt.

| # | R doet (Coolify) | Klaar als |
|---|---|---|
| 1 | **Servers** → (de server) → **Proxy** → tab **Configuration**: controleer dat `entrypoints.http.address=:80`, `entrypoints.https.address=:443` en `certificatesresolvers.letsencrypt` erin staan. Andere namen → stop en meld ze aan C | Namen kloppen |
| 2 | Zelfde scherm → **Dynamic Configurations** → knop om een bestand toe te voegen → bestandsnaam `rcchoice-redirect.yaml`, inhoud = [deploy/rcchoice-redirect.yaml](deploy/rcchoice-redirect.yaml) (alles) → opslaan | Bestand in de lijst; de 8 domeinen tonen nog "Komt binnenkort" (verwacht) |
| 3 | **Als laatste:** **Projects** → rc-coming-soon → rechtsboven **Stop** (niet Delete) | App op *Stopped* |
| 4 | C: `node scripts/redirect-check.mjs` | Alle 16 varianten (8 hosts × http/https) **301** naar `https://shop.rcchoice.nl/`, geen certificaatfout |

- **Terugdraaien:** rc-coming-soon → **Deploy** in Coolify (niet Start). De app wint dan meteen weer; het bestand mag blijven staan. **Vervallen sinds J (17-12):** rcchoice.nl en www staan niet meer bij rc-coming-soon; de rollback van de redirect staat nu in J.
- **Uitkomst 17-12:** R controleerde Proxy → Configuration (entrypoints `http` :80 en `https` :443, `certificatesresolvers.letsencrypt`, `providers.file.watch=true`), voegde het bestand toe en stopte rc-coming-soon (*Exited*). C: `redirect-check.mjs` 16/16 ✅; elke host houdt zijn eigen certificaat (geldig tot 29-01-2027). Een HEAD-verzoek (`curl -I`) krijgt 308 in plaats van 301: zo doet Traefik het voor andere methodes dan GET; GET (browsers, Google) krijgt 301.
- Certificaatvernieuwing (rond 30-12-2026) gebeurt met de app gestopt. Na 30-12: C controleert de vervaldatum van de 8 certificaten.

### I2. Google Search Console (R)

Let op: op `rcchoice.nl` staat al een TXT-record `google-site-verification=…` (gezien 16-12). Waarschijnlijk is het domein al geverifieerd bij Google (bijvoorbeeld via Google Workspace); dan is stap 2–3 niet nodig. Niet weghalen.

| # | R doet | Klaar als |
|---|---|---|
| 1 | search.google.com/search-console → property-kiezer linksboven → **Property toevoegen** → **Domein** → `rcchoice.nl` → **Doorgaan** | Google meldt "Eigendom automatisch geverifieerd" (klaar, ga naar 4) of toont een TXT-waarde |
| 2 | Alleen als er een TXT-waarde staat: Namecheap → **Domain List** → `rcchoice.nl` → **Manage** → **Advanced DNS** → **Host Records** → **Add New Record** → type **TXT Record**, Host `@`, Value = de waarde van Google, TTL **Automatic** → vinkje (opslaan). Bestaande TXT-records (SPF, de oude verificatie) laten staan | Record staat in de lijst |
| 3 | Terug in Search Console → **Verifiëren** (kan minuten tot uren duren; anders later opnieuw) | "Eigendom geverifieerd" |
| 4 | **Pas na stap 7 (indexering aan):** property `rcchoice.nl` → **Sitemaps** → bij "Een nieuwe sitemap toevoegen" de volledige URL `https://shop.rcchoice.nl/sitemap.xml` → **Indienen** | Status **Geslaagd**, ±60 ontdekte pagina's |
| 5 | Optioneel: bovenaan **URL-inspectie** → `https://shop.rcchoice.nl/nl` → **Indexering aanvragen** | "Indexering aangevraagd" |

Vóór stap 7 geen sitemap indienen: hij is dan leeg en robots.txt blokkeert alles.

### I3. Eindcheck livedag (C, na elke stap en aan het eind)

| Onderdeel | Hoe | Groen als |
|---|---|---|
| Health | `api.rcchoice.nl/health`, `shop.rcchoice.nl/api/health` | Beide 200 |
| Smoke | `yarn smoke --index aan` en `--country be` (vóór stap 7: zonder `--index aan`) | Alles groen, ook de sitemapstap |
| Betaalmethodes | Smoke-stap "Betaalstap" + BE-checkout in de pane (375 px en desktop) | 6 methodes (Apple Pay alleen in Safari); NL begint met iDEAL, BE met Bancontact |
| Live-betaling | H4/H5 | iDEAL live betaald, geannuleerd en terugbetaald; RC-order weg uit ChannelDock |
| Mails | Resend (alleen lezen) | Bevestigingsmail en toewijsmail van de laatste order *delivered*; geen *bounced* |
| ChannelDock | Alleen lezen: orders RC-…, webhook-log WEBSHOP | Elke betaalde order precies 1 keer; totaal = Medusa-totaal; webhook-log 200; voorraadsync UIT |
| Voorraad | `node scripts/voorraad-check.mjs --csv <pad> --index aan` | 14 juist, rest 0, bestelbaar eerst |
| Redirect | `node scripts/redirect-check.mjs` (16 varianten, I1) | 301 naar `https://shop.rcchoice.nl/` |
| Indexering | robots.txt, X-Robots-Tag, sitemap (stap 7) | Allow, geen header, ±60 URL's op de shop |
| Lighthouse | Mobiel: home, categorie, product | ≥ 90; SEO nu ook ≥ 90 (was 66 door noindex) |

**Uitkomst eindcheck 17-12 (C, productie, alleen lezen; niets betaald of besteld):**

| Punt | Uitkomst |
|---|---|
| Home NL en BE, categorie (`/nl/categories/displayport`, `/be/categories/cat6`), product NL en BE, winkelwagen NL en BE | ✅ alle 200 |
| Checkout tot het betaalmethode-scherm (anonieme testwinkelwagen, nep-adres, geen betaalsessie) | ✅ NL: iDEAL, Creditcard, Google Pay, PayPal, Bancontact; BE: Bancontact, Creditcard, Google Pay, PayPal, iDEAL; € 18,90; geen console-fouten. Apple Pay alleen in Safari |
| Account/login | ✅ `/nl/account` en `/be/account` 200, inlogformulier, `noindex` (bewust) |
| Smoke NL en BE `--index aan` | ✅ alles groen, 6 betaalmethodes |
| Voorraad | ✅ 14 juist, 152 op 0, oververkoop geweigerd, bestelbaar eerst |
| robots.txt / X-Robots-Tag | ✅ `Allow: /` + 4 afgeschermde paden + sitemapregel; geen header |
| Sitemap | ✅ 60 URL's (30 NL, 30 BE), alle 200 |
| Redirects | ✅ 16/16 301 naar `https://shop.rcchoice.nl/` |
| Certificaten | ✅ geldig: shop tot 05-02-2027, api tot 27-01-2027, de 8 redirectdomeinen tot 29-01-2027 |
| `api.rcchoice.nl/health` | ✅ 200 |
| Lighthouse | niet gedraaid op 17-12 |

Na 30-12: C controleert dat de certificaten van de 8 redirectdomeinen vernieuwd zijn (rc-coming-soon staat dan gestopt).

## J. Domeinverhuizing naar `https://rcchoice.nl` (akkoord R 17-12)

Doel: de storefront draait op `https://rcchoice.nl`. `www.rcchoice.nl`, `shop.rcchoice.nl`, `rcchoice.com`, `rc-choice.nl` en `rc-choice.com` (met en zonder www) geven een 301 naar `https://rcchoice.nl` met hetzelfde pad en dezelfde query. `api.rcchoice.nl` blijft zoals hij is.

**Inventaris (C, 17-12, alleen lezen)**
- DNS: rcchoice.nl, www, shop en api wijzen alle vier naar 94.130.150.162; geen AAAA of CAA; MX naar Google. **Geen DNS-wijziging nodig.** Alle hosts hebben al een certificaat (worden hergebruikt).
- Storefront: het domein zit alleen in `NEXT_PUBLIC_BASE_URL` (build-variabele): metadata, canonical, hreflang, sitemap, robots, JSON-LD en de Mollie-terugkeerroute. Geen code-wijziging nodig.
- rc-medusa: `STORE_CORS` en `AUTH_CORS` (laten nu alleen shop toe), `STOREFRONT_URL` (Mollie-`redirectUrl`, links in bestel- en verzendmails, resetlink voor klanten). Mollie- en ChannelDock-webhooks gaan naar `api.rcchoice.nl`: niets te doen. Resend-afzender `noreply@rcchoice.nl`: niets te doen.
- Cookies (cart, login) zijn host-only op shop.rcchoice.nl: na stap 5 moeten klanten opnieuw inloggen of de winkelwagen opnieuw vullen.
- Search Console: domeinproperty `rcchoice.nl` (geverifieerd 17-12) dekt alle hosts.

| # | Wie | Wat | Check (C) | Rollback |
|---|---|---|---|---|
| 0 | C | PR's klaarzetten, niet mergen: storefront (dit bestand, redirect v2, scripts) en rc-medusa (terugval-URL's) | CI groen | PR sluiten |
| 1 | R | rc-medusa → Environment Variables: `STORE_CORS` en `AUTH_CORS` aanvullen met `,https://rcchoice.nl` → Redeploy | 1c: preflight met Origin `https://rcchoice.nl` geeft allow-origin; health 200; smoke op shop groen | Oude waarden terug + Redeploy |
| 2 | R | rc-storefront → Domains: `https://rcchoice.nl` erbij (shop blijft); `NEXT_PUBLIC_BASE_URL=https://rcchoice.nl` (build) → Redeploy | 2c: smoke `--shop https://rcchoice.nl --index aan` NL en BE; sitemap en canonical op rcchoice.nl; shop werkt nog | Domein eruit, `NEXT_PUBLIC_BASE_URL=https://shop.rcchoice.nl`, Redeploy |
| 3 | R | rc-medusa: `STOREFRONT_URL=https://rcchoice.nl` → Redeploy (pas na 2) | 3c: iDEAL starten op rcchoice.nl tot de Mollie-pagina; API-logboek: `redirectUrl` begint met `https://rcchoice.nl/`; op de Mollie-pagina terug → `rcchoice.nl/nl/checkout?…betaling=mislukt`. Niet betalen | `STOREFRONT_URL=https://shop.rcchoice.nl` + Redeploy |
| 4 | R | Servers → Proxy → Dynamic Configurations → `rcchoice-redirect.yaml` vervangen door v2 ([deploy/rcchoice-redirect.yaml](deploy/rcchoice-redirect.yaml)) → opslaan | 4c: www en de 6 andere hosts 301 naar rcchoice.nl met pad; shop geeft nog 200 | v1 terugzetten (git `d00ceeb`) |
| 5 | R | rc-storefront → Domains: alleen `https://rcchoice.nl` → Redeploy | 5c: `node scripts/redirect-check.mjs` (8 hosts × http/https × 2 paden + rcchoice.nl zelf); smoke NL en BE; checkout tot het betaalscherm in de pane; certificaten; api-health | `https://shop.rcchoice.nl` weer erbij + Redeploy |
| 6 | C | PR's mergen (storefront: auto-deploy; rc-medusa: geen deploy nodig) en eindcheck | smoke NL en BE groen na de deploy | Revert-PR |
| 7 | R | Search Console: sitemap `https://rcchoice.nl/sitemap.xml` indienen; Mollie-websiteprofiel op rcchoice.nl; over 1–2 weken `https://shop.rcchoice.nl` uit `STORE_CORS`/`AUTH_CORS` (Redeploy) | Sitemap "Geslaagd" | — |

**Stoppen bij** een rode check: niet door naar de volgende stap, eerst de rollback van díe stap.

**Uitkomst 17-12 (alle checks groen):**
- 1 ✅ R: `STORE_CORS` en `AUTH_CORS` + `https://rcchoice.nl`. 1c: preflight voor rcchoice.nl en shop (store en auth), vreemde origin geweigerd; smoke groen.
- 2 ✅ R: rc-storefront Domains `https://shop.rcchoice.nl,https://rcchoice.nl` (www bewust niet; redirect-type Permanent), `NEXT_PUBLIC_BASE_URL=https://rcchoice.nl`. 2c: rcchoice.nl 200, http → 301 https; sitemap 60 URL's op rcchoice.nl, alle 200; canonical en hreflang op rcchoice.nl; smoke NL en BE groen.
- 3 ✅ R: `STOREFRONT_URL=https://rcchoice.nl`. 3c (C, pane): anonieme winkelwagen op rcchoice.nl, iDEAL tot `pay.ideal.nl`, daar **Annuleer** → terug op `https://rcchoice.nl/nl/checkout?step=review&betaling=mislukt` met melding. Niets betaald, geen order.
- 4 ✅ C (Coolify, akkoord R): `rcchoice-redirect.yaml` vervangen door v2 (back-up van v1 bewaard). Coolify slaat het bestand op zonder commentaar. 4c: 7 hosts 301 met pad en query naar rcchoice.nl; shop nog 200.
- 5 ✅ C: `https://shop.rcchoice.nl` uit Domains van rc-storefront → Redeploy. **Let op:** het venster "Remove domain?" heeft standaard **"Also delete the DNS record created by Coolify" aangevinkt**: altijd uitvinken (gedaan; DNS ongewijzigd gecontroleerd).
- Opruimen ✅ C: bij rc-coming-soon (Exited, niet gestart, niet verwijderd) `https://rcchoice.nl` en `https://www.rcchoice.nl` weg, DNS-vinkje uit. Overgebleven: rcchoice.com, rc-choice.nl, rc-choice.com (met www); die routeren niet zolang de app gestopt is.
- 6 ✅ C: `redirect-check.mjs` 34/34 (8 hosts × http/https × 2 paden + rcchoice.nl); resetlink met token houdt de query; certificaten van alle 10 hosts geldig (rcchoice.nl en redirectdomeinen tot 29-01-2027, shop tot 05-02-2027, api tot 27-01-2027); CORS goed; robots en sitemap (60, alle 200, 0 op shop); canonical, hreflang en JSON-LD op rcchoice.nl; smoke NL en BE groen; voorraadcheck groen; checkout tot het betaalscherm in de pane: NL iDEAL eerst, BE Bancontact eerst, € 18,90, geen console-fouten; account 200 met noindex.
- Niet aangeraakt: DNS, Mollie, Resend, ChannelDock, Restart Proxy. In Coolify stond bij de proxy al "Changes pending" (niet door C, niet toegepast).
- J7 open (R): Search Console-sitemap `https://rcchoice.nl/sitemap.xml`, Mollie-websiteprofiel; over 1–2 weken shop uit `STORE_CORS`/`AUTH_CORS`.

## K. Google Merchant Center: gratis vermeldingen (feed gebouwd 17-12, nog niet live)

**Feeds** (storefront, `src/app/feeds/[file]/route.ts`, regels in `src/lib/seo/google-feed.ts`):
- `https://rcchoice.nl/feeds/google-nl.xml` en `https://rcchoice.nl/feeds/google-be.xml`: RSS 2.0 met `g:`-namespace, links naar `/nl` resp. `/be`.
- Alleen varianten met aantoonbare voorraad (strenger dan de sitemap: voorraad onbekend = niet in de feed). Zonder geldige GTIN, prijs of foto: niet in de feed, wel in de log ("Google-feed nl: … niet opgenomen").
- Velden: id (SKU = EAN), title, description (platte tekst, max 5000), link, image_link + max 10 extra foto's, availability, price (incl. btw, "11.95 EUR"), gtin, brand RC Choice, condition new, product_type (hoofd- > subcategorie), item_group_id bij meerdere varianten.
- **Geen g:shipping in de feed**: verzendkosten en transporttijd staan in Merchant Center (accountniveau). Een prijs in de feed zou die per product overschrijven.
- **Levertijd op één plek**: `src/lib/util/levering.ts` (verwerking 1 werkdag + transport 1–3 werkdagen = "2 tot 4 werkdagen", cut-off nog leeg). De site-tekst komt daaruit, en de feed zet `g:min_handling_time`/`g:max_handling_time` uit dezelfde config. Komt er een cut-off van E-Freight ("voor X uur besteld, morgen in huis"): `cutoff` en `verwerking` hier aanpassen, en in Merchant Center Transit time en Order cutoff time gelijkzetten.
- Indexering uit: lege feed. Ophalen bij Medusa mislukt: **503** (geen lege feed; Merchant Center houdt dan de vorige versie).
- Header `X-Robots-Tag: noindex`, cache 15 minuten.

**Controle:** `node scripts/feed-check.mjs` (feed tegen sitemap, pagina, JSON-LD, zichtbare prijs en hoofdfoto, NL en BE). Uit een preview: `--feed http://localhost:8000`. De smoke-test heeft een stap "Google-feed" (aantal producten gelijk aan de sitemap).

**Verzendgegevens staan op twee plekken:** Medusa (shipping option "Standaard verzending (NL & BE)", `src/lib/util/shipping.ts`) en Merchant Center. Wijzig je kosten, drempel of transporttijd: beide aanpassen (de verwerkingstijd gaat via de feed mee). Nu: € 6,95, gratis vanaf € 20 (incl. btw, na korting), levertijd 2 tot 4 werkdagen, NL en BE. Retour: 14 dagen, retourkosten voor de klant.

**Merchant Center (R, na de merge van de feed-PR):**
1. Account op https://merchants.google.com met het Google-account van de Search Console-property `rcchoice.nl`.
2. Settings → Business info → Edit online store → `https://rcchoice.nl` → Continue; verifiëren via Search Console, daarna claimen.
3. Business info: adres en klantenservice (gelijk aan de contactpagina).
4. Products & store → Shipping and returns → Shipping policies → Add shipping policy, voor Nederland en voor België: EUR, Handling time 1–1 dag, Transit time 1–3 dagen (samen 2–4 werkdagen), Flat rate fee € 6,95, Free shipping over a certain amount € 20.
5. Shipping and returns → Return policies → Add return policy: NL en BE, 14 dagen, per post, kosten voor de klant, `https://rcchoice.nl/nl/content/retourneren`.
6. Settings → Data sources → Add product source → Add products from a file → Enter a link to your file: `google-nl.xml` (Nederland, Nederlands) en `google-be.xml` (België, Nederlands), elke 24 uur.
7. Products → Automations: automatische updates aan laten.

## L. Oude Shopify-URL's (301)

rcchoice.nl draaide eerder op Shopify. Google crawlt nog paden als `/products/<oude-handle>`, `/collections/…`, `/pages/…` en `/policies/…`; die gaven via de landredirect (307) een 404.

- **Waar:** `src/lib/seo/shopify-redirects.ts`, aangeroepen bovenaan `src/middleware.ts`. Eén 301 rechtstreeks naar de eindpagina in de NL-shop, query weg, geen keten.
- **Producten:** 49 oude handles in `OLD_PRODUCTS` (26 naar het huidige product, match op type, specificatie en EAN; 23 naar de best passende categorie omdat het product weg is of de lengte onbekend is). Onbekende oude handle: categorie op trefwoord, anders `/nl/store`. Nooit de homepage.
- **Overig:** `/collections/*` naar categorie of winkel, `/pages/*` en `/policies/*` naar de klantenservicepagina's, `/account*` naar `/nl/account`, `/cart` en `/checkouts/*` naar `/nl/cart`, `/blogs/*` naar de categorie van het kabeltype. De huidige `/checkout` blijft ongemoeid.
- **Lijst:** `docs/seo/shopify-oude-urls.txt` (Search Console + Wayback Machine). Nieuwe 404 in Search Console: pad toevoegen, zo nodig een regel in `OLD_PRODUCTS`, test draaien.
- **Controle:** `node scripts/shopify-redirect-check.mjs --shop https://rcchoice.nl` (elk pad 301, Location onder /nl/ zonder query, bestemming 200).

## M. Google-tag, Consent Mode v2 en cookiebanner (PR, akkoord R 21-12 na demo)

- **Aan/uit:** alleen actief als `NEXT_PUBLIC_GA_ID` (Build Variable, Production) een geldig GA4-ID is: `G-NVK7MCYD1W` (property "rcchoice.nl"). Leeg = geen banner, geen script, site ongewijzigd. Terugdraaien: variabele leegmaken → Redeploy.
- **Werking (basic consent mode):** zonder keuze laadt er géén Google-script en gaat er niets naar Google. Een inline-script zet alle vier de signalen (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`) op denied. Na "Alles accepteren" of een eigen keuze laadt `gtag.js` met de gekozen signalen.
- **Banner:** "Alles accepteren" en "Alleen noodzakelijk" even groot, "Instellingen" met losse vinkjes voor Analyse en Marketing (niets vooraf aangevinkt). Keuze in `localStorage` `rc-consent`, 1 jaar geldig; versie ophogen = iedereen krijgt de vraag opnieuw. Footer: "Cookie-instellingen" opent de banner opnieuw.
- **Metingen:** `page_view` bij elke route (ook zonder herladen), `purchase` op de bedankpagina (ordernummer, bedrag incl. btw, EUR, artikelen met EAN), één keer per order. In Google Ads is "rcchoice.nl (web) purchase" uit GA4 geïmporteerd: die conversie loopt via dit event.
- **Code:** `src/lib/analytics/` (pure logica + tests), `src/modules/analytics/` (tag, banner, link, purchase), CSP in `src/lib/security-headers.js`, privacybeleid in `src/lib/content/pages.ts`.
- **Na de merge (R):** Coolify → rc-storefront → Environment Variables → `NEXT_PUBLIC_GA_ID` = `G-NVK7MCYD1W` (Build Variable aan) → Save → Redeploy. Daarna: GA4 → Rapporten → Realtime toont je eigen bezoek na "Alles accepteren".
- **Live sinds 21-12:** meet-ID in Coolify gezet (Production, build) en geredeployed, met akkoord van R. Gecontroleerd op rcchoice.nl: banner zichtbaar; vóór een keuze geen Google-script, geen Google-verzoek en geen `_ga`-cookie; na "Alles accepteren" `page_view` in GA4 Realtime. Het `purchase`-event is nog niet in de browser getest (vraagt een echte bestelling).
- **CSP-aanvulling 21-12:** `https://analytics.google.com` (zonder subdomein) aan `connect-src` en `https://www.google.be` aan `img-src` toegevoegd. Zonder de eerste blokkeerde de browser het eerste meetverzoek; de tag viel terug op `www.google.com`, dus de meting kwam wel aan.

## N. Gratis zichtbaarheid: SEO-content en kennisbank (gestart 21-12)

- Plan: `docs/seo/zichtbaarheid-plan.md` (Search Console-stand, wat andere kabelshops doen, kansenlijst, categoriestructuur, top 10 koopgidsen).
- Sjabloon categoriepagina: `docs/seo/categorie-sjabloon.md`. Proefpagina: Netwerkkabels (intro, uitleg, tabel, FAQ, `FAQPage` + `BreadcrumbList`), NL en BE.
- Teksten: `src/lib/content/categories.ts`. Specificaties alleen uit de productdata; test in `categories.test.ts`.
- Meetmoment: 4 weken na livegang van de proefpagina de zoekopdrachten in Search Console opnieuw uitlezen.
- **Bing Webmaster Tools (21-12):** `https://rcchoice.nl/` geïmporteerd uit Search Console (account@renardcommerce.com, R gaf zelf de Google-toestemming). Sitemap `https://rcchoice.nl/sitemap.xml` ingediend: status Geslaagd, 60 URL's.
- **Proefpagina live (21-12):** #104 gemerged; `/nl` en `/be/categories/netwerkkabels` tonen tekst, tabel en 6 vragen met `FAQPage` en `BreadcrumbList`.
- **Ronde 2 (PR, akkoord R 21-12 op het plan):** tekst voor CAT8, CAT6, Koppelstukken, DisplayPort en Mini DisplayPort, plus twee nieuwe categorieën in Medusa: **Platte netwerkkabels** (`platte-netwerkkabels`, onder Netwerkkabels) en **DisplayPort naar HDMI** (`displayport-naar-hdmi`, onder DisplayPort). Teksten in `src/lib/content/category-texts.ts`. **Aangemaakt in de Medusa-admin op 21-12 (akkoord R):** Platte netwerkkabels met 44 producten (alle platte CAT6, CAT7 en CAT8; 5 bestelbaar) en DisplayPort naar HDMI met 17 producten (titel begint met "DisplayPort naar HDMI"; geen Mini DisplayPort, geen HDMI naar DisplayPort; 5 bestelbaar). De producten houden hun bestaande categorieën; prijzen, voorraad en productteksten zijn niet gewijzigd (voor en na vergeleken via de store-API). De categorieën staan sindsdien live zonder tekst; de tekst komt met deze PR. De sitemap groeit daardoor van 60 naar 64 URL's. De store-API geeft maar één ouder terug: `withAncestors` (`src/lib/util/category-parents.ts`) vult het kruimelpad aan voor categorieën op het derde niveau.
- **Kennisbank:** koopgids 1 t/m 3 staan als concept in `src/lib/content/guides.ts` (`/content/welke-netwerkkabel-heb-ik-nodig`, `/content/verschil-cat6-cat7-cat8`, `/content/netwerkkabel-verlengen`). Concept = bereikbaar via de link, maar noindex, niet in de sitemap en nergens gelinkt. Publiceren: `concept: false` na akkoord van R, en de gids linken vanuit de categorie.
- ⏰ **HERINNERING 18-01-2027 (besluit R 21-12):** titels van categoriepagina's wijzigen naar "… kopen | RC Choice" (bijvoorbeeld "Netwerkkabels kopen | RC Choice"). Bewust 4 weken na de proefpagina, zodat in Search Console te zien is wat de tekst deed en wat de titel. Eerst de zoekopdrachten van 21-12 t/m 18-01 uitlezen, dan pas de titel-PR. Tot die datum niets aan de titels doen.
