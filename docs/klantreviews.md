# Google Klantreviews

**Stand 26-12-2026: live op `/nl`, `/be`, `/fr`, `/en` en `/de`.** Renard gaf akkoord op de privacytekst in NL, FR en EN, en later die dag ook in het Duits. De overeenkomst in Merchant Center was al ondertekend op 23-10-2024.

## Uitkomst van het onderzoek
| Vraag | Antwoord | Bron |
|---|---|---|
| Beschikbaar in Nederland en België? | Ja, beide staan in de landenlijst | [Richtlijnen](https://support.google.com/merchants/answer/14629803) |
| Kosten | Niet bevestigd: op de gelezen pagina's ben ik er niets over tegengekomen. Kijk ernaar bij het accepteren | idem |
| Wat is verplicht? | De vraag op elke bevestigingspagina, aan alle klanten, op telefoon en desktop | [Opt-in](https://support.google.com/merchants/answer/14629305) |
| Badge met sterren | Niet verplicht; niet gebouwd | [Badge](https://support.google.com/merchants/answer/7105655) |
| Wat vraagt Google in de privacytekst? | Dat derden cookies kunnen plaatsen, hoe je cookies beheert, en dat Google bestelgegevens kan ontvangen | [Nederlandse voorwaarden, 2.4](https://www.google.com/shopping/customerreviews/static/tos/nl/1_01_tos.html) |
| Rol van Google | Google en de shop zijn elk zelf verantwoordelijk voor de gegevens | idem |

## Zo werkt het
1. Na een bestelling staat er op de bevestigingspagina een blok met uitleg en een knop.
2. Zonder klik laadt er niets van Google. Getest: 0 verzoeken vóór de klik.
3. Na de klik opent het venster van Google. Dat krijgt meteen het ordernummer en ons accountnummer. Daarna vraagt Google zelf of de klant meedoet.
4. Doet de klant mee, dan mailt Google na de verwachte leverdatum.

Google krijgt alleen de vijf verplichte velden: accountnummer, ordernummer, e-mailadres, bezorgland en verwachte leverdatum (besteldag plus 4 werkdagen). Geen naam, adres of producten. Feestdagen tellen niet mee in de berekening.

**Onzeker:** Google schrijft dat de vraag aan alle klanten getoond moet worden. Wij tonen ons blok aan iedereen, maar het venster van Google pas na een klik. Google zegt nergens of dat mag. Zonder die klik zou er bij elke bestelling iets naar Google gaan, ook als de klant cookies heeft geweigerd. Daarom is dit de voorzichtige keuze.

Code: `src/lib/reviews.ts`, `src/modules/order/components/review-opt-in`, `src/lib/security-headers.js` (Google mag alleen op de bevestigingspagina een venster laden).

## Privacytekst (akkoord Renard 26-12-2026)
Zes plekken in `src/lib/content/pages.ts`, `fr/pages.ts`, `en/pages.ts` en `de/pages.ts`.

### Nederlands
| Plek | Nieuw |
|---|---|
| Welke gegevens, regel Google Analytics | … Je naam, adres en e-mailadres sturen we **voor deze metingen** niet naar Google |
| Welke gegevens, extra regel | Alleen als je na je bestelling zelf op de knop voor Google Klantreviews klikt: je e-mailadres, ordernummer, bezorgland en verwachte leverdatum |
| Waarvoor, extra regel | Google na de bezorging naar je ervaring laten vragen (Google Klantreviews) – alleen met je toestemming |
| Met wie, extra regel | Google Ireland Ltd. (Ierland), voor Google Klantreviews: alleen als je na je bestelling zelf op de knop klikt. Google is zelf verantwoordelijk voor wat het met deze gegevens doet; zie het privacybeleid van Google (policies.google.com/privacy) |
| Cookies, eerste alinea | … zonder toestemming laden we geen Google-script en gaat er niets naar Google, **behalve als je na je bestelling zelf op de knop voor Google Klantreviews klikt** |
| Cookies, extra regel | Cookies van Google in het venster van Google Klantreviews: alleen als je op de knop klikt. Google kan ze plaatsen en uitlezen; je beheert of verwijdert ze in je browser |

### Frans
| Plek | Nieuw |
|---|---|
| Données traitées, Google Analytics | … **Pour ces mesures,** nous n'envoyons pas votre nom, votre adresse ni votre adresse e-mail à Google |
| Données traitées, ligne ajoutée | Uniquement si, après votre commande, vous cliquez vous-même sur le bouton Google Avis clients : votre adresse e-mail, votre numéro de commande, le pays de livraison et la date de livraison prévue |
| Finalités, ligne ajoutée | Permettre à Google de vous demander votre avis après la livraison (Google Avis clients) – uniquement avec votre consentement |
| Destinataires, ligne ajoutée | Google Ireland Ltd. (Irlande), pour Google Avis clients : uniquement si vous cliquez vous-même sur le bouton après votre commande. Google est lui-même responsable de l'utilisation de ces données ; voir les règles de confidentialité de Google (policies.google.com/privacy) |
| Cookies, premier paragraphe | … sans consentement, nous ne chargeons aucun script de Google et rien n'est envoyé à Google, **sauf si vous cliquez vous-même sur le bouton Google Avis clients après votre commande** |
| Cookies, ligne ajoutée | Cookies de Google dans la fenêtre Google Avis clients : uniquement si vous cliquez sur le bouton. Google peut les placer et les lire ; vous pouvez les gérer ou les supprimer dans votre navigateur |

### Engels
| Plek | Nieuw |
|---|---|
| Data we process, Google Analytics | … **For these measurements** we do not send your name, address or email address to Google |
| Data we process, added line | Only if you click the Google Customer Reviews button yourself after ordering: your email address, order number, delivery country and expected delivery date |
| Purposes, added line | Letting Google ask about your experience after delivery (Google Customer Reviews) – only with your consent |
| Who we share with, added line | Google Ireland Ltd. (Ireland), for Google Customer Reviews: only if you click the button yourself after ordering. Google is itself responsible for what it does with this data; see Google's privacy policy (policies.google.com/privacy) |
| Cookies, first paragraph | … without consent we do not load any Google script and nothing is sent to Google, **unless you click the Google Customer Reviews button yourself after ordering** |
| Cookies, added line | Google cookies in the Google Customer Reviews window: only if you click the button. Google can place and read them; you can manage or delete them in your browser |

### Duits
Google noemt het programma in het Duits "Google Kundenrezensionen".

| Plek | Nieuw |
|---|---|
| Welche Daten, Google Analytics | … übermitteln wir **für diese Messungen** nicht an Google |
| Welche Daten, neue Zeile | Nur wenn Sie nach Ihrer Bestellung selbst auf die Schaltfläche für Google Kundenrezensionen klicken: Ihre E-Mail-Adresse, Bestellnummer, das Lieferland und das voraussichtliche Lieferdatum |
| Zwecke, neue Zeile | Google nach der Lieferung nach Ihren Erfahrungen fragen lassen (Google Kundenrezensionen) – nur mit Ihrer Einwilligung |
| An wen, neue Zeile | Google Ireland Ltd. (Irland), für Google Kundenrezensionen: nur wenn Sie nach Ihrer Bestellung selbst auf die Schaltfläche klicken. Google ist selbst dafür verantwortlich, was es mit diesen Daten macht; siehe die Datenschutzerklärung von Google (policies.google.com/privacy) |
| Cookies, erster Absatz | … wird nichts an Google übermittelt, **es sei denn, Sie klicken nach Ihrer Bestellung selbst auf die Schaltfläche für Google Kundenrezensionen** |
| Cookies, neue Zeile | Cookies von Google im Fenster von Google Kundenrezensionen: nur wenn Sie auf die Schaltfläche klicken. Google kann sie setzen und auslesen; Sie können sie in Ihrem Browser verwalten oder löschen |

## Nog te doen
- **R en C:** bij de testorder (`testorder.md`) kijken of het venster van Google opent en in de goede taal staat.

**Terug:** `REVIEWS_LIVE` op `false` en de privacytekst terugzetten, samen.
