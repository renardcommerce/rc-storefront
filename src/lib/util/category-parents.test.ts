import { test } from "node:test"
import assert from "node:assert/strict"

import { withAncestors } from "./category-parents"

const av = { id: "av", name: "Audio & Video", parent_category_id: null }
const dp = { id: "dp", name: "DisplayPort", parent_category_id: "av" }
const all = [av, dp, { id: "dph", name: "DisplayPort naar HDMI", parent_category_id: "dp" }]

const chain = (c: any): string[] => {
  const out: string[] = []
  for (let p = c.parent_category; p; p = p.parent_category) out.unshift(p.name)
  return out
}

test("vult de grootouder aan die de store-API weglaat", () => {
  // Zo komt de categorie uit de API: één ouder, zonder diens ouder.
  const fromApi = {
    id: "dph",
    name: "DisplayPort naar HDMI",
    parent_category_id: "dp",
    parent_category: { id: "dp", name: "DisplayPort", parent_category_id: "av", parent_category: null },
  }
  assert.deepEqual(chain(withAncestors(fromApi, all)), ["Audio & Video", "DisplayPort"])
  // de invoer blijft ongewijzigd
  assert.equal(fromApi.parent_category.parent_category, null)
})

test("hoofdcategorie en ontbrekende lijst blijven werken", () => {
  assert.deepEqual(chain(withAncestors({ ...av }, all)), [])
  const fromApi = { id: "dp", name: "DisplayPort", parent_category_id: "av", parent_category: { ...av } }
  assert.deepEqual(chain(withAncestors(fromApi, [])), ["Audio & Video"])
})

test("een kringverwijzing stopt de keten", () => {
  const a = { id: "a", name: "A", parent_category_id: "b" }
  const b = { id: "b", name: "B", parent_category_id: "a" }
  assert.deepEqual(chain(withAncestors(a, [a, b])), ["B"])
})
