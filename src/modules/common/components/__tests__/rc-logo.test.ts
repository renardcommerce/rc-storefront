import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

;(globalThis as { React?: typeof React }).React = React
const load = async () => (await import("../rc-logo")).default

test("logo: zwart en wit, zelfde maat, geen tegel", async () => {
  const RcLogo = await load()
  const html = renderToStaticMarkup(React.createElement(RcLogo))
  const imgs = html.match(/<img\b[^>]*>/g) || []
  assert.equal(imgs.length, 2)
  assert.ok(imgs[0].includes("rc-choice-logo.png") && imgs[0].includes("rc-logo-light"))
  assert.ok(imgs[1].includes("rc-choice-logo-wit.png") && imgs[1].includes("rc-logo-dark"))
  for (const i of imgs) {
    assert.ok(/h-11 w-auto .*small:h-14/.test(i), "zelfde hoogte overal")
    assert.ok(i.includes("shrink-0") && i.includes("object-contain"), "logo wordt nooit platgedrukt")
    assert.ok(i.includes('alt="RC Choice"'))
  }
})

test("CSS: donker toont het witte logo, geen witte tegel meer", () => {
  const css = readFileSync("src/styles/globals.css", "utf8")
  assert.match(css, /html\[data-mode="dark"\] \.rc-logo-light \{ display: none; \}/)
  assert.match(css, /html\[data-mode="dark"\] \.rc-logo-dark \{ display: block; \}/)
  assert.doesNotMatch(css, /img\[src\*="rc-choice-logo"\]/)
})
