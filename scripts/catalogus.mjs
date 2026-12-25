// Leest de producten en categorieën uit de winkel-API (alleen lezen). Gedeeld door vertaal-check en vertalen.
import { existsSync, readFileSync } from "node:fs"

const API = process.env.MEDUSA_API ?? "https://api.rcchoice.nl"

export function publishableKey() {
  if (process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY) return process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY.trim()
  const m = existsSync(".env.local") && readFileSync(".env.local", "utf8").match(/^NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=(.*)$/m)
  return m ? m[1].trim().replace(/^["']|["']$/g, "") : null
}

async function haal(pad, key) {
  const r = await fetch(`${API}/store/${pad}`, { headers: { "x-publishable-api-key": key }, signal: AbortSignal.timeout(20000) })
  if (!r.ok) throw new Error(`${pad.split("?")[0]} geeft ${r.status}`)
  return r.json()
}

/** Een bestand (--bestand) in plaats van de API kan ook, voor een proef: { producten, categorieen }. */
export async function catalogus(bestand) {
  if (bestand) return JSON.parse(readFileSync(bestand, "utf8"))
  const key = publishableKey()
  if (!key) throw new Error("geen publishable key (NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY of .env.local)")
  const producten = []
  for (let offset = 0, count = 1; offset < count; offset += 100) {
    const j = await haal(`products?limit=100&offset=${offset}&order=id&fields=handle,title,description,material,%2Bvariants.inventory_quantity,variants.manage_inventory,variants.allow_backorder`, key)
    count = j.count
    producten.push(...j.products.map((p) => ({
      handle: p.handle, title: p.title, description: p.description, material: p.material,
      bestelbaar: (p.variants ?? []).some((v) => v.manage_inventory === false || v.allow_backorder || v.inventory_quantity > 0),
    })))
  }
  const categorieen = (await haal("product-categories?limit=500&fields=handle,name", key)).product_categories.map(({ handle, name }) => ({ handle, name }))
  if (!producten.length || !categorieen.length) throw new Error("lege catalogus: controle gestopt")
  return { producten, categorieen }
}
