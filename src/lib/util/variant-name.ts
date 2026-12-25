const STANDAARD = ["default", "standaard", "default variant"]

/** Heeft de variant een echte naam? "Standaard" zegt een klant niets en tonen we niet. */
export const hasVariantName = (title: string | null | undefined): title is string =>
  !!title && !STANDAARD.includes(title.trim().toLowerCase())
