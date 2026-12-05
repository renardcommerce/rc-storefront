"use client"

import { requestPasswordReset } from "@lib/data/password-reset"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useActionState } from "react"

export default function RequestResetForm() {
  const [state, formAction] = useActionState(requestPasswordReset, null)

  return (
    <div className="max-w-sm w-full" data-testid="password-forgot-page">
      <h1 className="mb-3 text-h1 text-ink">Wachtwoord vergeten</h1>
      <p className="text-body text-muted mb-6">
        Vul je e-mailadres in. Je ontvangt een link om een nieuw wachtwoord in te stellen.
      </p>
      {state?.ok ? (
        <p className="text-base text-ink" role="status" data-testid="password-forgot-success">
          {state.message}
        </p>
      ) : (
        <form action={formAction} className="flex flex-col gap-y-2">
          <Input label="E-mail" name="email" type="email" autoComplete="email" required data-testid="email-input" />
          <ErrorMessage error={state?.message} data-testid="password-forgot-error" />
          <SubmitButton className="w-full mt-4 min-h-[44px]" data-testid="password-forgot-submit">
            Stuur mij een link
          </SubmitButton>
        </form>
      )}
      <LocalizedClientLink href="/account" className="mt-4 inline-flex min-h-tap items-center font-semibold text-ink underline underline-offset-4 hover:text-gold-ink">
        Terug naar inloggen
      </LocalizedClientLink>
    </div>
  )
}
