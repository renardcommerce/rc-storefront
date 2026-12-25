"use client"

import MarketField from "@modules/i18n/market-field"
import { Known } from "@modules/i18n/t"
import { useT } from "@lib/i18n/use-t"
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
  const t = useT()
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className={buttonClass("primary", "lg", "w-full small:w-auto")}
      data-testid="withdrawal-confirm"
    >
      {pending ? t("withdraw.sending") : t("withdraw.confirm")}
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
  const t = useT()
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
          <span className="font-normal text-muted"> {t("withdraw.optional")}</span>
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
          <Known text={error} />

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
  const t = useT()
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
          {t("withdraw.received")}
        </h2>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-body">
          <dt className="text-muted">{t("withdraw.receivedOn")}</dt>
          <dd className="font-semibold text-ink">{state.receivedAt}</dd>
          <dt className="text-muted">{t("withdraw.reference")}</dt>
          <dd className="break-all font-semibold text-ink">
            {state.reference}
          </dd>
        </dl>
        <p className="text-body text-ink/90">
          {state.customerMailed
            ? t("withdraw.mailYes")
            : t("withdraw.mailNo", { email: serviceEmail })}
        </p>
        <details className="rounded-field bg-bone px-4 py-3">
          <summary className="cursor-pointer font-semibold text-ink">
            {t("withdraw.view")}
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
          <Printer size={18} aria-hidden="true" /> {t("withdraw.print")}
        </button>
      </section>
    )
  }

  if (!open) {
    return (
      <div className={cardClass(false, "flex flex-col gap-y-4 p-5 small:p-8")}>
        <p className="text-body text-ink/90">
          {t("withdraw.intro")}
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
          {t("order.withdrawHere")}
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
            {t("withdraw.notReceived")}
          </h2>
          <p className="text-body text-ink/90">
            {t("withdraw.mailSelf")}{" "}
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
            <Mail size={18} aria-hidden="true" /> {t("withdraw.mailButton")}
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
        <MarketField />
        <h2
          id="withdrawal-form-title"
          ref={formRef}
          tabIndex={-1}
          className="text-h3 text-ink focus:outline-none"
        >
          {t("withdraw.title")}
        </h2>
        {state.message && (
          <p role="alert" className="text-small font-medium text-danger">
            <Known text={state.message} />

          </p>
        )}
        <Field
          name="order_number"
          label={t("order.number")}
          hint={t("withdraw.numberHint")}
          defaultValue={v.order_number ?? defaultOrder}
          error={e.orderNumber}
          required
        />
        <Field
          name="email"
          type="email"
          label={t("field.emailAddress")}
          hint={t("withdraw.emailHint")}
          defaultValue={v.email ?? defaultEmail}
          error={e.email}
          autoComplete="email"
          required
        />
        <Field
          name="name"
          label={t("field.name")}
          defaultValue={v.name}
          error={e.name}
          autoComplete="name"
          required
        />
        <Field
          name="products"
          label={t("withdraw.which")}
          hint={t("withdraw.whichHint")}
          defaultValue={v.products}
          textarea
        />
        <Field
          name="note"
          label={t("withdraw.remark")}
          hint={t("withdraw.remarkHint")}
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
          {t("withdraw.after")}
        </p>
        <ConfirmButton />
      </form>
    </div>
  )
}
