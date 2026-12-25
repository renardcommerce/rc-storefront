import { ReactNode } from "react"

import { buttonClass } from "@modules/common/components/ui/styles"

// Pagina voor 404 en andere "geen inhoud"-situaties in de RC CHOICE-stijl.
export const primaryButtonClass = buttonClass("primary", "lg")
export const secondaryButtonClass = buttonClass("secondary", "lg")

const StatusPage = ({
  code,
  eyebrow,
  title,
  text,
  children,
  testId,
}: {
  /** Groot decoratief getal, bv. "404". */
  code?: string
  eyebrow: ReactNode
  title: ReactNode
  text: ReactNode
  /** Knoppen (gebruik primaryButtonClass / secondaryButtonClass). */
  children?: ReactNode
  testId?: string
}) => (
  <section
    className="content-container flex min-h-[60vh] flex-col justify-center py-12 small:py-24"
    data-testid={testId}
  >
    {code && (
      <p
        aria-hidden="true"
        className="mb-2 select-none text-[5.5rem] font-semibold leading-none tracking-tight text-muted/80 small:text-[10rem]"
      >
        {code}
      </p>
    )}
    <p className="eyebrow mb-2">{eyebrow}</p>
    <h1 className="max-w-2xl text-h1 text-ink">{title}</h1>
    <p className="mt-4 max-w-xl text-body text-muted">{text}</p>
    {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
  </section>
)

export default StatusPage
