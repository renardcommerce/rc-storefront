import { test } from "node:test"
import assert from "node:assert/strict"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import Input from "../input"
import CheckboxWithLabel from "../checkbox"

// Sommige componenten importeren React niet (Next gebruikt de automatische
// JSX-runtime); tsx rendert klassiek, dus React globaal beschikbaar maken.
;(globalThis as { React?: typeof React }).React = React
const loadNativeSelect = async () => (await import("../native-select")).default

// Waarde van attribuut `name` op het eerste <tag>-element (spatie ervoor, dus niet data-testid).
const attr = (html: string, tag: string, name: string) =>
  html.match(new RegExp(`<${tag} [^>]*?(?<= )${name}="([^"]*)"`))?.[1]

test("Input: label hoort bij het veld, ook zonder meegegeven id", () => {
  const html = renderToStaticMarkup(React.createElement(Input, { label: "Voornaam", name: "shipping_address.first_name" }))
  const id = attr(html, "input", "id")
  assert.ok(id, "input heeft een id")
  assert.equal(attr(html, "label", "for"), id)
})

test("Input: meegegeven id blijft leidend", () => {
  const html = renderToStaticMarkup(React.createElement(Input, { label: "E-mail", name: "email", id: "login-email" }))
  assert.equal(attr(html, "input", "id"), "login-email")
  assert.equal(attr(html, "label", "for"), "login-email")
})

test("twee Inputs met dezelfde name krijgen verschillende id's", () => {
  const html = renderToStaticMarkup(
    React.createElement(React.Fragment, null,
      React.createElement(Input, { label: "A", name: "first_name" }),
      React.createElement(Input, { label: "B", name: "first_name" }))
  )
  const ids = [...html.matchAll(/<input\b[^>]*\bid="([^"]*)"/g)].map((m) => m[1])
  assert.equal(ids.length, 2)
  assert.notEqual(ids[0], ids[1])
})

test("NativeSelect: toegankelijke naam uit de placeholder", async () => {
  const NativeSelect = await loadNativeSelect()
  const html = renderToStaticMarkup(React.createElement(NativeSelect, { placeholder: "Land", name: "country" }))
  assert.equal(attr(html, "select", "aria-label"), "Land")
  const own = renderToStaticMarkup(React.createElement(NativeSelect, { placeholder: "Land", "aria-label": "Factuurland" }))
  assert.equal(attr(own, "select", "aria-label"), "Factuurland")
})

test("Checkbox: label wijst naar de checkbox (geen vaste id 'checkbox')", () => {
  const html = renderToStaticMarkup(React.createElement(CheckboxWithLabel, { label: "Factuuradres gelijk aan verzendadres" }))
  const id = attr(html, "button", "id")
  assert.ok(id && id !== "checkbox")
  assert.equal(attr(html, "label", "for"), id)
})
