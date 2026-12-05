"use client"

import { CheckCircle2, Mail, Printer, TriangleAlert } from "lucide-react"
import { useActionState, useEffect, useId, useRef, useState } from "react"
import { useFormStatus } from "react-dom"

import { submitWithdrawal, WithdrawalState } from "@lib/data/withdrawal"
import {
  buttonClass,
  cardClass,
  fieldClass,
} from "@modules/common/components/ui/styles"

type Props = {
  defaultOrder?: string
  defaultEmail?: string
  serviceEmail: string
}

const initial: WithdrawalState = { status: "idle" }

function ConfirmButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className={buttonClass("primary", "lg", "w-full small:w-auto")}
      data-testid="withdrawal-confirm"
    >
      {pending ? "Bezig met versturen…" : "Ontbinding bevestigen"}
    </button>
  )
}

function Field({
  name,
  label,
  hint,
  error,
  defaultValue,
  required,
  type = "text",
  textarea,
  autoComplete,
}: {
  name: string
  label: string
  hint?: string
  error?: string
  defaultValue?: string
  required?: boolean
  type?: string
  textarea?: boolean
  autoComplete?: string
}) {
  const id = useId()
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`]
    .filter(Boolean)
    .join(" ")
  const common = {
    id,
    name,
    defaultValue,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
  }
  return (
    <div className="flex flex-col gap-y-1.5">
      <label htmlFor={id} className="text-small font-semibold text-ink">
        {label}
        {required ? (
          <span className="text-danger" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (niet verplicht)</span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-small text-muted">
          {hint}
        </p>
      )}
      {textarea ? (
        <textarea
          {...common}
          rows={3}
          maxLength={1000}
          className={`${fieldClass} py-3`}
        />
      ) : (
        <input
          {...common}
          type={type}
          autoComplete={autoComplete}
          maxLength={type === "email" ? 200 : 120}
          className={fieldClass}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="text-small font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

export default function WithdrawalForm({
  defaultOrder = "",
  defaultEmail = "",
  serviceEmail,
}: Props) {
  const [state, action] = useActionState(submitWithdrawal, initial)
  // Stap 1: knop "Hier de overeenkomst ontbinden". Vanuit het account (bestelnummer
  // al bekend) staat het formulier meteen open.
  const [open, setOpen] = useState(Boolean(defaultOrder))
  const resultRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (state.status === "sent" || state.status === "not_sent") {
      resultRef.current?.focus()
    } else if (state.status === "invalid") {
      // Naar het eerste veld met een fout (of de melding bovenaan).
      const first = document.querySelector<HTMLElement>(
        '[data-testid="withdrawal-form"] [aria-invalid="true"]'
      )
      ;(first ?? formRef.current)?.focus()
    }
  }, [state])

  if (state.status === "sent") {
    return (
      <section
        className={cardClass(false, "print-sheet flex flex-col gap-y-4 p-5 small:p-8")}
        aria-labelledby="withdrawal-done"
        data-testid="withdrawal-sent"
      >
        <CheckCircle2 size={32} className="text-success" aria-hidden="true" />
        <h2
          id="withdrawal-done"
          ref={resultRef}
          tabIndex={-1}
          className="text-h2 text-ink focus:outline-none"
        >
          We hebben je ontbinding ontvangen
        </h2>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-body">
          <dt className="text-muted">Ontvangen op</dt>
          <dd className="font-semibold text-ink">{state.receivedAt}</dd>
          <dt className="text-muted">Kenmerk</dt>
          <dd className="break-all font-semibold text-ink">
            {state.reference}
          </dd>
        </dl>
        <p className="text-body text-ink/90">
          {state.customerMailed
            ? "Je krijgt een ontvangstbevestiging per e-mail. Daarin staat ook hoe je het product terugstuurt."
            : `We konden de bevestiging niet naar je e-mailadres sturen. Je verzoek is wel bij ons binnen. Bewaar of print deze pagina; vragen kun je mailen naar ${serviceEmail}.`}
        </p>
        <details className="rounded-field bg-bone px-4 py-3">
          <summary className="cursor-pointer font-semibold text-ink">
            Bekijk je verzoek en de vervolgstappen
          </summary>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-small text-ink/90">
            {state.summary}
          </pre>
        </details>
        <button
          type="button"
          onClick={() => window.print()}
          className={buttonClass("secondary", "md", "w-fit print:hidden")}
        >
          <Printer size={18} aria-hidden="true" /> Print of bewaar als pdf
        </button>
      </section>
    )
  }

  if (!open) {
    return (
      <div className={cardClass(false, "flex flex-col gap-y-4 p-5 small:p-8")}>
        <p className="text-body text-ink/90">
          Heb je online bij ons besteld en wil je binnen de bedenktijd van 14
          dagen van je aankoop af? Dat kan hier, zonder opgave van reden. Je
          hebt alleen je bestelnummer en e-mailadres nodig.
        </p>
        <button
          type="button"
          onClick={() => {
            setOpen(true)
            requestAnimationFrame(() => formRef.current?.focus())
          }}
          className={buttonClass("primary", "lg", "w-full small:w-fit")}
          data-testid="withdrawal-start"
        >
          Hier de overeenkomst ontbinden
        </button>
      </div>
    )
  }

  const v = state.values ?? {}
  const e = state.errors ?? {}

  return (
    <div className="flex flex-col gap-y-4">
      {state.status === "not_sent" && state.mailto && (
        <section
          role="alert"
          className="flex flex-col gap-y-3 rounded-card bg-danger-bg p-5 ring-1 ring-inset ring-danger/30"
          data-testid="withdrawal-not-sent"
        >
          <h2
            ref={resultRef}
            tabIndex={-1}
            className="flex items-center gap-2 text-h3 text-ink focus:outline-none"
          >
            <TriangleAlert size={20} className="text-danger" aria-hidden="true" />
            Je verzoek is nog niet bij ons binnen
          </h2>
          <p className="text-body text-ink/90">
            Automatisch versturen lukt op dit moment niet. Mail je verzoek
            daarom zelf: met de knop hieronder staat de e-mail al voor je
            klaar. Of mail naar{" "}
            <a
              href={`mailto:${serviceEmail}`}
              className="font-semibold underline underline-offset-4"
            >
              {serviceEmail}
            </a>
            .
          </p>
          <a
            href={state.mailto}
            className={buttonClass("primary", "md", "w-full small:w-fit")}
          >
            <Mail size={18} aria-hidden="true" /> Verzoek mailen
          </a>
        </section>
      )}

      <form
        action={action}
        noValidate
        className={cardClass(false, "flex flex-col gap-y-5 p-5 small:p-8")}
        aria-labelledby="withdrawal-form-title"
        data-testid="withdrawal-form"
      >
        <h2
          id="withdrawal-form-title"
          ref={formRef}
          tabIndex={-1}
          className="text-h3 text-ink focus:outline-none"
        >
          Overeenkomst ontbinden
        </h2>
        {state.message && (
          <p role="alert" className="text-small font-medium text-danger">
            {state.message}
          </p>
        )}
        <Field
          name="order_number"
          label="Bestelnummer"
          hint="Staat in je bevestigingsmail, bijvoorbeeld 1042."
          defaultValue={v.order_number ?? defaultOrder}
          error={e.orderNumber}
          required
        />
        <Field
          name="email"
          type="email"
          label="E-mailadres"
          hint="Het adres waarmee je hebt besteld. Hier sturen we de bevestiging naartoe."
          defaultValue={v.email ?? defaultEmail}
          error={e.email}
          autoComplete="email"
          required
        />
        <Field
          name="name"
          label="Naam"
          defaultValue={v.name}
          error={e.name}
          autoComplete="name"
          required
        />
        <Field
          name="products"
          label="Welke producten?"
          hint="Laat leeg als je de hele bestelling wilt ontbinden."
          defaultValue={v.products}
          textarea
        />
        <Field
          name="note"
          label="Opmerking"
          hint="Een reden opgeven hoeft niet."
          defaultValue={v.note}
          textarea
        />
        {/* Honeypot tegen spam: onzichtbaar voor bezoekers en schermlezers. */}
        <div aria-hidden="true" className="hidden">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <p className="text-small text-muted">
          Na bevestigen ontvang je direct een ontvangstbevestiging met datum en
          tijd per e-mail. Daarna stuur je het product binnen 14 dagen terug.
        </p>
        <ConfirmButton />
      </form>
    </div>
  )
}
