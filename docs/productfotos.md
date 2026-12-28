# Productfoto's: audit en voorstel

**Stand 29-12-2026.** Alleen gekeken. Er is niets vervangen in Medusa, op `cdn.rcchoice.nl` of bij bol; dat mag pas na een ja van R (productdata).

## Uitkomst
- 166 producten delen samen 65 fotosets, met 516 unieke foto's. Alle foto's zijn 2000 x 2000.
- **36 van de 65 sets hebben minstens één fout.** Dat raakt 122 van de 166 producten, en 11 van de 14 bestelbare. Het gaat om 83 van de 516 foto's.
- **De webshop snijdt niets bij.** Live gemeten op 390, 768 en 1440 pixels breed: 566 foto's in beeld, 0 bijgesneden, 0 onscherp geladen. Er was geen fix nodig.
- De fouten zitten in de foto's zelf en komen uit het sjabloon. Product Studio v3 snijdt voor foto 2, 3 en 7 alleen de bovenste 46% uit de productfoto, waardoor stekkers doormidden gaan. Het oudere sjabloon zet het product op een vaste plek, ook als de tekst daar staat.
- Kabels die midden in beeld recht ophouden, tellen we niet als fout. Ze komen veel voor.

Beoordeeld door AI: de 10 bestelbare sets door C zelf, de andere 55 door drie hulpjes; de opvallendste vondsten heeft C nagekeken.

## Tekst op de foto past niet bij de titel (nu niet bestelbaar)
R beslist wat klopt: de titel of de foto.

| Set | Wat |
|---|---|
| 8721042980984 | Titel: DP Male naar HDMI Female. Foto: HDMI-stekker en DisplayPort-poort |
| 8721042980557 | Titel: 16K 120Hz. Foto 8: 16K @ 30Hz, en 120Hz alleen bij 8K |
| 8721042981059 | Titel: 16K 60Hz. Foto 8: 16K@30Hz en ook "Tot 16K 60Hz" |
| 8721042980588 | Titel: verlengkabel. Foto's 7 en 8: male-naar-male aansluitkabel. Foto 4 staat in spiegelbeeld |
| 8721042980878 | Titel: HDMI Male. Foto 2: "Via een aparte HDMI-kabel" |
| 8720648987861 | Titel: 5Gbps. Foto 2: 4800 Mbps |
| 8721042980168, 8721042980175, 8721042980892 | Titel: USB 2.0, maar de stekker op de foto is blauw (meestal USB 3.0) |

## Product Studio
- **Gevonden:** v3 staat op Google Drive in `07 TECH/CLAUDE - PIPELINE - RC CHOICE` (Python). Bewerkbare bestanden van de huidige sets zijn er niet, op vijf voorbeelden na.
- **Kan hij opnieuw renderen in vier talen?** Zo niet: vaste Nederlandse koppen, product op vaste plekken, en Python staat niet op de laptop.
- **Nieuw: v4**, lokaal in `C:\TECH\rc-webshop\product-studio` (niet in GitHub). Zelfde lettertype, iconen en merkkleuren. Eén regel feiten per set geeft 8 foto's per taal: `node render.mjs <EAN>`.
- Fotovak en tekstvak staan los van elkaar. Daarna meet een controle elk vak na: product over tekst, afgesneden product, tekst buiten beeld, te kleine tekst. Getest met vier opzettelijke fouten: alle vier gevonden.

## Voorstel: 55 nieuwe sets (29-12-2026)
R keurde de stijl goed. Gemaakt: **de 10 bestelbare sets en 45 overige sets, elk 8 foto's in NL, FR, EN en DE: 1760 foto's.** De controle op overlap en afsnijden geeft 0 fouten, en C heeft van elke set een taal zelf bekeken. Alle sets zijn op 29-12 opnieuw gemaakt, zie "Zelfde product op elke foto". Bekijken: `product-studio/voorbeeld.html`.
- **Bron van de teksten:** alleen de titel en omschrijving in Medusa. Weggelaten zolang R het niet bevestigt: "verguld" en "24K" (staat maar bij één set in Medusa, 8721042980557), MHz bij netwerkkabels en "UTP" bij CAT8.
- **Later op 29-12:** vijf twijfelsets staan ook als voorstel klaar (8721042980878, 8721042980557, 8721042981059, 8721042980991, 8720648987861), want daar past foto 1 bij de titel en zat de fout in een oude tekst. Samen 60 sets, 1920 foto's.
- **Niet gemaakt:** 8721042980168, 8721042980175, 8721042980892, 8721042980984 en 8721042980588. R beslist per product in `product-studio/twijfel-10.html` (maken: `node twijfel.mjs <map>`).

## Besluiten van R op 29-12-2026
- **16K 60Hz (8721042980786 en 8721042980755): CHECK LEVERANCIER.** Niet claimen tot R het bevestigt; de titel in de shop blijft staan. Geen enkele tekst of bestandsnaam van deze foto's noemt nog 16K (`nietClaimen` in `producten.mjs`). C doet hetzelfde bij 8721042980557 en 8721042981059. De opdruk "16K" op het product zelf blijft zichtbaar: het product bewerken we niet.
- **Verguld:** alleen noemen waar R het bevestigt; dat is nu nergens. In de nieuwe foto's staat het niet. Alle 166 producten en 920 live pagina's nagekeken: alleen nog in de omschrijving van de DisplayPort naar DisplayPort 16K 120Hz (1, 2 en 3 meter), als "Vergulde connectoren - stevige aansluiting en stabiele signaaloverdracht." Voorstel in Medusa: die regel wordt "Stevige aansluiting en stabiele signaaloverdracht." Wacht op ja van R. In oude live foto's staat het ook; dat verdwijnt als de nieuwe sets live gaan.

## Zelfde product op elke foto (29-12-2026)
R zag dat sommige voorstelsets foto's van een ander product bevatten. Dat klopte: C had tweede foto's goedgekeurd omdat de stekker hetzelfde was, zonder op logo, opdruk en behuizing te letten.
- **Regel van R:** per set alleen foto's van exact dit product. Twijfel = niet gebruiken. Het product nooit bewerken of verzinnen; draaien en een andere uitsnede mag, spiegelen niet.
- **Maatstaf:** foto 1 uit de webshop. Een tweede foto mag alleen als hij met reden in `TWEEDE` staat (`producten.mjs`).
- **Controle:** `render.mjs` weigert een set met een niet goedgekeurde foto (getest met twee opzettelijk foute foto's). `node gelijk.mjs alles` vergelijkt daarna het product op elke gemaakte foto met de goedgekeurde foto. Daarna altijd zelf kijken.
- **Grens:** of foto 1 echt het geleverde product is, kan C niet zien. Negen keer gebruikt de webshop één foto voor twee producten (het negende paar, 8721042980175 en 8721042980878, zit bij de tien twijfelsets); die sets staan op twijfel.

| Set (EAN) | Titel | Oordeel | Reden |
|---|---|---|---|
| 8721042980441 (bestelbaar) | Internetkabel - CAT8 Ethernet Netwerk tot 40Gbps - RJ45 Platte UTP Kabel - Zwart | OK | Alleen dit product. Twee echte foto's. |
| 8721042980045 (bestelbaar) | Internetkabel - CAT8 Ethernet Netwerk tot 40Gbps - RJ45 Ronde UTP Kabel - Zwart | OK | Alleen dit product. Twee echte foto's. |
| 8720648987403 (bestelbaar) | Internetkabel - CAT6 Ethernet Netwerk tot 1000Mbps - RJ45 Platte UTP Kabel - Zwart | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987120 (bestelbaar) | DisplayPort naar HDMI Kabel - 4K 30Hz - DP Male naar HDMI Male | Twijfel | De webshop gebruikt dezelfde foto ook voor 8720648987823. Andere hoofdfoto: nu dezelfde als foto 1 in de webshop. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987823 (bestelbaar) | DisplayPort naar HDMI Kabel - 4K 60Hz - DP Male naar HDMI Male | Twijfel | De webshop gebruikt dezelfde foto ook voor 8720648987120. Foto van de opgerolde kabel eruit: niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987786 (bestelbaar) | Mini DisplayPort naar HDMI Adapter Kabel - 4K 30Hz - Mini DP Male naar HDMI Female | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987281 (bestelbaar) | Internet Kabel Koppelstuk - 1 naar 2 - RJ45 naar RJ45 - Verlengstuk - 2 Stuks | Aangepast | Detailfoto met maten eruit: geen logo op het blokje. Ook de maten 42 × 35 × 21 mm zijn weg, want die staan niet in de productgegevens. Twee echte foto's. |
| 8720648987946 (bestelbaar) | DisplayPort naar HDMI Adapter - 4K 60Hz - DP Male naar HDMI Female - Compact | Twijfel | De webshop gebruikt dezelfde foto ook voor 8720648987007. Tweede foto eruit: andere opdruk (4K Ultra HD) en een klem op de stekker. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987014 (bestelbaar) | DisplayPort naar HDMI Adapter Kabel - 4K 30Hz - DP Male naar HDMI Female | Twijfel | De webshop gebruikt dezelfde foto ook voor 8720648987953. Twee andere foto's eruit: niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987908 (bestelbaar) | DisplayPort naar VGA Adapter Kabel - Full HD 60Hz - DP Male naar VGA Female | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980557 | DisplayPort naar DisplayPort Kabel - 16K 120Hz - Sterk en Flexibel Nylon | Twijfel | Titel: 16K 120Hz. Foto: Oude foto 8 zegt: 16K op 30Hz. Voorstel staat klaar. |
| 8721042980335 | DisplayPort naar HDMI Kabel - 8K 60Hz - Sterk en Flexibel Nylon | Aangepast | Tweede foto eruit: wel hetzelfde product, maar er bleef oude tekst in beeld. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980366 | DisplayPort naar HDMI Kabel - 4K 120Hz - Sterk en Flexibel Nylon | OK | Alleen dit product. Twee echte foto's. |
| 8721042980168 | USB 2.0 naar HDMI Adapter Kabel - Full HD 60Hz - USB Male naar HDMI Female - Compact | Twijfel | Titel: USB 2.0. Foto: Blauwe USB-stekker. Dat is meestal USB 3.0. Niet gemaakt. |
| 8720648987960 | Internetkabel - CAT7 Ethernet Netwerk tot 10Gbps - RJ45 Platte UTP Kabel - Zwart | Aangepast | Andere hoofdfoto: nu dezelfde als foto 1 in de webshop. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987861 | USB 3.0 Verlengkabel - 5Gbps - USB Male naar USB Female | Twijfel | Titel: 5 Gbps. Foto: Oude foto 2 zegt: 4800 Mbps. Oude foto 4 staat in spiegelbeeld. Voorstel staat klaar. |
| 8721042980397 | USB 3.0 Verlengkabel - 5Gbps - Sterk en Flexibel Nylon Kabel | Aangepast | Andere hoofdfoto: nu dezelfde als foto 1 in de webshop. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987793 | Mini DisplayPort naar HDMI Kabel - 4K 30Hz - Mini DP Male naar HDMI Male | Twijfel | De webshop gebruikt dezelfde foto ook voor 8721042981226. Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987717 | USB C naar DisplayPort Kabel - 4K 60Hz - USB-C Male naar DP Male | Twijfel | De webshop gebruikt dezelfde foto ook voor 8721042981240. Tweede foto eruit: andere DisplayPort-stekker. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987885 | USB 3.0 naar HDMI Adapter Kabel - Full HD 60Hz - USB Male naar HDMI Female | Twijfel | De webshop gebruikt dezelfde foto ook voor 8721042980892. Andere hoofdfoto: nu dezelfde als foto 1 in de webshop. De oude foto toonde een ander model. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987700 | USB C naar DisplayPort Adapter Kabel - 4K 60Hz - USB-C Male naar DP Female | Aangepast | Andere hoofdfoto: nu dezelfde als foto 1 in de webshop. De oude foto toonde een ander model. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980175 | USB 2.0 naar HDMI Kabel - Full HD 60Hz - USB Male naar HDMI Male | Twijfel | Titel: USB 2.0. Foto: Blauwe USB-stekker. Dat is meestal USB 3.0. Niet gemaakt. |
| 8720648987007 | DisplayPort naar HDMI Adapter - 4K 30Hz - DP Male naar HDMI Female - Compact | Twijfel | De webshop gebruikt dezelfde foto ook voor 8720648987946. Tweede foto eruit: ander model. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987731 | USB C naar HDMI Kabel - 4K 30Hz - USB-C Male naar HDMI Male | Twijfel | De webshop gebruikt dezelfde foto ook voor 8721042981196. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987274 | Internet Kabel Koppelstuk - 1 naar 1 - RJ45 naar RJ45 - Verlengstuk - 2 Stuks | Aangepast | Tweede foto eruit: getekend blokje met een andere vorm. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987854 | HDMI naar DisplayPort Kabel - 4K 60Hz - USB Voeding - Actieve Kabel | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980649 | Internetkabel - CAT6 Ethernet Netwerk tot 1000Mbps - RJ45 Platte UTP Kabel - Wit | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987953 | DisplayPort naar HDMI Adapter Kabel - 4K 60Hz - DP Male naar HDMI Female | Twijfel | De webshop gebruikt dezelfde foto ook voor 8720648987014. Hier staat nu de foto uit de eigen map. Tweede foto eruit: niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980588 | USB 3.0 Verlengkabel - 5Gbps - USB Male naar USB Male | Twijfel | Titel: Verlengkabel, male naar male. Foto: Twee stekkers. Dat is een aansluitkabel; een verlengkabel heeft aan één kant een poort. Niet gemaakt. |
| 8720648987847 | HDMI naar DisplayPort Adapter Kabel - 4K 60Hz - USB Voeding - Actieve Adapter | Aangepast | Andere hoofdfoto: nu dezelfde als foto 1 in de webshop. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987915 | HDMI naar VGA Adapter Kabel - Full HD 60Hz - HDMI Male naar VGA Female | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8720648987724 | USB C naar HDMI Adapter Kabel - 4K 30Hz - USB-C Male naar HDMI Female | Aangepast | Andere hoofdfoto: nu dezelfde als foto 1 in de webshop. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980892 | USB 2.0 naar HDMI Adapter Kabel - Full HD 60Hz - USB Male naar HDMI Female | Twijfel | Titel: USB 2.0. Foto: Blauwe USB-stekker. Dat is meestal USB 3.0. Niet gemaakt. |
| 8721042980823 | USB C naar HDMI Adapter Kabel - 4K 60Hz - Sterk en Flexibel Nylon | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980885 | USB 3.0 naar HDMI Adapter Kabel - Full HD 60Hz - USB Male naar HDMI Female - Compact | Twijfel | De webshop gebruikt dezelfde foto ook voor 8721042980168. Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980878 | USB 3.0 naar HDMI Kabel - Full HD 60Hz - USB Male naar HDMI Male | Twijfel | Titel: USB male naar HDMI male. Foto: HDMI-stekker, dus gelijk aan de titel. Maar de oude foto 2 en de omschrijving zeggen dat je een losse HDMI-kabel nodig hebt. Voorstel staat klaar. |
| 8721042980793 | USB C naar HDMI Kabel - 4K 60Hz - Sterk en Flexibel Nylon | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980786 | USB C naar DisplayPort Adapter Kabel - 16K 60Hz - Sterk en Flexibel Nylon | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. CHECK LEVERANCIER: 16K 60Hz staat in de titel, maar wordt op de foto's niet meer geclaimd. |
| 8721042980953 | DisplayPort naar HDMI Adapter - 4K 60Hz - DP Male naar HDMI Female - Aluminium | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980861 | USB C naar HDMI Adapter Kabel - 8K 60Hz - Sterk en Flexibel Nylon | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980755 | USB C naar DisplayPort Kabel - 16K 60Hz - Sterk en Flexibel Nylon | Aangepast | Tweede foto eruit: DP-logo in plaats van het RC Choice-logo. Eén echte foto, op foto 3 in een andere hoek. CHECK LEVERANCIER: 16K 60Hz staat in de titel, maar wordt op de foto's niet meer geclaimd. |
| 8721042980830 | USB C naar HDMI Kabel - 8K 60Hz - Sterk en Flexibel Nylon | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980915 | HDMI naar HDMI Kabel - 8K 60Hz - Sterk en Flexibel Nylon | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981080 | Mini DisplayPort naar HDMI Adapter Kabel - 4K 60Hz - Sterk en Flexibel Nylon | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980977 | DisplayPort naar HDMI Adapter Kabel - 8K 60Hz - Sterk en Flexibel Nylon | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981059 | Mini DisplayPort naar DisplayPort Kabel - 16K 60Hz - Sterk en Flexibel Nylon | Twijfel | Titel: 16K 60Hz. Foto: Oude foto 8 zegt: 16K op 30Hz. Voorstel staat klaar. |
| 8721042981042 | Mini DisplayPort naar DisplayPort Adapter - 4K 60Hz - Aluminium | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981103 | USB 3.0 naar HDMI Adapter Kabel - Full HD 60Hz - Sterk en Flexibel Nylon | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981097 | USB 3.0 naar Ethernet Adapter Kabel - Gigabit LAN 1000 Mbps - Sterk en Flexibel Nylon | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981004 | USB C naar HDMI Adapter - 4K 60 Hz - USB-C Female naar HDMI Male - Aluminium | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981011 | DisplayPort naar Mini DisplayPort Adapter - 4K 60Hz - Aluminium | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981028 | DisplayPort naar VGA Adapter Kabel - Full HD 60Hz - Sterk en Flexibel Nylon | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981127 | USB C naar HDMI Adapter - 4K 60 Hz - Aluminium - USB-C Female naar HDMI Male | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980991 | HDMI naar USB C Adapter - 4K 60Hz - HDMI Male naar USB-C Female - Aluminium | Twijfel | Titel: Zegt niets over voeding. Foto: Naast de USB-C-poort zit een poort met "5V/1A Power". Voorstel staat klaar. |
| 8721042980960 | DisplayPort naar HDMI Adapter Kabel - 4K 60Hz - Sterk en Flexibel Nylon | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042980984 | HDMI naar DisplayPort Adapter - 4K 60Hz - DP Male naar HDMI Female - Aluminium | Twijfel | Titel: Zegt twee dingen: "HDMI naar DisplayPort" en "DP Male naar HDMI Female". Foto: HDMI-stekker en DisplayPort-poort. Dat past bij "HDMI naar DisplayPort", niet bij "DP Male naar HDMI Female". Niet gemaakt. |
| 8721042981035 | HDMI naar DisplayPort Kabel - 4K 60Hz - USB Voeding - Actieve Nylon Kabel | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981110 | USB C naar DisplayPort Adapter - 4K 60Hz - Aluminium - USB-C Female naar DP Male | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981134 | USB C naar DisplayPort Kabel - 8K 60Hz - Sterk en Flexibel Nylon | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981196 | USB C naar HDMI Kabel - 4K 60Hz - USB-C Male naar HDMI Male | Twijfel | De webshop gebruikt dezelfde foto ook voor 8720648987731. Bewerkte kopie van de foto eruit; nu de echte foto zelf gedraaid. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981226 | Mini DisplayPort naar HDMI Kabel - 4K 60Hz - Mini DP Male naar HDMI Male | Twijfel | De webshop gebruikt dezelfde foto ook voor 8720648987793. Bewerkte kopie van de foto eruit; nu de echte foto zelf gedraaid. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981264 | USB-C en USB A naar USB B Printerkabel - USB 2.0 - Sterk en Flexibel Nylon | OK | Alleen dit product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981332 | Mini HDMI naar HDMI Kabel - 4K 60Hz - Sterk en Flexibel Nylon | Aangepast | Tweede foto eruit: geen RC Choice-logo, dus niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981301 | Micro HDMI naar HDMI Kabel - 4K 60Hz - Sterk en Flexibel Nylon | Aangepast | Foto van de opgerolde kabel eruit: niet zeker hetzelfde product. Eén echte foto, op foto 3 in een andere hoek. |
| 8721042981240 | USB C naar DisplayPort Kabel - 4K 30Hz - USB-C Male naar DP Male | Twijfel | De webshop gebruikt dezelfde foto ook voor 8720648987717. Bewerkte kopie van de foto eruit; nu de echte foto zelf gedraaid. Eén echte foto, op foto 3 in een andere hoek. |

## Scherm op foto 4 (29-12-2026)
R keurde de stijl goed en wilde een gevuld scherm. De 45 sets met beeld (HDMI, DisplayPort, VGA, USB naar HDMI) tonen op foto 4 nu een monitor zonder merk.
- **Beeld:** zelf berekend (`scherm.mjs`), dus geen film-, merk- of stockbeeld. Op verzoek van R overal hetzelfde scherm (bergen), even groot en op dezelfde plek.
- **Product:** los op de achtergrondkleur, zonder wit vlak. Kabels lopen door tot de rand van de foto of achter het onderste kaartje; bij 7 kabelsets is de foto daarvoor gedraaid.
- **Label:** gelijk aan de resolutie en Hz in de titel in Medusa (`titels.json`). Wijkt het af, dan weigert `render.mjs` de set (getest: 4K op een Full HD-adapter werd geweigerd).
- **16K:** het scherm heeft daar geen label, zie "Besluiten van R".
- Het product zelf is niet gewijzigd. Netwerkkabels, koppelstukken, USB-verlengkabel, printerkabel en netwerkadapter hebben geen scherm.

## Opslag
- **Bron:** laptop, `C:\TECH\rc-webshop\product-studio` (handleiding: `LEES-MIJ.md`).
- **Archief:** Drive `RC CHOICE/Productafbeeldingen/<EAN van de set>/<NL|FR|EN|DE>`.
- **Live:** `rc-assets`, alleen na een ja van R.

## Volgende stappen
1. R beslist over de twijfelsets (tabel hierboven) en keurt de rest goed.
2. Na ja van R: foto's in nieuwe mappen op `cdn.rcchoice.nl`, de oude blijven staan. De shop toont per taal de juiste set. Terug kan met één wijziging.
3. Daarna de feeds van Google. Bol valt hierbuiten en vraagt een apart besluit.

## Alle sets
| Set (EAN) | Producten | Titel | Oordeel | Fout |
|---|---|---|---|---|
| 8720648987403 (bestelbaar) | 11 | Internetkabel - CAT6 Ethernet Netwerk tot 1000Mbps - RJ45 Platte UTP Kabel - Zwart | Fout | foto 2, 3: tekst of label afgesneden; foto 3, 4, 6, 7: stekker afgesneden |
| 8721042980441 (bestelbaar) | 11 | Internetkabel - CAT8 Ethernet Netwerk tot 40Gbps - RJ45 Platte UTP Kabel - Zwart | Fout | foto 2, 3: tekst of label afgesneden; foto 3: stekker afgesneden; foto 4: kaartje of lijn over product |
| 8721042980045 (bestelbaar) | 11 | Internetkabel - CAT8 Ethernet Netwerk tot 40Gbps - RJ45 Ronde UTP Kabel - Zwart | Fout | foto 3: tekst of label afgesneden; foto 7: kaartje of lijn over product |
| 8720648987120 (bestelbaar) | 2 | DisplayPort naar HDMI Kabel - 4K 30Hz - DP Male naar HDMI Male | Fout | foto 2: product of pictogram over tekst; foto 3: kaartje of lijn over product |
| 8720648987823 (bestelbaar) | 2 | DisplayPort naar HDMI Kabel - 4K 60Hz - DP Male naar HDMI Male | Fout | foto 2: product of pictogram over tekst; foto 3: kaartje of lijn over product |
| 8720648987014 (bestelbaar) | 1 | DisplayPort naar HDMI Adapter Kabel - 4K 30Hz - DP Male naar HDMI Female | Fout | foto 7: product of pictogram over tekst; foto 7: kaartje of lijn over product |
| 8720648987946 (bestelbaar) | 1 | DisplayPort naar HDMI Adapter - 4K 60Hz - DP Male naar HDMI Female - Compact | Fout | foto 3: kaartje of lijn over product |
| 8720648987786 (bestelbaar) | 1 | Mini DisplayPort naar HDMI Adapter Kabel - 4K 30Hz - Mini DP Male naar HDMI Female | OK | - |
| 8720648987281 (bestelbaar) | 1 | Internet Kabel Koppelstuk - 1 naar 2 - RJ45 naar RJ45 - Verlengstuk - 2 Stuks | OK | - |
| 8720648987908 (bestelbaar) | 1 | DisplayPort naar VGA Adapter Kabel - Full HD 60Hz - DP Male naar VGA Female | OK | - |
| 8721042980649 | 11 | Internetkabel - CAT6 Ethernet Netwerk tot 1000Mbps - RJ45 Platte UTP Kabel - Wit | Fout | foto 2, 3: tekst of label afgesneden; foto 3, 4, 6, 7: stekker afgesneden; foto 7: kaartje of lijn over product |
| 8721042980557 | 3 | DisplayPort naar DisplayPort Kabel - 16K 120Hz - Sterk en Flexibel Nylon | Fout | foto 1: kaartje of lijn over product; foto 2, 3: stekker afgesneden; foto 4: product of pictogram over tekst; foto 8: tekst klopt niet |
| 8721042980984 | 1 | HDMI naar DisplayPort Adapter - 4K 60Hz - DP Male naar HDMI Female - Aluminium | Fout | foto 3, 8: tekst klopt niet; foto 4: product of pictogram over tekst; foto 4, 6: logo korrelig |
| 8720648987960 | 11 | Internetkabel - CAT7 Ethernet Netwerk tot 10Gbps - RJ45 Platte UTP Kabel - Zwart | Fout | foto 2, 3: tekst of label afgesneden; foto 4, 6: stekker afgesneden |
| 8721042980588 | 6 | USB 3.0 Verlengkabel - 5Gbps - USB Male naar USB Male | Fout | foto 4, 7, 8: tekst klopt niet; foto 4: stekker afgesneden |
| 8721042980878 | 2 | USB 3.0 naar HDMI Kabel - Full HD 60Hz - USB Male naar HDMI Male | Fout | foto 2, 3, 7: stekker afgesneden; foto 2: tekst klopt niet |
| 8721042980755 | 3 | USB C naar DisplayPort Kabel - 16K 60Hz - Sterk en Flexibel Nylon | Fout | foto 2: product of pictogram over tekst; foto 2, 3, 7: stekker afgesneden |
| 8721042981059 | 3 | Mini DisplayPort naar DisplayPort Kabel - 16K 60Hz - Sterk en Flexibel Nylon | Fout | foto 2, 3, 7: stekker afgesneden; foto 8: tekst klopt niet |
| 8721042981042 | 1 | Mini DisplayPort naar DisplayPort Adapter - 4K 60Hz - Aluminium | Fout | foto 2, 3, 7: stekker afgesneden; foto 4: logo korrelig |
| 8721042981332 | 3 | Mini HDMI naar HDMI Kabel - 4K 60Hz - Sterk en Flexibel Nylon | Fout | foto 2, 3, 7: stekker afgesneden; foto 3: tekst of label afgesneden |
| 8721042981301 | 3 | Micro HDMI naar HDMI Kabel - 4K 60Hz - Sterk en Flexibel Nylon | Fout | foto 2, 3, 7: stekker afgesneden; foto 3: tekst of label afgesneden |
| 8721042980960 | 1 | DisplayPort naar HDMI Adapter Kabel - 4K 60Hz - Sterk en Flexibel Nylon | Fout | foto 2: tekst of label afgesneden; foto 3: kaartje of lijn over product; foto 7: product of pictogram over tekst |
| 8721042981264 | 4 | USB-C en USB A naar USB B Printerkabel - USB 2.0 - Sterk en Flexibel Nylon | Fout | foto 2, 3, 7: stekker afgesneden |
| 8721042980335 | 3 | DisplayPort naar HDMI Kabel - 8K 60Hz - Sterk en Flexibel Nylon | Fout | foto 2, 3: kaartje of lijn over product |
| 8721042980397 | 6 | USB 3.0 Verlengkabel - 5Gbps - Sterk en Flexibel Nylon Kabel | Fout | foto 3, 7: stekker afgesneden |
| 8720648987007 | 1 | DisplayPort naar HDMI Adapter - 4K 30Hz - DP Male naar HDMI Female - Compact | Fout | foto 3: kaartje of lijn over product; foto 4: product of pictogram over tekst |
| 8720648987953 | 1 | DisplayPort naar HDMI Adapter Kabel - 4K 60Hz - DP Male naar HDMI Female | Fout | foto 7: product of pictogram over tekst; foto 7: kaartje of lijn over product |
| 8721042980953 | 1 | DisplayPort naar HDMI Adapter - 4K 60Hz - DP Male naar HDMI Female - Aluminium | Fout | foto 3: stekker afgesneden; foto 3: kaartje of lijn over product |
| 8721042980977 | 1 | DisplayPort naar HDMI Adapter Kabel - 8K 60Hz - Sterk en Flexibel Nylon | Fout | foto 3: kaartje of lijn over product; foto 7: product of pictogram over tekst |
| 8721042980168 | 1 | USB 2.0 naar HDMI Adapter Kabel - Full HD 60Hz - USB Male naar HDMI Female - Compact | Fout | foto 1: stekkerkleur past niet bij titel |
| 8720648987861 | 6 | USB 3.0 Verlengkabel - 5Gbps - USB Male naar USB Female | Fout | foto 2: tekst klopt niet |
| 8721042980175 | 2 | USB 2.0 naar HDMI Kabel - Full HD 60Hz - USB Male naar HDMI Male | Fout | foto 4: tekst of label afgesneden |
| 8720648987274 | 1 | Internet Kabel Koppelstuk - 1 naar 1 - RJ45 naar RJ45 - Verlengstuk - 2 Stuks | Fout | foto 3: tekst klopt niet |
| 8721042981080 | 1 | Mini DisplayPort naar HDMI Adapter Kabel - 4K 60Hz - Sterk en Flexibel Nylon | Fout | foto 4: logo korrelig |
| 8721042981097 | 1 | USB 3.0 naar Ethernet Adapter Kabel - Gigabit LAN 1000 Mbps - Sterk en Flexibel Nylon | Fout | foto 4: tekst of label afgesneden |
| 8721042981004 | 1 | USB C naar HDMI Adapter - 4K 60 Hz - USB-C Female naar HDMI Male - Aluminium | Fout | foto 4: logo korrelig |
| 8721042981011 | 1 | DisplayPort naar Mini DisplayPort Adapter - 4K 60Hz - Aluminium | Fout | foto 4: logo korrelig |
| 8721042981110 | 1 | USB C naar DisplayPort Adapter - 4K 60Hz - Aluminium - USB-C Female naar DP Male | Fout | foto 4: tekst klopt niet |
| 8721042981134 | 3 | USB C naar DisplayPort Kabel - 8K 60Hz - Sterk en Flexibel Nylon | Fout | foto 4: logo korrelig |
| 8721042980366 | 3 | DisplayPort naar HDMI Kabel - 4K 120Hz - Sterk en Flexibel Nylon | OK | - |
| 8720648987793 | 2 | Mini DisplayPort naar HDMI Kabel - 4K 30Hz - Mini DP Male naar HDMI Male | OK | - |
| 8720648987717 | 2 | USB C naar DisplayPort Kabel - 4K 60Hz - USB-C Male naar DP Male | OK | - |
| 8720648987885 | 1 | USB 3.0 naar HDMI Adapter Kabel - Full HD 60Hz - USB Male naar HDMI Female | OK | - |
| 8720648987700 | 1 | USB C naar DisplayPort Adapter Kabel - 4K 60Hz - USB-C Male naar DP Female | OK | - |
| 8720648987731 | 2 | USB C naar HDMI Kabel - 4K 30Hz - USB-C Male naar HDMI Male | OK | - |
| 8720648987854 | 1 | HDMI naar DisplayPort Kabel - 4K 60Hz - USB Voeding - Actieve Kabel | OK | - |
| 8720648987847 | 1 | HDMI naar DisplayPort Adapter Kabel - 4K 60Hz - USB Voeding - Actieve Adapter | OK | - |
| 8720648987915 | 1 | HDMI naar VGA Adapter Kabel - Full HD 60Hz - HDMI Male naar VGA Female | OK | - |
| 8720648987724 | 1 | USB C naar HDMI Adapter Kabel - 4K 30Hz - USB-C Male naar HDMI Female | OK | - |
| 8721042980892 | 1 | USB 2.0 naar HDMI Adapter Kabel - Full HD 60Hz - USB Male naar HDMI Female | OK | - |
| 8721042980823 | 1 | USB C naar HDMI Adapter Kabel - 4K 60Hz - Sterk en Flexibel Nylon | OK | - |
| 8721042980885 | 1 | USB 3.0 naar HDMI Adapter Kabel - Full HD 60Hz - USB Male naar HDMI Female - Compact | OK | - |
| 8721042980793 | 3 | USB C naar HDMI Kabel - 4K 60Hz - Sterk en Flexibel Nylon | OK | - |
| 8721042980786 | 1 | USB C naar DisplayPort Adapter Kabel - 16K 60Hz - Sterk en Flexibel Nylon | OK | - |
| 8721042980861 | 1 | USB C naar HDMI Adapter Kabel - 8K 60Hz - Sterk en Flexibel Nylon | OK | - |
| 8721042980830 | 3 | USB C naar HDMI Kabel - 8K 60Hz - Sterk en Flexibel Nylon | OK | - |
| 8721042980915 | 4 | HDMI naar HDMI Kabel - 8K 60Hz - Sterk en Flexibel Nylon | OK | - |
| 8721042981103 | 1 | USB 3.0 naar HDMI Adapter Kabel - Full HD 60Hz - Sterk en Flexibel Nylon | OK | - |
| 8721042981028 | 1 | DisplayPort naar VGA Adapter Kabel - Full HD 60Hz - Sterk en Flexibel Nylon | OK | - |
| 8721042981127 | 1 | USB C naar HDMI Adapter - 4K 60 Hz - Aluminium - USB-C Female naar HDMI Male | OK | - |
| 8721042980991 | 1 | HDMI naar USB C Adapter - 4K 60Hz - HDMI Male naar USB-C Female - Aluminium | OK | - |
| 8721042981035 | 1 | HDMI naar DisplayPort Kabel - 4K 60Hz - USB Voeding - Actieve Nylon Kabel | OK | - |
| 8721042981196 | 2 | USB C naar HDMI Kabel - 4K 60Hz - USB-C Male naar HDMI Male | OK | - |
| 8721042981226 | 2 | Mini DisplayPort naar HDMI Kabel - 4K 60Hz - Mini DP Male naar HDMI Male | OK | - |
| 8721042981240 | 2 | USB C naar DisplayPort Kabel - 4K 30Hz - USB-C Male naar DP Male | OK | - |
