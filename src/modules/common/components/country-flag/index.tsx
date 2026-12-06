// Vlaggen NL/BE als inline SVG (4:3). Vervangt react-country-flag, dat de
// vlaggen van cdn.jsdelivr.net laadde: werd door de CSP geblokkeerd en
// stuurde het IP-adres van de bezoeker naar een derde partij.

const FLAGS: Record<string, React.ReactNode> = {
  nl: (
    <>
      <rect width="4" height="1" fill="#AE1C28" />
      <rect y="1" width="4" height="1" fill="#FFFFFF" />
      <rect y="2" width="4" height="1" fill="#21468B" />
    </>
  ),
  be: (
    <>
      <rect width="1.334" height="3" fill="#000000" />
      <rect x="1.333" width="1.334" height="3" fill="#FDDA24" />
      <rect x="2.666" width="1.334" height="3" fill="#EF3340" />
    </>
  ),
}

export default function CountryFlag({
  countryCode,
  size = 16,
}: {
  countryCode: string
  size?: number
}) {
  const flag = FLAGS[countryCode.toLowerCase()]
  if (!flag) return null
  return (
    <svg
      viewBox="0 0 4 3"
      width={size}
      height={size}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className="shrink-0 rounded-[2px] ring-1 ring-inset ring-line"
    >
      {flag}
    </svg>
  )
}
