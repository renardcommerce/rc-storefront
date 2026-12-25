import type { Lang } from "@lib/i18n/markets"

// Ronde vlag per taal (22 px, even groot als de andere icoontjes in de header).
// Zelf getekend, dus geen los bestand om te laden. De rand houdt wit zichtbaar in licht en donker.
const FLAGS: Record<Lang, React.ReactNode> = {
  nl: (
    <>
      <path fill="#fff" d="M0 0h24v24H0z" />
      <path fill="#AE1C28" d="M0 0h24v8H0z" />
      <path fill="#21468B" d="M0 16h24v8H0z" />
    </>
  ),
  fr: (
    <>
      <path fill="#fff" d="M0 0h24v24H0z" />
      <path fill="#002654" d="M0 0h8v24H0z" />
      <path fill="#CE1126" d="M16 0h8v24h-8z" />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h24v24H0z" />
      <path stroke="#fff" strokeWidth="4.8" d="m0 0 24 24M24 0 0 24" />
      <path stroke="#C8102E" strokeWidth="1.8" d="m0 0 24 24M24 0 0 24" />
      <path stroke="#fff" strokeWidth="8" d="M12 0v24M0 12h24" />
      <path stroke="#C8102E" strokeWidth="4.8" d="M12 0v24M0 12h24" />
    </>
  ),
  de: (
    <>
      <path fill="#000" d="M0 0h24v8H0z" />
      <path fill="#D00" d="M0 8h24v8H0z" />
      <path fill="#FFCE00" d="M0 16h24v8H0z" />
    </>
  ),
}

export default function Flag({ lang }: { lang: Lang }) {
  return (
    <span
      aria-hidden="true"
      className="relative block size-[22px] shrink-0 overflow-hidden rounded-full after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_0_0_1px_rgb(128_128_128/0.55)] after:content-['']"
      data-testid={`flag-${lang}`}
    >
      <svg viewBox="0 0 24 24" width={22} height={22} fill="none" className="block">
        {FLAGS[lang]}
      </svg>
    </span>
  )
}
