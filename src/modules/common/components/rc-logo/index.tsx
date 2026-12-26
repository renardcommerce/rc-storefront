import Image from "next/image"

// Officieel logo (gestapeld), onbewerkt. Licht: zwart; donker: dezelfde vorm
// in wit (alleen de kleur omgezet, alfakanaal identiek). Geen tegel of
// achtergrond. Overal dezelfde maat: 44 px hoog op mobiel, 56 px op desktop.
// Welke van de twee zichtbaar is, regelt globals.css via html[data-mode].
//
// Vaste 3x-bestanden (167x175, alleen verkleind uit het origineel, zelfde
// verhouding) en `unoptimized`: het logo hangt zo niet af van de
// image-optimizer. Daar bleef live de variant w=128 (retina) hangen, waardoor
// het logo op retina-schermen ontbrak. 175 px = 3x de grootste weergave (56 px).
const WIDTH = 167
const HEIGHT = 175
const CLASS = "h-11 w-auto max-w-none shrink-0 object-contain small:h-14"

// Bewust lui laden: de browser haalt dan alleen het zichtbare logo op (het andere staat op display: none).
export default function RcLogo() {
  return (
    <>
      <Image
        src="/rc-choice-logo-3x.png"
        alt="RC Choice"
        width={WIDTH}
        height={HEIGHT}
        loading="lazy"
        unoptimized
        className={`rc-logo-light ${CLASS}`}
        data-testid="logo-light"
      />
      <Image
        src="/rc-choice-logo-wit-3x.png"
        alt="RC Choice"
        width={WIDTH}
        height={HEIGHT}
        loading="lazy"
        unoptimized
        className={`rc-logo-dark ${CLASS}`}
        data-testid="logo-dark"
      />
    </>
  )
}
