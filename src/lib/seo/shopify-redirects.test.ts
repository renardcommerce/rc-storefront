// Draaien: npm run test:specs
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"

import {
  categoryForHandle,
  OLD_PRODUCTS,
  productRedirect,
  shopifyRedirect,
  unmappedProductHandle,
} from "./shopify-redirects"

const pathOnly = (u: string) => u.split("?")[0]

test("testcases uit Search Console (404) gaan naar het juiste product of de juiste pagina", () => {
  const cases: [string, string][] = [
    ["/products/bluetooth-transmitter-receiver-5-0-aux-adapter-ontvanger-en-zender-auto-handsfree-bellen", "/nl/categories/audio-video"],
    ["/products/displayport-naar-hdmi-kabel-4k-60hz", "/nl/products/displayport-naar-hdmi-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male"],
    ["/products/displayport-naar-hdmi-4k-ultra-hd-30hz-dp-male-naar-hdmi-female-adapter", "/nl/products/displayport-naar-hdmi-adapter-4k-30hz-dp-male-naar-hdmi-female-compact"],
    ["/products/displayport-naar-vga-dp-m-naar-vga-v-full-hd-1080p-60hz-kabel-adapter", "/nl/products/displayport-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female"],
    ["/products/rc-choice-displayport-naar-hdmi-adapter-15-cm-kabel-hoge-kwaliteit-4-k-1080-p-1", "/nl/products/displayport-naar-hdmi-adapter-kabel-4k-30hz-dp-male-naar-hdmi-female"],
    ["/products/rc-choice-usb-c-naar-hdmi-adapter-kabel-4k-30hz", "/nl/products/usb-c-naar-hdmi-adapter-kabel-4k-30hz-usb-c-male-naar-hdmi-female"],
    ["/products/rc-choice-usb-c-naar-displayport-kabel-4k-60hz-1-8-meter", "/nl/products/usb-c-naar-displayport-kabel-4k-60hz-1-8-meter-usb-c-male-naar-dp-male"],
    ["/account", "/nl/account"],
    ["/policies/refund-policy", "/nl/content/retourneren"],
  ]
  for (const [from, to] of cases) assert.equal(shopifyRedirect(from), to, from)
})

test("algemene regels: collecties, pagina's, beleid, account, winkelwagen, blog", () => {
  assert.equal(shopifyRedirect("/collections"), "/nl/store")
  assert.equal(shopifyRedirect("/collections/all"), "/nl/store")
  assert.equal(shopifyRedirect("/collections/displayport"), "/nl/categories/displayport")
  assert.equal(shopifyRedirect("/collections/cat8"), "/nl/categories/cat8")
  assert.equal(shopifyRedirect("/collections/onbekend-iets"), "/nl/store")
  assert.equal(shopifyRedirect("/collections/hdmi/products/displayport-naar-hdmi-kabel-4k-60hz"), "/nl/products/displayport-naar-hdmi-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male")
  assert.equal(shopifyRedirect("/pages/contact"), "/nl/content/contact")
  assert.equal(shopifyRedirect("/pages/veelgestelde-vragen"), "/nl/content/faq")
  assert.equal(shopifyRedirect("/pages/levertijd"), "/nl/content/verzending")
  assert.equal(shopifyRedirect("/pages/iets-onbekends"), "/nl/content/faq")
  assert.equal(shopifyRedirect("/policies/privacy-policy"), "/nl/content/privacybeleid")
  assert.equal(shopifyRedirect("/policies/terms-of-service"), "/nl/content/algemene-voorwaarden")
  assert.equal(shopifyRedirect("/policies/shipping-policy"), "/nl/content/verzending")
  assert.equal(shopifyRedirect("/policies/iets-anders"), "/nl/content/algemene-voorwaarden")
  assert.equal(shopifyRedirect("/account/login"), "/nl/account")
  assert.equal(shopifyRedirect("/account/orders/123abc"), "/nl/account")
  assert.equal(shopifyRedirect("/cart"), "/nl/cart")
  assert.equal(shopifyRedirect("/checkouts/c/abc"), "/nl/cart")
  assert.equal(shopifyRedirect("/blogs/nieuws/internetkabel-cat6"), "/nl/categories/cat6")
  assert.equal(shopifyRedirect("/blogs/nieuws"), "/nl/store")
  assert.equal(shopifyRedirect("/products/usb-3-0-naar-hdmi-adapter-kabel-4k-30-hz"), "/nl/products/usb-3-0-naar-hdmi-adapter-kabel-full-hd-60hz-usb-male-naar-hdmi-female")
})

test("unmappedProductHandle: alleen nette handles die niet in de map staan", () => {
  assert.equal(unmappedProductHandle("/products/Nieuwe-Kabel-1-meter/"), "nieuwe-kabel-1-meter")
  assert.equal(unmappedProductHandle("/collections/hdmi/products/nieuwe-kabel"), "nieuwe-kabel")
  for (const p of ["/products", "/products/displayport-naar-hdmi-kabel-4k-60hz", "/products/a%20b", "/products/x.js", "/collections/hdmi", "/nl/products/x", "/", `/products/${"a".repeat(201)}`]) {
    assert.equal(unmappedProductHandle(p), null, p)
  }
})

test("schrijfwijzen: hoofdletters, slash aan het eind, URL-codering", () => {
  assert.equal(shopifyRedirect("/Products/DisplayPort-naar-HDMI-kabel-4K-60Hz/"), "/nl/products/displayport-naar-hdmi-kabel-4k-60hz-1-8-meter-dp-male-naar-hdmi-male")
  assert.equal(shopifyRedirect("/policies/refund%2Dpolicy"), "/nl/content/retourneren")
  assert.equal(shopifyRedirect("/products/%E0%A4%A"), "/nl/store", "ongeldige codering: geen crash")
})

test("nieuwe en technische paden blijven ongemoeid", () => {
  for (const p of ["/", "/nl", "/nl/store", "/be/products/x", "/nl/account", "/checkout", "/api/health", "/feeds/google-nl.xml", "/sitemap.xml", "/robots.txt", "/store", "/categories/cat6"]) {
    assert.equal(shopifyRedirect(p), null, p)
  }
})

test("onbekend oud product: categorie op trefwoord, anders de winkel; nooit de homepage", () => {
  assert.equal(productRedirect("usb-c-naar-hdmi-kabel-2-meter-oud"), "/nl/categories/usb-c-video")
  assert.equal(productRedirect("usb-c-oplaadkabel-1m"), "/nl/categories/usb-c")
  assert.equal(productRedirect("internetkabel-cat6-20m-blauw"), "/nl/categories/cat6")
  assert.equal(productRedirect("rj45-koppelstuk-zwart"), "/nl/categories/rj45-koppelstukken")
  assert.equal(productRedirect("mini-displayport-naar-dvi"), "/nl/categories/mini-displayport")
  assert.equal(productRedirect("hdmi-switch-3-poorts"), "/nl/categories/hdmi")
  assert.equal(productRedirect("draadloze-muis"), "/nl/store")
  assert.equal(categoryForHandle("planten-lamp"), "/nl/store", "'lan' alleen als los woord")
  assert.equal(productRedirect("usb-c-naar-hdmi-4k-ultra-hd-30hz-usb-type-c-male-naar-hdmi-female-kabel-adapter-2"), OLD_PRODUCTS["usb-c-naar-hdmi-4k-ultra-hd-30hz-usb-type-c-male-naar-hdmi-female-kabel-adapter"], "Shopify-nummer -2 eraf")
})

test("alle bekende oude paden (Search Console + archief) hebben een bestemming in de NL-shop, nooit de homepage", () => {
  const list = readFileSync(join(process.cwd(), "docs/seo/shopify-oude-urls.txt"), "utf8")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
  assert.ok(list.length >= 90, `lijst te kort: ${list.length}`)
  const allowed = /^\/nl\/(products\/[a-z0-9-]+|categories\/[a-z0-9-]+|content\/(faq|contact|verzending|retourneren|privacybeleid|algemene-voorwaarden)|store|account|cart)$/
  for (const from of list) {
    const to = shopifyRedirect(pathOnly(from))
    assert.ok(to, `geen redirect voor ${from}`)
    assert.match(to!, allowed, `${from} → ${to}`)
  }
})

test("elk oud product uit de map staat ook in de lijst met oude paden (map en lijst lopen gelijk)", () => {
  const list = readFileSync(join(process.cwd(), "docs/seo/shopify-oude-urls.txt"), "utf8")
  for (const handle of Object.keys(OLD_PRODUCTS)) {
    if (handle.endsWith("-1-8-meter") && handle.startsWith("rc-choice-")) continue
    if (handle === "rc-choice-displayport-naar-hdmi-adapter-15-cm-kabel-hoge-kwaliteit-4-k-1080-p") continue
    if (handle === "rc-choice-mini-displayport-naar-hdmi-kabel-4k-x-2k-30hz") continue // staat in de lijst mét query
    assert.ok(list.includes(`/products/${handle}`), `ontbreekt in docs/seo/shopify-oude-urls.txt: ${handle}`)
  }
})
