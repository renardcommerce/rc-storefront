import { test } from "node:test"
import assert from "node:assert/strict"
import { CATEGORY_CONTENT_HANDLES } from "./categories"
import { HOME_INTRO } from "./home"

const handle = (href: string) => href.match(/^\/categories\/([a-z0-9-]+)$/)?.[1]

test("homepage-intro: kort, platte tekst, geen prijs of voorraad", () => {
  const words = HOME_INTRO.paragraphs.join(" ").split(/\s+/).length
  assert.ok(words >= 40 && words <= 100, `${words} woorden`)
  const all = JSON.stringify(HOME_INTRO)
  assert.doesNotMatch(all, /<[a-z/]/i)
  assert.doesNotMatch(all, /€|op voorraad|uitverkocht|werkdag/i)
})

test("homepage-intro: links naar de hoofdcategorieën en hun subcategorieën", () => {
  // Hoofdcategorieën met bestelbare producten (menu en sitemap, 21-12-2026).
  assert.deepEqual(HOME_INTRO.groups.map((g) => g.href), ["/categories/netwerkkabels", "/categories/audio-video"])
  const hrefs = HOME_INTRO.groups.flatMap((g) => [g.href, ...g.links.map((l) => l.href)])
  assert.equal(new Set(hrefs).size, hrefs.length, "dubbele link")
  for (const href of hrefs) assert.ok(handle(href), `geen categorielink: ${href}`)
  // elke subcategorie is een categorie met eigen tekst (en dus met bestelbare producten)
  for (const l of HOME_INTRO.groups.flatMap((g) => g.links)) {
    assert.ok(CATEGORY_CONTENT_HANDLES.includes(handle(l.href)!), `geen tekst voor ${l.href}`)
  }
})
