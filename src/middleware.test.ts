// Draaien: npm run test:specs
// Test de cookie-/redirectlogica van de middleware met een gemockte Medusa-regio-API.
import assert from "node:assert/strict"
import { before, test } from "node:test"

import { NextRequest } from "next/server"

type Middleware = typeof import("./middleware").middleware
let middleware: Middleware

before(async () => {
  process.env.MEDUSA_BACKEND_URL = "http://backend.test"
  process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY = "pk_test"
  process.env.NEXT_PUBLIC_DEFAULT_REGION = "nl"

  globalThis.fetch = (async (input: any) => {
    const url = new URL(String(input))
    if (url.pathname === "/store/products") {
      const handle = url.searchParams.get("handle")
      if (handle === "cat6-backend-stuk") throw new Error("backend weg")
      const products = handle === "internetkabel-cat6-wit-20-meter" ? [{ id: "prod_1" }] : []
      return new Response(JSON.stringify({ products }), { status: 200 })
    }
    return new Response(
      JSON.stringify({
        regions: [
          {
            id: "reg_nl",
            countries: [{ iso_2: "nl" }, { iso_2: "be" }],
          },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    )
  }) as typeof fetch

  middleware = (await import("./middleware")).middleware
})

const req = (path: string, cookie?: string) =>
  new NextRequest(`https://shop.test${path}`, {
    headers: cookie ? { cookie } : {},
  })

test("zonder cookie op /nl/...: pagina renderen en cookie zetten, geen redirect", async () => {
  const res = await middleware(req("/nl/store?page=2"))

  assert.equal(res.status, 200)
  assert.equal(res.headers.get("location"), null)
  assert.equal(res.headers.get("x-middleware-next"), "1")

  const setCookie = res.headers.get("set-cookie") ?? ""
  assert.match(setCookie, /_medusa_cache_id=[0-9a-f-]{36}/)
  assert.match(setCookie, /Max-Age=86400/)
  assert.match(setCookie, /HttpOnly/i)
  assert.match(setCookie, /SameSite=lax/i)
})

test("zonder cookie: het cache-id is ook zichtbaar voor de server-componenten van hetzelfde verzoek", async () => {
  const res = await middleware(req("/nl/products/abc"))
  const forwarded = res.headers.get("x-middleware-request-cookie") ?? ""
  const cookieHeader = res.headers.get("x-middleware-override-headers") ?? ""

  // Next geeft aangepaste verzoekheaders door via x-middleware-request-<naam>
  assert.match(cookieHeader, /cookie/)
  assert.match(forwarded, /_medusa_cache_id=[0-9a-f-]{36}/)
})

test("client die cookies niet bewaart komt nooit in een lus: elk verzoek geeft direct 200", async () => {
  for (let i = 0; i < 5; i++) {
    const res = await middleware(req("/nl/store"))
    assert.equal(res.status, 200)
    assert.equal(res.headers.get("location"), null)
  }
})

test("met cookie: doorgaan, geen nieuwe cookie", async () => {
  const res = await middleware(req("/nl/store", "_medusa_cache_id=abc"))

  assert.equal(res.status, 200)
  assert.equal(res.headers.get("x-middleware-next"), "1")
  assert.equal(res.headers.get("set-cookie"), null)
})

test("/be werkt hetzelfde als /nl", async () => {
  const res = await middleware(req("/be"))
  assert.equal(res.status, 200)
  assert.equal(res.headers.get("location"), null)
})

test("/ zonder landcode: nog steeds een enkele redirect naar de standaardregio", async () => {
  const res = await middleware(req("/"))

  assert.equal(res.status, 307)
  assert.equal(res.headers.get("location"), "https://shop.test/nl")
})

test("noindex-header blijft staan zolang NEXT_PUBLIC_SITE_INDEXABLE niet true is", async () => {
  const res = await middleware(req("/nl/store"))
  assert.equal(res.headers.get("x-robots-tag"), "noindex, nofollow")
})

test("oude Shopify-URL: direct 301 naar de nieuwe pagina, query weg, ook zonder cookie", async () => {
  const res = await middleware(
    req("/products/rc-choice-usb-c-naar-hdmi-adapter-kabel-4k-30hz?pr_prod_strat=e5_desc&variant=1")
  )

  assert.equal(res.status, 301)
  assert.equal(
    res.headers.get("location"),
    "https://shop.test/nl/products/usb-c-naar-hdmi-adapter-kabel-4k-30hz-usb-c-male-naar-hdmi-female"
  )
})

test("/products/<huidige handle> zonder landcode: 301 naar dat product, niet naar de categorie", async () => {
  for (const pad of ["/products/", "/collections/cat6/products/"]) {
    const res = await middleware(req(`${pad}internetkabel-cat6-wit-20-meter?x=1`))
    assert.equal(res.status, 301)
    assert.equal(
      res.headers.get("location"),
      "https://shop.test/nl/products/internetkabel-cat6-wit-20-meter"
    )
  }
})

test("/products/<onbekende handle>, of backend weg: 301 naar de categorie", async () => {
  for (const h of ["internetkabel-cat6-bestaat-niet-meer", "cat6-backend-stuk"]) {
    const res = await middleware(req(`/products/${h}`))
    assert.equal(res.status, 301)
    assert.equal(res.headers.get("location"), "https://shop.test/nl/categories/cat6", h)
  }
})

test("oude Shopify-beleidspagina en /account: 301, geen 307 via de landredirect", async () => {
  const refund = await middleware(req("/policies/refund-policy"))
  assert.equal(refund.status, 301)
  assert.equal(refund.headers.get("location"), "https://shop.test/nl/content/retourneren")

  const account = await middleware(req("/account"))
  assert.equal(account.status, 301)
  assert.equal(account.headers.get("location"), "https://shop.test/nl/account")
})

test("nieuwe paden blijven ongemoeid: /nl/products/... en /checkout geen 301", async () => {
  const nl = await middleware(req("/nl/products/dp-vga", "_medusa_cache_id=abc"))
  assert.equal(nl.status, 200)

  const checkout = await middleware(req("/checkout"))
  assert.equal(checkout.status, 307)
  assert.equal(checkout.headers.get("location"), "https://shop.test/nl/checkout")
})

test("CSP: elke pagina krijgt een eigen nonce, zonder unsafe-inline voor scripts", async () => {
  const env = process.env as Record<string, string | undefined>
  const vorige = env.NODE_ENV
  env.NODE_ENV = "production"
  try {
    const csp = async (cookie?: string) => {
      const res = await middleware(req("/nl/store", cookie))
      const waarde = res.headers.get("content-security-policy") ?? ""
      // Next leest de nonce uit de CSP op het verzoek: die moet dezelfde zijn.
      assert.equal(res.headers.get("x-middleware-request-content-security-policy"), waarde)
      return waarde
    }
    const [a, b] = [await csp(), await csp("_medusa_cache_id=abc")]
    for (const waarde of [a, b]) {
      const script = waarde.split("; ").find((d) => d.startsWith("script-src ")) ?? ""
      assert.match(script, /'nonce-[A-Za-z0-9+/]{22}=='/)
      assert.match(script, /'sha256-[A-Za-z0-9+/]{43}='/)
      assert.doesNotMatch(script, /unsafe/)
    }
    assert.notEqual(a, b)
  } finally {
    env.NODE_ENV = vorige
  }
})

test("adres zonder taal: openen in de taal van het toestel, niet bewaren", async () => {
  const naar = async (path: string, taal?: string) => {
    const res = await middleware(new NextRequest(`https://shop.test${path}`, { headers: taal ? { "accept-language": taal } : {} }))
    assert.equal(res.status, 307)
    assert.equal(res.headers.get("vary"), "Accept-Language, Cookie")
    assert.match(res.headers.get("cache-control") ?? "", /no-store/)
    return new URL(res.headers.get("location")!).pathname
  }
  assert.equal(await naar("/"), "/nl")
  assert.equal(await naar("/", "de-DE,de;q=0.9,en;q=0.8"), "/de")
  assert.equal(await naar("/", "fr-BE,fr;q=0.9"), "/fr")
  assert.equal(await naar("/", "nl-BE,nl;q=0.9"), "/be")
  assert.equal(await naar("/store", "en-GB"), "/en/store")
})

test("/de staat live: geen omleiding, ook niet op een diepe pagina", async () => {
  for (const p of ["/de", "/de/store", "/de/content/privacybeleid"]) {
    const res = await middleware(new NextRequest(`https://shop.test${p}`, { headers: { "accept-language": "nl" } }))
    assert.equal(res.headers.get("location"), null, p)
  }
})

test("adres met taal blijft zoals het is, ook op een toestel in een andere taal", async () => {
  const res = await middleware(new NextRequest("https://shop.test/nl/store", { headers: { "accept-language": "de" } }))
  assert.equal(res.headers.get("location"), null)
})

test("eigen taalkeuze gaat voor de taal van het toestel; een onbekende waarde telt niet", async () => {
  const naar = async (path: string, keuze: string) => {
    const res = await middleware(
      new NextRequest(`https://shop.test${path}`, { headers: { "accept-language": "de", cookie: `_medusa_locale=${keuze}` } })
    )
    return res.headers.get("location")
  }
  assert.equal(await naar("/", "fr"), "https://shop.test/fr")
  assert.equal(await naar("/store", "be"), "https://shop.test/be/store")
  assert.equal(await naar("/", "xx"), "https://shop.test/de")
  assert.equal(await naar("/", "//kwaad.test"), "https://shop.test/de")
  assert.equal(await naar("/nl/store", "fr"), null)
})

test("eigen taalkeuze wordt bij een nieuw bezoek verlengd, en zonder keuze niet gezet", async () => {
  const met = (await middleware(req("/fr/store", "_medusa_locale=fr"))).headers.get("set-cookie") ?? ""
  assert.match(met, /_medusa_locale=fr; Path=\/;.*Max-Age=31536000/)
  const zonder = (await middleware(req("/fr/store"))).headers.get("set-cookie") ?? ""
  assert.doesNotMatch(zonder, /_medusa_locale/)
})
