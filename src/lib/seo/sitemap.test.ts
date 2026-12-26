// Draaien: npm run test:specs
import assert from "node:assert/strict"
import { test } from "node:test"

import { seoFlags } from "./index"
import { buildSitemap } from "./sitemap"

const base = "https://shop.rcchoice.nl"
const inStock = { variants: [{ manage_inventory: true, inventory_quantity: 3 }] }
const outOfStock = { variants: [{ manage_inventory: true, inventory_quantity: 0 }] }

const sitemap = (over: Partial<Parameters<typeof buildSitemap>[0]> = {}) =>
  buildSitemap({
    base,
    contentSlugs: ["faq", "privacybeleid"],
    categories: [
      { id: "cat_av", handle: "audio-video" },
      { id: "cat_usb", handle: "usb-kabels" },
    ],
    orderableCategoryIds: new Set(["cat_av"]),
    products: [
      { handle: "dp-vga", updated_at: "2026-12-10T10:00:00Z", ...inStock },
      { handle: "uitverkocht", ...outOfStock },
    ],
    ...over,
  })

const urls = (s: ReturnType<typeof buildSitemap>) => s.map((e) => e.url)

test("vlaggen: indexering aan zet SEO mee aan, niet andersom", () => {
  assert.deepEqual(seoFlags({}), { indexable: false, seo: false })
  assert.deepEqual(seoFlags({ NEXT_PUBLIC_SITE_INDEXABLE: "true" }), { indexable: true, seo: true })
  assert.deepEqual(seoFlags({ NEXT_PUBLIC_SEO_ENABLED: "true" }), { indexable: false, seo: true })
  assert.deepEqual(seoFlags({ NEXT_PUBLIC_SITE_INDEXABLE: "TRUE" }), { indexable: false, seo: false })
})

test("sitemap: alleen bestelbare producten en categorieën met voorraad", () => {
  const u = urls(sitemap())
  assert.ok(u.includes(`${base}/nl/products/dp-vga`))
  assert.ok(!u.some((x) => x.includes("uitverkocht")))
  assert.ok(u.includes(`${base}/nl/categories/audio-video`))
  assert.ok(!u.some((x) => x.includes("usb-kabels")))
})

test("sitemap: elk pad voor NL, BE, FR en EN, niet voor een concepttaal (DE), met home, /store en servicepagina's", () => {
  const u = urls(sitemap())
  for (const cc of ["nl", "be", "fr", "en"]) {
    for (const p of ["", "/store", "/content/faq", "/content/privacybeleid", "/categories/audio-video", "/products/dp-vga"]) {
      assert.ok(u.includes(`${base}/${cc}${p}`), `${cc}${p}`)
    }
  }
  assert.ok(!u.some((x) => x.startsWith(`${base}/de`)))
  assert.equal(u.length, 24)
  assert.equal(new Set(u).size, u.length, "geen dubbele URL's")
  assert.ok(u.every((x) => x.startsWith(`${base}/`)), "alleen absolute URL's op de shop")
})

test("sitemap: hreflang van elke markt en x-default op elke regel", () => {
  const e = sitemap().find((x) => x.url === `${base}/be/products/dp-vga`)!
  assert.deepEqual(e.alternates?.languages, {
    "nl-NL": `${base}/nl/products/dp-vga`,
    "nl-BE": `${base}/be/products/dp-vga`,
    "fr-BE": `${base}/fr/products/dp-vga`,
    en: `${base}/en/products/dp-vga`,
    "x-default": `${base}/nl/products/dp-vga`,
  })
  assert.equal(e.lastModified?.toISOString(), "2026-12-10T10:00:00.000Z")
})

test("sitemap: categorieën onbekend (ophalen mislukt) → geen categorieën", () => {
  const u = urls(sitemap({ orderableCategoryIds: null }))
  assert.ok(!u.some((x) => x.includes("/categories/")))
})

test("sitemap: product zonder handle of dubbel komt er één keer of niet in", () => {
  const u = urls(
    sitemap({
      products: [
        { handle: "dp-vga", ...inStock },
        { handle: "dp-vga", ...inStock },
        { handle: null, ...inStock },
      ],
    })
  )
  assert.equal(u.filter((x) => x.endsWith("/products/dp-vga")).length, 4) // NL, BE, FR en EN
})
