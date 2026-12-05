import { ReactNode } from "react"

// Koptekst voor store-, categorie- en collectiepagina's: label, titel en
// (optioneel) een omschrijving.
const PageHeader = ({
  eyebrow,
  title,
  titleTestId,
  children,
}: {
  eyebrow: string
  title: string
  titleTestId?: string
  children?: ReactNode
}) => (
  <div className="mb-5 small:mb-8">
    <p className="eyebrow mb-2">{eyebrow}</p>
    <h1 className="text-h1 text-ink" data-testid={titleTestId}>
      {title}
    </h1>
    {children}
  </div>
)

export default PageHeader
