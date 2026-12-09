import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import {
  categoriesWithOrderable,
  visibleTopCategories,
} from "./menu-categories"

// Voorbeelden, geen echte categorieën.
const cats = [
  { id: "av", parent_category: null },
  { id: "usb", parent_category: null },
  { id: "net", parent_category: null },
  { id: "hdmi", parent_category: { id: "av" } },
  { id: "hdmi-8k", parent_category_id: "hdmi" },
]
const op = { manage_inventory: true, inventory_quantity: 3 }
const nul = { manage_inventory: true, inventory_quantity: 0 }
const p = (cat: string, v: any) => ({
  categories: [{ id: cat }],
  variants: [v],
})
const ids = (l: { id: string }[]) => l.map((c) => c.id)

test("categorie zonder bestelbaar product verdwijnt uit het menu", () => {
  const set = categoriesWithOrderable(cats, [
    p("usb", nul),
    p("net", op),
    p("av", nul),
  ])
  assert.deepEqual(ids(visibleTopCategories(cats, set)), ["net"])
})

test("bestelbaar product in een (sub-)subcategorie houdt de hoofdcategorie zichtbaar", () => {
  const set = categoriesWithOrderable(cats, [p("hdmi-8k", op)])
  assert.ok(set.has("hdmi") && set.has("av"))
  assert.deepEqual(ids(visibleTopCategories(cats, set)), ["av"])
})

test("komt vanzelf terug bij voorraad; zonder voorraadbeheer telt als bestelbaar", () => {
  assert.deepEqual(
    ids(
      visibleTopCategories(
        cats,
        categoriesWithOrderable(cats, [p("usb", { manage_inventory: false })])
      )
    ),
    ["usb"]
  )
})

test("ophalen mislukt (null): niets verbergen", () => {
  assert.deepEqual(ids(visibleTopCategories(cats, null)), ["av", "usb", "net"])
})

test("menu, mobiel menu, footer en home-tegels gebruiken dezelfde filter", () => {
  for (const f of [
    "src/modules/layout/templates/nav/index.tsx",
    "src/modules/layout/templates/footer/index.tsx",
    "src/modules/home/components/categories/index.tsx",
  ]) {
    const s = readFileSync(f, "utf8")
    assert.match(s, /visibleTopCategories\(/, f)
    assert.match(s, /listOrderableCategoryIds\(\)/, f)
  }
})
