"use client"

import { useT } from "@lib/i18n/use-t"
import { useActionState } from "react"
import Input from "@modules/common/components/input"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { signup } from "@lib/data/customer"

// Link blijft visueel gelijk; het aanraakgebied is minimaal 44 px hoog.
const HIT_AREA =
  "underline relative after:content-[''] after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const t = useT()
  const [message, formAction] = useActionState(signup, null)

  return (
    <div className="flex w-full flex-col" data-testid="register-page">
      <p className="eyebrow mb-2">{t("account.title")}</p>
      <h1 className="text-h1 text-ink">{t("account.create")}</h1>
      <p className="mb-6 mt-2 text-body text-muted">
        {t("account.createText")}
      </p>
      <form className="w-full flex flex-col" action={formAction}>
        <div className="flex w-full flex-col gap-y-3">
          <Input
            label={t("field.firstName")}
            name="first_name"
            id="register-first-name"
            required
            autoComplete="given-name"
            data-testid="first-name-input"
          />
          <Input
            label={t("field.lastName")}
            name="last_name"
            id="register-last-name"
            required
            autoComplete="family-name"
            data-testid="last-name-input"
          />
          <Input
            label={t("field.email")}
            name="email"
            id="register-email"
            required
            type="email"
            autoComplete="email"
            data-testid="email-input"
          />
          <Input
            label={t("field.phoneOptional")}
            name="phone"
            id="register-phone"
            type="tel"
            autoComplete="tel"
            data-testid="phone-input"
          />
          <Input
            label={t("field.password")}
            name="password"
            id="register-password"
            required
            type="password"
            autoComplete="new-password"
            data-testid="password-input"
          />
        </div>
        <ErrorMessage
          error={typeof message === "string" ? message : null}
          data-testid="register-error"
        />
        <p className="mt-5 text-small text-muted">
          {t("account.agree1")}{" "}
          <LocalizedClientLink
            href="/content/privacybeleid"
            className={HIT_AREA}
          >
            {t("checkout.privacy")}
          </LocalizedClientLink>{" "}
          {t("account.agree2")}{" "}
          <LocalizedClientLink
            href="/content/algemene-voorwaarden"
            className={HIT_AREA}
          >
            {t("checkout.terms")}
          </LocalizedClientLink>{" "}
          {t("account.agree3")}
        </p>
        <SubmitButton
          className="mt-4 w-full min-h-[3.25rem]"
          data-testid="register-button"
        >
          {t("account.create")}
        </SubmitButton>
      </form>
      <p className="mt-6 border-t border-line pt-5 text-center text-small text-muted">
        {t("account.haveAccount")}{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          className="font-semibold text-ink underline underline-offset-4 hover:text-gold-ink -my-3 inline-flex min-h-tap min-w-tap items-center"
        >
          {t("account.logIn")}
        </button>
      </p>
    </div>
  )
}

export default Register
