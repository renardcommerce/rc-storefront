import Image from "next/image"

// Officieel logo (gestapeld), onbewerkt. Licht: zwart; donker: dezelfde vorm
// in wit (alleen de kleur omgezet, alfakanaal identiek). Geen tegel of
// achtergrond. Overal dezelfde maat: 44 px hoog op mobiel, 56 px op desktop.
// Welke van de twee zichtbaar is, regelt globals.css via html[data-mode].
const WIDTH = 1877
const HEIGHT = 1967
const SIZES = "(min-width: 1024px) 54px, 42px"
const CLASS = "h-11 w-auto max-w-none shrink-0 object-contain small:h-14"

export default function RcLogo({ priority = false }: { priority?: boolean }) {
  return (
    <>
      <Image
        src="/rc-choice-logo.png"
        alt="RC Choice"
        width={WIDTH}
        height={HEIGHT}
        priority={priority}
        sizes={SIZES}
        className={`rc-logo-light ${CLASS}`}
        data-testid="logo-light"
      />
      <Image
        src="/rc-choice-logo-wit.png"
        alt="RC Choice"
        width={WIDTH}
        height={HEIGHT}
        priority={priority}
        sizes={SIZES}
        className={`rc-logo-dark ${CLASS}`}
        data-testid="logo-dark"
      />
    </>
  )
}
