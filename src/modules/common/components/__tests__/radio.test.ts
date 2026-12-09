import { test } from "node:test"
import assert from "node:assert/strict"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

;(globalThis as { React?: typeof React }).React = React
const load = async () => (await import("../radio")).default

test("Radio is alleen visueel: geen tweede (naamloze) radio voor schermlezers", async () => {
  const Radio = await load()
  for (const checked of [true, false]) {
    const html = renderToStaticMarkup(React.createElement(Radio, { checked }))
    assert.doesNotMatch(html, /role="radio"/)
    assert.doesNotMatch(html, /aria-checked/)
    assert.doesNotMatch(html, /<button\b/)
    assert.match(html, /^<span aria-hidden="true"/)
    assert.match(html, new RegExp(`data-state="${checked ? "checked" : "unchecked"}"`))
  }
})

test("Radio: punt alleen zichtbaar als gekozen, test-id blijft", async () => {
  const Radio = await load()
  const on = renderToStaticMarkup(React.createElement(Radio, { checked: true, "data-testid": "x" }))
  const off = renderToStaticMarkup(React.createElement(Radio, { checked: false }))
  assert.match(on, /data-testid="x"/)
  assert.match(off, /data-testid="radio-button"/)
  assert.ok((on.match(/<span/g) || []).length > (off.match(/<span/g) || []).length)
})
