import { Metadata } from "next"
import { notFound } from "next/navigation"

import { listHomeProducts } from "@lib/data/home"
import { getRegion } from "@lib/data/regions"
import { fieldClass } from "@modules/common/components/ui"
import { Badge, Card, RcButton, SectionHeading } from "@modules/common/components/ui"
import ProductPreview from "@modules/products/components/product-preview"
import { ArrowRight, Check, ShoppingBag } from "lucide-react"

// Interne stijlgids: niet gelinkt, nooit indexeren.
export const metadata: Metadata = {
  title: "Stijlgids | RC Choice",
  robots: { index: false, follow: false },
}

const swatches = [
  ["paper", "Paginagrond", "bg-paper"],
  ["bone", "Vlakken & foto's", "bg-bone"],
  ["surface", "Kaarten & velden", "bg-surface"],
  ["line", "Randen", "bg-line"],
  ["ink", "Tekst & hoofdknop", "bg-ink"],
  ["muted", "Secundaire tekst", "bg-muted"],
  ["gold", "Accent (niet voor tekst op licht)", "bg-gold"],
  ["gold-ink", "Goud als tekst op licht", "bg-gold-ink"],
] as const

export default async function Stijlgids(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const region = await getRegion(countryCode)
  if (!region) notFound()
  const { products } = await listHomeProducts(region).catch(() => ({
    products: [],
  }))

  return (
    <div className="content-container py-section">
      <SectionHeading as="h1" eyebrow="RC CHOICE · Design-basis" title="Stijlgids" />
      <p className="mt-3 max-w-prose text-body text-muted">
        Kleuren, typografie en componenten uit één token-bestand. Alles in de
        shop gebruikt deze bouwstenen.
      </p>

      {/* Kleuren */}
      <section className="mt-section">
        <SectionHeading eyebrow="Kleur" title="Palet" />
        <ul className="mt-6 grid grid-cols-2 gap-3 small:grid-cols-4">
          {swatches.map(([name, use, cls]) => (
            <li key={name} className="overflow-hidden rounded-card ring-1 ring-inset ring-line bg-surface">
              <div className={`h-16 border-b border-line ${cls}`} />
              <div className="p-3">
                <p className="text-small font-semibold text-ink">{name}</p>
                <p className="text-small text-muted">{use}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Typografie */}
      <section className="mt-section">
        <SectionHeading eyebrow="Typografie" title="Montserrat, vloeiende koppen" />
        <div className="mt-6 space-y-4">
          <p className="text-display text-ink">De juiste kabel.</p>
          <p className="text-h1 text-ink">Kop 1 — Productnaam</p>
          <p className="text-h2 text-ink">Kop 2 — Sectietitel</p>
          <p className="text-h3 text-ink">Kop 3 — Bloktitel</p>
          <p className="max-w-prose text-body text-ink">
            Broodtekst 15 px. Betrouwbare HDMI-, DisplayPort-, USB- en
            netwerkkabels voor thuis en kantoor.
          </p>
          <p className="text-small text-muted">Kleine tekst 13 px — btw, levering, voetnoten.</p>
          <p className="eyebrow">Eyebrow · label</p>
          <p className="text-body">
            <a href="#" className="font-semibold text-gold-ink underline underline-offset-4">
              Gouden link op licht
            </a>
          </p>
        </div>
      </section>

      {/* Knoppen */}
      <section className="mt-section">
        <SectionHeading eyebrow="Componenten" title="Knoppen" />
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <RcButton size="lg">
            <ShoppingBag size={18} aria-hidden="true" /> In winkelwagen
          </RcButton>
          <RcButton variant="secondary" size="lg">Bekijk details</RcButton>
          <RcButton variant="ghost">
            Bekijk alles <ArrowRight size={16} aria-hidden="true" />
          </RcButton>
          <RcButton disabled>Niet beschikbaar</RcButton>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-panel bg-ink p-5">
          <RcButton variant="accent" size="lg">
            Bekijk alle producten <ArrowRight size={18} aria-hidden="true" />
          </RcButton>
          <span className="text-small text-paper/80">Accentknop alleen op donker</span>
        </div>
      </section>

      {/* Badges */}
      <section className="mt-section">
        <SectionHeading eyebrow="Componenten" title="Badges" />
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge tone="success"><Check size={14} aria-hidden="true" /> Op voorraad</Badge>
          <Badge tone="gold">Gratis verzending</Badge>
          <Badge tone="neutral">4K 60Hz</Badge>
          <Badge tone="dark">Nieuw</Badge>
          <Badge tone="danger">Uitverkocht</Badge>
        </div>
      </section>

      {/* Velden */}
      <section className="mt-section">
        <SectionHeading eyebrow="Componenten" title="Invoervelden" />
        <form className="mt-6 grid max-w-xl gap-4" action="#">
          <label className="grid gap-1.5">
            <span className="text-small font-semibold text-ink">E-mailadres</span>
            <input type="email" placeholder="naam@voorbeeld.nl" className={fieldClass} />
          </label>
          <label className="grid gap-1.5">
            <span className="text-small font-semibold text-ink">Postcode</span>
            <input aria-invalid="true" defaultValue="12AB" className={fieldClass} />
            <span className="text-small text-danger">Vul een geldige postcode in.</span>
          </label>
          <label className="grid gap-1.5">
            <span className="text-small font-semibold text-ink">Land</span>
            <select className={fieldClass} defaultValue="nl">
              <option value="nl">Nederland</option>
              <option value="be">België</option>
            </select>
          </label>
        </form>
      </section>

      {/* Kaarten */}
      <section className="mt-section">
        <SectionHeading
          eyebrow="Componenten"
          title="Kaarten met echte producten"
          action={<RcButton variant="ghost" href="/store">Bekijk alles <ArrowRight size={16} aria-hidden="true" /></RcButton>}
        />
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 small:grid-cols-4 small:gap-x-6">
          {products.slice(0, 4).map((p) => (
            <li key={p.id}>
              <ProductPreview product={p} region={region} />
            </li>
          ))}
        </ul>
        <Card className="mt-6 p-5 small:p-6">
          <p className="text-h3 text-ink">Overzicht</p>
          <dl className="mt-3 grid grid-cols-2 gap-y-1 text-body">
            <dt className="text-muted">Subtotaal</dt><dd className="text-right">€ 21,95</dd>
            <dt className="text-muted">Verzending</dt><dd className="text-right text-success font-semibold">Gratis</dd>
          </dl>
        </Card>
      </section>
    </div>
  )
}
