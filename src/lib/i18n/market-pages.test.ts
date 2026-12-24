import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"

const ROOT = "src/app/[countryCode]"
const pages = (readdirSync(ROOT, { recursive: true }) as string[])
  .map((f) => join(ROOT, f))
  .filter((f) => /[\\/](page|layout)\.tsx$/.test(f) && !f.includes("stijlgids"))

test("elke pagina en layout zet de taal, vóór de eerste vertaling", () => {
  assert.ok(pages.length > 20, `${pages.length} pagina's gevonden`)
  for (const f of pages) {
    const s = readFileSync(f, "utf8")
    const body = s.slice(s.search(/export default (async )?function/))
    const set = body.indexOf("setMarket(")
    assert.ok(set > 0, `${f}: setMarket ontbreekt`)
    const eerste = body.search(/\bget(T|Lang)\(\)/)
    assert.ok(eerste === -1 || eerste > set, `${f}: getT() vóór setMarket()`)
    // generateMetadata kan los van de pagina lopen en moet de taal zelf bepalen
    const meta = s.match(/export async function generateMetadata[\s\S]*?\n}\r?\n/)?.[0] ?? ""
    if (/\bget(T|Lang)\(\)/.test(meta)) assert.match(meta, /setMarket\(/, `${f}: generateMetadata`)
  }
})
