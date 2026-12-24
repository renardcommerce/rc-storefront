import { test } from "node:test"
import assert from "node:assert/strict"
import { faqJsonLd } from "./categories"
import { PRODUCT_TEXT_HANDLES, productText } from "./product-texts"

const spec = (handle: string, label: string) =>
  productText(handle)!.specs.find((s) => s.label === label)?.value

test("onbekend product: geen tekst", () => {
  assert.equal(productText("bestaat-niet"), null)
  assert.equal(productText(undefined), null)
})

test("de 14 bestelbare producten hebben tekst", () => {
  // Bron: de Google-feed van 21-12-2026 (14 producten per land).
  assert.equal(PRODUCT_TEXT_HANDLES.length, 14)
  assert.equal(new Set(PRODUCT_TEXT_HANDLES).size, 14)
})

test("elke producttekst: tabel, geschikt voor en 3 of 4 vragen", () => {
  for (const handle of PRODUCT_TEXT_HANDLES) {
    const t = productText(handle)!
    assert.match(handle, /^[a-z0-9-]+$/)
    assert.ok(t.specs.length >= 6, `${handle}: ${t.specs.length} specificaties`)
    const labels = t.specs.map((s) => s.label)
    assert.equal(new Set(labels).size, labels.length, `${handle}: dubbel label`)
    for (const s of t.specs) assert.ok(s.label && s.value, `${handle}: lege rij`)
    // Merk en EAN komen uit Medusa, niet uit deze tekst.
    assert.ok(!labels.includes("Merk") && !labels.includes("EAN"), `${handle}: Merk/EAN hoort hier niet`)
    assert.ok(t.suitableFor.length >= 3 && t.suitableFor.length <= 6, `${handle}: geschikt voor`)
    assert.ok(t.notFor.length >= 1 && t.notFor.length <= 3, `${handle}: niet geschikt voor`)
    assert.ok(t.faq.length >= 3 && t.faq.length <= 4, `${handle}: ${t.faq.length} vragen`)
    assert.equal(new Set(t.faq.map((f) => f.q)).size, t.faq.length, `${handle}: dubbele vraag`)
    for (const f of t.faq) {
      assert.ok(f.q.endsWith("?"), `${handle}: vraag zonder vraagteken: ${f.q}`)
      assert.ok(f.a.length >= 40, `${handle}: te kort antwoord op ${f.q}`)
    }
    const all = JSON.stringify(t)
    assert.doesNotMatch(all, /<[a-z/]/i, `${handle}: HTML in tekst`)
    assert.doesNotMatch(all, /€|op voorraad|uitverkocht|werkdag/i, `${handle}: prijs, voorraad of levertijd in tekst`)
  }
})

test("meta description: per product anders, 100 tot 155 tekens, klopt met de specs", () => {
  const metas = PRODUCT_TEXT_HANDLES.map((h) => productText(h)!.meta)
  assert.equal(new Set(metas).size, metas.length, "dubbele meta description")
  for (const handle of PRODUCT_TEXT_HANDLES) {
    const { meta } = productText(handle)!
    assert.ok(meta.length >= 100 && meta.length <= 155, `${handle}: ${meta.length} tekens`)
    assert.doesNotMatch(meta, /<|€|op voorraad|werkdag/i, handle)
    const lengte = handle.match(/-(\d+(?:-\d)?)-meter/)?.[1].replace("-", ",")
    if (lengte) assert.ok(meta.includes(`${lengte} meter`), `${handle}: lengte in meta`)
    const hz = handle.match(/4k-(\d+)hz/)?.[1]
    if (hz) assert.ok(meta.includes(`4K ${hz}Hz`), `${handle}: beeld in meta`)
  }
})

test("specificaties gelijk aan de producttitel", () => {
  // De handle is de titel in kleine letters; elke waarde hieronder staat erin.
  for (const handle of PRODUCT_TEXT_HANDLES) {
    const lengte = handle.match(/-(\d+(?:-\d)?)-meter/)?.[1].replace("-", ",")
    if (lengte) assert.equal(spec(handle, "Lengte"), `${lengte} m`, handle)
    if (handle.includes("cat8")) {
      assert.equal(spec(handle, "Categorie"), "CAT8", handle)
      assert.equal(spec(handle, "Snelheid"), "tot 40 Gbps", handle)
    }
    if (handle.includes("cat6")) {
      assert.equal(spec(handle, "Categorie"), "CAT6", handle)
      assert.equal(spec(handle, "Snelheid"), "tot 1000 Mbps", handle)
    }
    if (handle.includes("platte")) assert.equal(spec(handle, "Uitvoering"), "Plat", handle)
    if (handle.includes("ronde")) assert.equal(spec(handle, "Uitvoering"), "Rond", handle)
    if (handle.includes("zwart")) assert.equal(spec(handle, "Kleur"), "Zwart", handle)
    const beeld = handle.match(/-(4k)-(\d+hz)-/)
    if (beeld) assert.equal(spec(handle, "Beeld tot"), `4K ${beeld[2].replace("hz", "Hz")}`, handle)
    if (handle.includes("male-naar-hdmi-male")) assert.match(spec(handle, "Stekkers")!, /male naar HDMI male$/, handle)
    if (handle.includes("male-naar-hdmi-female")) assert.match(spec(handle, "Stekkers")!, /male naar HDMI female$/, handle)
    if (handle.startsWith("mini-displayport")) assert.match(spec(handle, "Aansluiting")!, /^Mini DisplayPort naar HDMI$/, handle)
    if (handle.startsWith("displayport-naar-hdmi")) assert.equal(spec(handle, "Aansluiting"), "DisplayPort naar HDMI", handle)
  }
})

test("specificaties gelijk aan de productomschrijving", () => {
  const koppel = "internet-kabel-koppelstuk-1-naar-2-rj45-naar-rj45-verlengstuk-2-stuks"
  assert.equal(spec(koppel, "Uitvoering"), "1 naar 2")
  assert.equal(spec(koppel, "Aantal"), "2 stuks")
  assert.equal(spec(koppel, "Lengte"), "circa 0,04 m")
  // een koppelstuk 1 naar 2 is geen switch
  assert.match(JSON.stringify(productText(koppel)), /geen netwerkswitch/)

  const vga = "displayport-naar-vga-adapter-kabel-full-hd-60hz-dp-male-naar-vga-female"
  assert.equal(spec(vga, "Beeld tot"), "Full HD 1080p, 60Hz")
  assert.equal(spec(vga, "Lengte"), "circa 0,15 m")
  assert.match(spec(vga, "Geluid")!, /^Nee/)

  // Lengte en kleur staan niet in de data van deze adapters: dan ook geen rij.
  for (const h of PRODUCT_TEXT_HANDLES.filter((x) => /hdmi-adapter/.test(x))) {
    assert.equal(spec(h, "Lengte"), undefined, h)
    assert.equal(spec(h, "Kleur"), undefined, h)
  }
  // De CAT6-nuance (10 Gbps op korte afstand) hoort niet op de productpagina.
  const cat6 = PRODUCT_TEXT_HANDLES.find((h) => h.includes("cat6"))!
  assert.doesNotMatch(JSON.stringify(productText(cat6)), /10 Gbps/)
})

test("FAQ-JSON-LD van een product: zelfde vragen als op de pagina", () => {
  const t = productText(PRODUCT_TEXT_HANDLES[0])!
  const ld = faqJsonLd(t.faq)
  assert.deepEqual(ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]), t.faq.map((f) => [f.q, f.a]))
})
