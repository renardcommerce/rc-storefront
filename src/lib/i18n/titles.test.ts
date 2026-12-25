import assert from "node:assert/strict"
import { test } from "node:test"

import { localItems, localProduct } from "./catalog"
import { translateTitle } from "./titles"

// Eén titel per patroon uit Medusa (166 producten, 25-12-2026).
const VOORBEELDEN: [string, string, string, string][] = [
  ["Internetkabel - CAT6 Ethernet Netwerk tot 1000Mbps - RJ45 Platte UTP Kabel - Wit - 0.5 Meter", "Câble réseau CAT6 - Ethernet jusqu'à 1000 Mbps - Câble UTP plat RJ45 - Blanc - 0,5 mètre", "CAT6 network cable - Ethernet up to 1000 Mbps - Flat RJ45 UTP cable - White - 0.5 metres", "CAT6 Netzwerkkabel - Ethernet bis 1000 Mbps - Flaches RJ45-UTP-Kabel - Weiß - 0,5 Meter"],
  ["Internetkabel - CAT7 Ethernet Netwerk tot 10Gbps - RJ45 Platte UTP Kabel - Zwart - 1,5 Meter", "Câble réseau CAT7 - Ethernet jusqu'à 10 Gbps - Câble UTP plat RJ45 - Noir - 1,5 mètre", "CAT7 network cable - Ethernet up to 10 Gbps - Flat RJ45 UTP cable - Black - 1.5 metres", "CAT7 Netzwerkkabel - Ethernet bis 10 Gbps - Flaches RJ45-UTP-Kabel - Schwarz - 1,5 Meter"],
  ["Internet Kabel Koppelstuk - 1 naar 1 - RJ45 naar RJ45 - Verlengstuk - 2 Stuks", "Coupleur pour câble réseau - 1 vers 1 - RJ45 vers RJ45 - Prolongateur - 2 pièces", "Network cable coupler - 1 to 1 - RJ45 to RJ45 - Extender - 2 pieces", "Kupplung für Netzwerkkabel - 1 auf 1 - RJ45 auf RJ45 - Verlängerung - 2 Stück"],
  ["HDMI naar DisplayPort Kabel - 4K 60Hz - 1.8 Meter - USB Voeding - Actieve Nylon Kabel", "Câble HDMI vers DisplayPort - 4K 60Hz - 1,8 mètre - Alimentation USB - Câble actif en nylon", "HDMI to DisplayPort cable - 4K 60Hz - 1.8 metres - USB powered - Active nylon cable", "HDMI-auf-DisplayPort-Kabel - 4K 60Hz - 1,8 Meter - USB-Stromversorgung - Aktives Nylonkabel"],
  ["USB C naar HDMI Adapter - 4K 60 Hz - Aluminium - USB-C Female naar HDMI Male", "Adaptateur USB-C vers HDMI - 4K 60Hz - Aluminium - USB-C femelle vers HDMI mâle", "USB-C to HDMI adapter - 4K 60Hz - Aluminium - USB-C female to HDMI male", "USB-C-auf-HDMI-Adapter - 4K 60Hz - Aluminium - USB-C-Buchse auf HDMI-Stecker"],
  ["USB 3.0 Verlengkabel - 5Gbps - Sterk en Flexibel Nylon Kabel - 2 Meter", "Rallonge USB 3.0 - 5 Gbps - Nylon solide et flexible - 2 mètres", "USB 3.0 extension cable - 5 Gbps - Strong, flexible nylon - 2 metres", "USB-3.0-Verlängerungskabel - 5 Gbps - Robustes, flexibles Nylon - 2 Meter"],
  ["USB 3.0 naar Ethernet Adapter Kabel - Gigabit LAN 1000 Mbps - Sterk en Flexibel Nylon", "Câble adaptateur USB 3.0 vers Ethernet - LAN Gigabit 1000 Mbps - Nylon solide et flexible", "USB 3.0 to Ethernet adapter cable - Gigabit LAN 1000 Mbps - Strong, flexible nylon", "USB-3.0-auf-Ethernet-Adapterkabel - Gigabit-LAN 1000 Mbps - Robustes, flexibles Nylon"],
  ["USB-C en USB A naar USB B Printerkabel - USB 2.0 - 1 Meter - Sterk en Flexibel Nylon", "Câble d'imprimante USB-C et USB-A vers USB-B - USB 2.0 - 1 mètre - Nylon solide et flexible", "USB-C and USB-A to USB-B printer cable - USB 2.0 - 1 metre - Strong, flexible nylon", "USB-C- und USB-A-auf-USB-B-Druckerkabel - USB 2.0 - 1 Meter - Robustes, flexibles Nylon"],
  ["Micro HDMI naar HDMI Kabel - 4K 60Hz - 3 Meter - Sterk en Flexibel Nylon", "Câble Micro HDMI vers HDMI - 4K 60Hz - 3 mètres - Nylon solide et flexible", "Micro HDMI to HDMI cable - 4K 60Hz - 3 metres - Strong, flexible nylon", "Micro-HDMI-auf-HDMI-Kabel - 4K 60Hz - 3 Meter - Robustes, flexibles Nylon"],
]

test("producttitels zonder eigen vertaling: elk patroon in het Frans, Engels en Duits", () => {
  for (const [nl, fr, en, de] of VOORBEELDEN) {
    assert.equal(translateTitle(nl, "fr"), fr)
    assert.equal(translateTitle(nl, "en"), en)
    assert.equal(translateTitle(nl, "de"), de)
    assert.equal(translateTitle(nl, "nl"), null)
  }
})

test("onbekend deel: de hele titel blijft Nederlands, nooit half vertaald", () => {
  assert.equal(translateTitle("HDMI naar HDMI Kabel - Extra stevig - 1 Meter", "fr"), null)
})

test("product en winkelwagenregel krijgen de vertaalde naam; specificaties blijven kloppen", () => {
  const title = "HDMI naar HDMI Kabel - 8K 60Hz - 2 Meter - Sterk en Flexibel Nylon"
  const p = localProduct({ handle: "x", title, description: "<p>Nederlandse tekst</p>", metadata: null } as any, "fr") as any
  assert.equal(p.title, "Câble HDMI vers HDMI - 8K 60Hz - 2 mètres - Nylon solide et flexible")
  assert.doesNotMatch(p.description, /Nederlandse/)
  assert.match(p.description, /<li>2 mètres<\/li>/)
  assert.ok(p.metadata.lengte)
  const o = localItems({ items: [{ title, product_title: title, product_handle: "x" }] }, "en")
  assert.equal(o.items[0].title, "HDMI to HDMI cable - 8K 60Hz - 2 metres - Strong, flexible nylon")
  assert.equal((localProduct({ title } as any, "nl") as any).title, title)
})
