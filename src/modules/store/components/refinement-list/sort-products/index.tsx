// Sorteeropties voor productlijsten (de keuzelijst zelf staat in
// @modules/store/components/product-toolbar).
// "relevance" bestaat alleen bij een zoekopdracht en is daar de standaard.
export type SortOptions = "price_asc" | "price_desc" | "created_at" | "relevance"

/** Leest ?sortBy=; een onbekende waarde (of relevantie zonder zoekopdracht) wordt de standaard. */
export function parseSort(raw: string | undefined, search: boolean): SortOptions {
  if (raw === "price_asc" || raw === "price_desc" || raw === "created_at") return raw
  return search ? "relevance" : "created_at"
}
