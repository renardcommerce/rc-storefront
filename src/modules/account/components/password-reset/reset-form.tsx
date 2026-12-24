"use client"

import { Known } from "@modules/i18n/t"
import { useT } from "@lib/i18n/use-t"
import { resetPassword } from "@lib/data/password-reset"
import { PASSWORD_MIN_LENGTH } from "@lib/util/password-reset"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useActionState } from "react"

export default function ResetPasswordForm({ token, email }: { token: string; email: string }) {
  const t = useT()
  const [state, formAction] = useActionState(resetPassword, null)

  return (
    <div className="max-w-sm w-full" data-testid="password-reset-page">
      <h1 className="mb-3 text-h1 text-ink">{t("account.newPasswordTitle")}</h1>
      {state?.ok ? (
        <>
          <p className="text-base text-ink" role="status" data-testid="password-reset-success">
            <Known text={state.message} />

          </p>
          <LocalizedClientLink href="/account" className="mt-4 inline-flex min-h-tap items-center font-semibold text-ink underline underline-offset-4 hover:text-gold-ink">
            {t("account.toLogin")}
          </LocalizedClientLink>
        </>
      ) : !token ? (
        <>
          <ErrorMessage error={t("account.linkInvalid")} data-testid="password-reset-error" />
          <LocalizedClientLink href="/wachtwoord-vergeten" className="mt-4 inline-flex min-h-tap items-center font-semibold text-ink underline underline-offset-4 hover:text-gold-ink">
            {t("account.requestLink")}
          </LocalizedClientLink>
        </>
      ) : (
        <form action={formAction} className="flex flex-col gap-y-2">
          {email && <p className="text-body text-muted mb-2">{t("account.for")} {email}</p>}
          <input type="hidden" name="token" value={token} />
          <input type="hidden" name="email" value={email} />
          <Input label={t("account.newPasswordMin", { aantal: PASSWORD_MIN_LENGTH })} name="password" type="password" autoComplete="new-password" required data-testid="password-input" />
          <Input label={t("account.repeatPassword")} name="confirm_password" type="password" autoComplete="new-password" required data-testid="password-confirm-input" />
          <ErrorMessage error={state?.message} data-testid="password-reset-error" />
          <SubmitButton className="w-full mt-4 min-h-[44px]" data-testid="password-reset-submit">
            {t("account.savePassword")}
          </SubmitButton>
        </form>
      )}
    </div>
  )
}
