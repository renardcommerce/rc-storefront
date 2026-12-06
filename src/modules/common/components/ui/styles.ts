// RC CHOICE-componentstijlen als pure functies (server én client bruikbaar,
// en testbaar zonder React). Kleuren/maten komen uit src/styles/tokens.css.

export type ButtonVariant = "primary" | "secondary" | "ghost" | "accent"
export type ButtonSize = "md" | "lg"

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold " +
  "transition-[background-color,color,box-shadow,transform] duration-150 ease-out " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 " +
  "focus-visible:outline-none focus-visible:shadow-focus select-none"

const variants: Record<ButtonVariant, string> = {
  // Hoofdactie: één per scherm (In winkelwagen, Naar afrekenen)
  primary: "bg-ink text-paper hover:bg-ink/85",
  // Tweede keus naast primary
  secondary:
    "bg-surface text-ink ring-1 ring-inset ring-line hover:ring-ink hover:bg-paper",
  // Tekstknop, bv. "Bekijk alles"
  ghost: "bg-transparent text-ink hover:bg-bone",
  // Op donkere vlakken (hero, banden): goud met inkt-tekst (contrast 7,8)
  accent: "bg-gold text-ink hover:bg-gold/90",
}

const sizes: Record<ButtonSize, string> = {
  md: "min-h-tap px-5 text-small",
  lg: "min-h-[3.25rem] px-7 text-body",
}

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  extra?: string
) {
  return [base, variants[variant], sizes[size], extra].filter(Boolean).join(" ")
}

export type BadgeTone = "neutral" | "gold" | "success" | "danger" | "dark"

const tones: Record<BadgeTone, string> = {
  neutral: "bg-bone text-ink",
  // gouden badge: tekst in gold-ink voor AA-contrast op licht
  gold: "bg-gold/15 text-gold-ink ring-1 ring-inset ring-gold/40",
  success: "bg-success-bg text-success",
  danger: "bg-danger-bg text-danger",
  dark: "bg-ink text-paper",
}

export function badgeClass(tone: BadgeTone = "neutral", extra?: string) {
  return [
    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.75rem] font-semibold leading-none whitespace-nowrap",
    tones[tone],
    extra,
  ]
    .filter(Boolean)
    .join(" ")
}

export function cardClass(interactive = false, extra?: string) {
  return [
    "rounded-card bg-surface ring-1 ring-inset ring-line",
    interactive &&
      "shadow-card transition-shadow duration-200 hover:shadow-card-hover",
    extra,
  ]
    .filter(Boolean)
    .join(" ")
}

// Invoerveld (input/select/textarea): 48 px hoog, duidelijke focus
export const fieldClass =
  "block w-full min-h-12 rounded-field bg-surface px-4 text-body text-ink " +
  "ring-1 ring-inset ring-line placeholder:text-muted " +
  "hover:ring-muted/60 focus:outline-none focus:ring-2 focus:ring-ink " +
  "aria-[invalid=true]:ring-danger"
