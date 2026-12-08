// Licht/donker-modus. Zonder eigen keuze volgt de shop het apparaat
// (prefers-color-scheme); de knop overschrijft dat en wordt onthouden
// (localStorage). Het script hieronder draait vóór de eerste paint (in <head>),
// zodat de pagina niet eerst licht flitst.

export type Theme = "light" | "dark"

export const THEME_STORAGE_KEY = "rc-theme"
/** Standaard zonder eigen keuze: "system" = volgt het apparaat, "light" = altijd licht. */
export const THEME_DEFAULT: Theme | "system" = "system"

export function resolveTheme(
  stored: unknown,
  systemPrefersDark: boolean,
  fallback: Theme | "system" = THEME_DEFAULT
): Theme {
  if (stored === "light" || stored === "dark") return stored
  if (fallback === "system") return systemPrefersDark ? "dark" : "light"
  return fallback
}

export function nextTheme(current: Theme): Theme {
  return current === "dark" ? "light" : "dark"
}

/** Inline-script voor <head>: zet data-mode vóór de eerste paint. Faalt stil. */
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});var d=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;var f=${JSON.stringify(
  THEME_DEFAULT
)};var t=s==="light"||s==="dark"?s:f==="system"?(d?"dark":"light"):f;document.documentElement.setAttribute("data-mode",t);}catch(e){}})();`
