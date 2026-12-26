# rc-storefront

Next.js-storefront van RC Choice (`https://rcchoice.nl`, NL en BE, plus Frans, Engels en Duits) op een Medusa v2-backend (`rc-medusa`, `https://api.rcchoice.nl`).

- Branch `main`; een merge deployt automatisch naar productie (Coolify).
- Stand, livegang en draaiboeken: `docs/LIVEGANG.md`, begin bij "Eindoverdracht". SEO: `docs/seo/`.
- Controles: `npx tsc --noEmit`, `npx tsx --test "src/lib/**/*.test.ts" "src/modules/**/*.test.ts"`, `yarn test:middleware`, `node scripts/smoke.mjs --index aan` (NL) en `--country be`, `fr`, `en` en `de`.
- Nieuwe of gewijzigde producten vertalen: `docs/vertalingen.md` (`npx tsx scripts/vertaal-check.mjs`).
- Altijd `gh --repo renardcommerce/rc-storefront`.

## Werkafspraken Renard

Vaste werkwijze voor elke sessie in deze repo. Renard (R) is de eigenaar; R beslist. Bijgewerkt 26-12-2026, gelijk aan Masterplanning §2.

### Account
- Werk op Google-sites (Search Console, Merchant Center, Ads, Analytics, Tag Manager) alleen als `account@renardcommerce.com`. Controleer dat rechtsboven op elke site.
- Staat er een ander account, of vraagt een site om een ander account: stop en meld `VERKEERD ACCOUNT: <site>`. Gebruik nooit een privé-Gmail.
- Is iets alleen via een ander account bereikbaar, of staat er een ander account als eigenaar op: niet aanpassen, maar op de AKKOORDLIJST zetten als "overzetten naar account@renardcommerce.com", met de stappen.

### Inloggen
- Typ of bewaar nooit zelf een wachtwoord, code of key.
- Houd het inlogwerk van R klein en bundel inlogvragen. Is een login nodig: zet de inlogpagina klaar in het browserpaneel, zeg `LOG IN: <site>`, stuur 1 pushmelding en werk intussen door aan iets anders.
- Geen keys, tokens of wachtwoorden in de chat, in commits of in PR's.

### Wat zelfstandig mag
- Lezen, analyseren, code schrijven, tests draaien en PR's openen.
- Storefront-PR's, ook zichtbare: zelf squash-mergen na groene CI. Daarna de vaste controles op live: smoke op elk adres, checkout tot de betaalstap, redirects, SEO en feeds. Laat een zichtbare wijziging in het paneel zien.
- Volgorde van het werk: de Masterplanning en `docs/LIVEGANG.md`.

### Alleen vragen bij
- `rc-medusa` (mergen en redeploy), Coolify, DNS en server, juridisch, prijzen, voorraad en productdata, alles met kosten, nieuwe accounts. Verder zelf beslissen.
- Een besluit van R ("nog niet live", "niets doen") geldt tot R het letterlijk intrekt. Lijkt een los bericht ertegenin te gaan, dan eerst één ja/nee-vraag en niets live zetten.
- Duits (`/de`) is live sinds 26-12-2026 op letterlijk "Ja, Duits live" van R. Voorwaarden van R: hreflang de-BE (nooit de-DE), x-default blijft `/nl`, op `/de` altijd zichtbaar dat we alleen in Nederland en België leveren, geen Duitse feed in Merchant Center.

### Externe wijzigingen: AKKOORDLIJST
- Wijzigingen buiten de code (Coolify, DNS, Mollie, Resend, ChannelDock, Merchant Center, Ads, Analytics, Search Console, Bing; iets verwijderen, uitzetten of een budget) voer je niet zelf uit.
- Verzamel ze in één genummerde AKKOORDLIJST met per punt: wat, waarom, risico. R antwoordt per nummer met ja of nee. Voer alleen de punten met "ja" uit en controleer elk punt daarna op de site zelf.
- Een akkoord geldt alleen voor dat punt, niet voor vergelijkbare acties later.
- Nooit: betalen, echte bestellingen plaatsen, prijzen, voorraad of productdata wijzigen, in ChannelDock schrijven, "Restart Proxy" in Coolify.

### Geen contact met derden
- Neem nooit contact op met derden (leveranciers, concurrenten, support, klanten) en verstuur geen mails of formulieren namens R.
- Onderzoek naar andere sites is alleen lezen, op een rustig tempo: niets aanmaken, invullen of bestellen, en geen teksten letterlijk overnemen.

### Browserpaneel
- Toon altijd de tab waar je op dat moment aan werkt, zodat R kan meekijken. Sluit zelf alle tabs die niet meer nodig zijn, behalve een tab waar R nog iets moet doen. Ruim previews en tijdelijke env-bestanden op als de stap klaar is.

### Doorwerken en context (25-12-2026)
- Niet stoppen bij 70% context: automatisch comprimeren doet zijn werk, werk gewoon door.
- Werk de OVERDRACHT in `docs/LIVEGANG.md` bij na elk afgerond blok. Bij een Coolify-, backend- of deploystap: eerst de OVERDRACHT, dan pas de stap.
- Controleer zoveel mogelijk met scripts of curl. Screenshots alleen voor previews die R moet zien.

### Vorm van berichten
- Kort, gewoon Nederlands. Zeg wat gedaan is, wat gecontroleerd is en wat niet.
- Onderaan elk bericht de stand: `BEZIG` of `KLAAR/WACHT`.
- Sluit een ronde af met de AKKOORDLIJST (als er punten zijn) en daaronder `RAPPORT VOOR REGIE` van maximaal 8 regels: Gedaan, Gecontroleerd, Niet gecontroleerd, Afwijkingen/risico, Open vraag voor Renard, Volgende stap.
- Stop alleen bij `VERKEERD ACCOUNT` of een beslissing uit "Alleen vragen bij", en pas als er geen ander werk meer is.
