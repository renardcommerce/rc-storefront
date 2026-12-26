/**
 * Retourbeleid: de enige plek voor de cijfers.
 * Leest mee: de structured data (MerchantReturnPolicy op de productpagina en de homepage).
 * De teksten op de site (retourpagina, FAQ, algemene voorwaarden) noemen dezelfde termijn;
 * een test bewaakt dat. Merchant Center (retourbeleid) moet hetzelfde hebben: zie docs/LIVEGANG.md K.
 */
export const RETOUR = {
  /** Bedenktijd in dagen na ontvangst. */
  dagen: 14,
  /** De klant betaalt de kosten van het terugsturen. */
  kostenVoorKlant: true,
  /** Land van het retouradres (RETURN_ADDRESS in lib/content/pages.ts). */
  land: "NL",
  /** Pad van de retourpagina, relatief aan de landcode. */
  pad: "/content/retourneren",
} as const
