import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

;(globalThis as { React?: typeof React }).React = React
const load = async () => (await import("../breakable-email")).default
const render = async (email?: string | null) =>
  renderToStaticMarkup(React.createElement(await load(), { email }))

test("e-mail breekt na de @, niet midden in het domein", async () => {
  assert.equal(await render("account+testklant@renardcommerce.com"), "account+testklant@<wbr/>renardcommerce.com")
  // laatste @ telt (geldig in een gequote local part)
  assert.equal(await render('"a@b"@x.nl'), "&quot;a@b&quot;@<wbr/>x.nl")
})

test("zonder of met ongeldige e-mail: niets geks", async () => {
  assert.equal(await render(undefined), "")
  assert.equal(await render(""), "")
  assert.equal(await render("geen-apenstaartje"), "geen-apenstaartje")
  assert.equal(await render("@begin"), "@begin")
})

test("checkout-samenvatting: verzendkolom volle breedte op mobiel, e-mail met breekpunt", () => {
  const shipping = readFileSync("src/modules/checkout/components/shipping/index.tsx", "utf8")
  assert.match(shipping, /className="flex flex-col w-full sm:w-1\/3 min-w-0 break-words"\s+data-testid="shipping-method-summary"/)
  assert.doesNotMatch(shipping, /className="flex flex-col w-1\/3"/)
  const addresses = readFileSync("src/modules/checkout/components/addresses/index.tsx", "utf8")
  assert.match(addresses, /<BreakableEmail email=\{cart\.email\} \/>/)
})
