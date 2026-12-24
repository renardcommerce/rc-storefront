// Licht/donker-modus. Zonder eigen keuze is de shop altijd licht, ook als het
// apparaat op donker staat. De knop in de header wisselt en de keuze wordt
// onthouden in localStorage (alleen in deze browser, geen cookie, geen tracking). Het script hieronder draait vóór de eerste paint (in <head>),
// zodat de pagina niet eerst licht flitst.

export type Theme = "light" | "dark"

export const THEME_STORAGE_KEY = "rc-theme"
/** Standaard voor bezoekers die nog niets gekozen hebben. */
export const THEME_DEFAULT: Theme = "light"

export function resolveTheme(stored: unknown): Theme {
  return stored === "light" || stored === "dark" ? stored : THEME_DEFAULT
}

export function nextTheme(current: Theme): Theme {
  return current === "dark" ? "light" : "dark"
}

/** Inline-script voor <head>: zet data-mode vóór de eerste paint. Faalt stil. */
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});var t=s==="light"||s==="dark"?s:${JSON.stringify(THEME_DEFAULT)};document.documentElement.setAttribute("data-mode",t);}catch(e){}})();`
