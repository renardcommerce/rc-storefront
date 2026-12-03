"use client"

import { resetPassword } from "@lib/data/password-reset"
import { PASSWORD_MIN_LENGTH } from "@lib/util/password-reset"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useActionState } from "react"

export default function ResetPasswordForm({ token, email }: { token: string; email: string }) {
  const [state, formAction] = useActionState(resetPassword, null)

  return (
    <div className="max-w-sm w-full" data-testid="password-reset-page">
      <h1 className="text-2xl font-semibold text-ink mb-3">Nieuw wachtwoord instellen</h1>
      {state?.ok ? (
        <>
          <p className="text-base text-ink" role="status" data-testid="password-reset-success">
            {state.message}
          </p>
          <LocalizedClientLink href="/account" className="inline-flex items-center min-h-[44px] mt-4 underline">
            Naar inloggen
          </LocalizedClientLink>
        </>
      ) : !token ? (
        <>
          <ErrorMessage error="Deze link is ongeldig. Vraag een nieuwe link aan." data-testid="password-reset-error" />
          <LocalizedClientLink href="/wachtwoord-vergeten" className="inline-flex items-center min-h-[44px] mt-4 underline">
            Nieuwe link aanvragen
          </LocalizedClientLink>
        </>
      ) : (
        <form action={formAction} className="flex flex-col gap-y-2">
          {email && <p className="text-base text-grey-70 mb-2">Voor {email}</p>}
          <input type="hidden" name="token" value={token} />
          <input type="hidden" name="email" value={email} />
          <Input label={`Nieuw wachtwoord (min. ${PASSWORD_MIN_LENGTH} tekens)`} name="password" type="password" autoComplete="new-password" required data-testid="password-input" />
          <Input label="Herhaal nieuw wachtwoord" name="confirm_password" type="password" autoComplete="new-password" required data-testid="password-confirm-input" />
          <ErrorMessage error={state?.message} data-testid="password-reset-error" />
          <SubmitButton className="w-full mt-4 min-h-[44px]" data-testid="password-reset-submit">
            Wachtwoord opslaan
          </SubmitButton>
        </form>
      )}
    </div>
  )
}
