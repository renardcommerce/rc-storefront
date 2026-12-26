# Eén echte testorder

**Besluit R 26-12-2026: nu geen testorder.** C gebruikt de controles hieronder bij de eerste echte klantorder.

Doel: bewijzen dat een bestelling van klik tot retour werkt, met echt geld en een echt pakket. Dit sluit punt 18 van de 100-puntenlijst (track & trace) en bevestigt punt 17, 20 en 22.

**Alleen Renard bestelt en betaalt.** C kijkt mee en verandert niets in Mollie, ChannelDock of Medusa.

## Wat het kost
| | Bedrag |
|---|---|
| Kabel (goedkoopste bestelbare, 26-12-2026) | € 11,95 |
| Verzending (onder € 20) | € 6,95 |
| **Je betaalt** | **€ 18,90** |

Stuur je hem terug, dan krijg je € 18,90 terug. Wat je kwijt bent: het retourporto, de kosten van E-Freight voor één pakket en de transactiekosten van Mollie. Die bedragen heb ik niet kunnen controleren.

## Deel 1. Bestellen (R, ongeveer 10 minuten)
Kies een werkdag, liefst 's ochtends: dan kan E-Freight hem snel inpakken. Doe dit op je telefoon, want de meeste klanten doen dat ook.

1. Open `https://rcchoice.nl/nl`. Kies in de cookiebalk **Alles accepteren**. Dan testen we meteen of Google de aankoop telt.
2. Maak een account aan met je eigen e-mailadres, of log in. **Niet als gast bestellen:** track & trace en de retourknop staan in het account.
3. Zoek op `DisplayPort naar VGA` en open **DisplayPort naar VGA Adapter Kabel - Full HD 60Hz** (€ 11,95). Aantal: 1.
4. Klik op **In winkelwagen** en daarna op **Naar afrekenen**. Controleer: € 11,95 + € 6,95 = **€ 18,90**. Klopt het bedrag niet: stoppen en melden.
5. Vul je eigen adres in Nederland in en kies de standaardverzending.
6. Kies **iDEAL** en klik op **Betalen en bestelling plaatsen**. Betaal bij je eigen bank.
7. Je komt terug op de bedankpagina. Noteer het **ordernummer** en meld in de chat: `Testorder #… geplaatst om …`.

## Deel 2. Toewijzen (R, ongeveer 2 minuten)
Binnen een minuut komt er een mail op service@ met "Toewijzen aan E-Freight Forwarding BV: webshoporder #…".

1. Wacht tot C meldt: "één order in ChannelDock, bedrag klopt".
2. Open ChannelDock → **Orders** → zoek `RC-<ordernummer>`.
3. Klik op **Assign to fulfillment center** → **E-Freight Forwarding BV**.

Niet toegewezen? Dan gebeurt er niets en blijft het pakket liggen.

## Deel 3. Ontvangen (R)
1. Je krijgt een verzendmail. Klik op de track & trace-link: hij hoort je pakket bij de vervoerder te tonen.
2. Kijk op `rcchoice.nl` → **Account** → **Bestellingen** → deze order. Daar hoort dezelfde track & trace te staan.
3. Pakket binnen: controleer of het de juiste kabel is en of hij heel is. Maak een foto van het etiket en de verpakking voor jezelf.
4. Meld in de chat: `Testorder binnen, juiste product: ja/nee`.

## Deel 4. Retour (R, ongeveer 10 minuten, pas na ontvangst)
1. **Account** → **Bestellingen** → deze order → **Retour aanmelden**. Vink de kabel aan en kies een reden.
2. Je krijgt een mail met een retournummer en het adres: RC CHOICE Retouren, p/a E-Freight, Vanadiumweg 13, 3812 PX Amersfoort.
3. Print het retourformulier uit je account, stop het in het pakket en verstuur het met track & trace.
4. Meld in de chat: `Retour verstuurd`.
5. Meldt E-Freight dat het pakket binnen is: betaal terug via Medusa → **Orders** → deze order. C geeft op dat moment de klikroute, want die hangt af van hoe de retour binnenkomt. Betaal niet ook nog los terug in Mollie: dan gaat het dubbel.

## Wat C controleert
Alles alleen lezen.

| Moment | Controle | Goed als |
|---|---|---|
| Vooraf | Smoke op alle adressen, voorraad van de kabel, bewaking | Alles groen; voorraad genoteerd (75 op 26-12) |
| Na betalen | **Mollie:** R leest de status voor of zet het scherm klaar in het paneel | Eén betaling van € 18,90, status Betaald |
| | **Medusa:** order en betaling | Eén order, betaald, € 18,90, juiste btw |
| | **Voorraad** in de winkel | Precies 1 lager |
| | **Bevestigingsmail** in Resend | Bezorgd; naam, product, bedrag en adres kloppen; Nederlands |
| | **ChannelDock** | Precies één order `RC-<nummer>`, juiste EAN, 1 stuk, € 18,90, niet *on hold* |
| | **Google (GA4)** | Eén aankoop van de juiste waarde |
| Na toewijzen | **E-Freight** in ChannelDock | Order staat bij E-Freight |
| Na verzenden | **Zending** in ChannelDock en de webhook | Zending met trackingnummer; een label "GEEN VERZENDREGEL" geeft géén mail |
| | **Verzendmail** in Resend | Eén mail, met werkende track & trace-link |
| | **Account** in de shop | Zelfde trackingnummer, status Verzonden, knop Retour aanmelden zichtbaar |
| Na retour | **Retourmail** aan klant en aan service@ | Beide bezorgd, juiste adres |
| Na terugbetalen | **Mollie en Medusa** | Precies één terugbetaling van € 18,90 |
| | **Voorraad** | R en C beslissen samen of de kabel terug in de verkoop gaat; C wijzigt niets zelf |

## Gaat het mis
| Wat je ziet | Doen |
|---|---|
| Betaald, maar geen bedankpagina of mail | **Niet nog eens betalen.** Meld het tijdstip; C zoekt de order op |
| Geen order in ChannelDock na 15 minuten | Meld het. Niet met de hand een order aanmaken: dan gaan er twee pakketten uit |
| Twee orders in ChannelDock | Niets toewijzen, melden |
| *On hold* in ChannelDock | Niet toewijzen, melden: de EAN is dan niet herkend |
| Na 2 werkdagen geen verzendmail | Meld het; C kijkt in de zending en de webhook |

Wil je stoppen vóór het toewijzen: Medusa → **Orders** → order → **Cancel**. Dan gaat het geld terug en verdwijnt de order uit ChannelDock (zo gedaan bij #9). Ná het toewijzen kan dat niet meer vanzelf: dan moet E-Freight het weten.

## Uitkomst
Nog niet gedaan. C vult hier per regel ✅ of ❌ in, met datum en ordernummer. Geen naam, adres, e-mailadres of trackingnummer: deze repo is openbaar.
