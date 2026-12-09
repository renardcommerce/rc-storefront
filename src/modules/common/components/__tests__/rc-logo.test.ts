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
  assert.ok(imgs[0].includes("src=\"/rc-choice-logo-3x.png\"") && imgs[0].includes("rc-logo-light"))
  assert.ok(imgs[1].includes("src=\"/rc-choice-logo-wit-3x.png\"") && imgs[1].includes("rc-logo-dark"))
  for (const i of imgs) {
    assert.ok(/h-11 w-auto .*small:h-14/.test(i), "zelfde hoogte overal")
    assert.ok(i.includes("shrink-0") && i.includes("object-contain"), "logo wordt nooit platgedrukt")
    assert.ok(i.includes('alt="RC Choice"'))
    assert.ok(!i.includes("/_next/image"), "logo niet via de image-optimizer (live hing w=128)")
  }
})

test("logo-bestanden: 3x-formaat, zelfde verhouding als het origineel", async () => {
  const sharp = (await import("sharp")).default
  const orig = await sharp("public/rc-choice-logo.png").metadata()
  for (const f of ["public/rc-choice-logo-3x.png", "public/rc-choice-logo-wit-3x.png"]) {
    const m = await sharp(f).metadata()
    assert.equal(m.height, 175, `${f}: 3x van 56 px (ruim)`)
    assert.equal(m.channels, 4, `${f}: transparant`)
    const diff = Math.abs(m.width! / m.height! - orig.width! / orig.height!)
    assert.ok(diff < 0.001, `${f}: verhouding wijkt af (${diff})`)
  }
})

test("CSS: donker toont het witte logo, geen witte tegel meer", () => {
  const css = readFileSync("src/styles/globals.css", "utf8")
  assert.match(css, /html\[data-mode="dark"\] \.rc-logo-light \{ display: none; \}/)
  assert.match(css, /html\[data-mode="dark"\] \.rc-logo-dark \{ display: block; \}/)
  assert.doesNotMatch(css, /img\[src\*="rc-choice-logo"\]/)
})
