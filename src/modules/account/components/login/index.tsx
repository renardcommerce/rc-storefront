import { useT } from "@lib/i18n/use-t"
import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const t = useT()
  const [message, formAction] = useActionState(login, null)

  return (
    <div className="flex w-full flex-col" data-testid="login-page">
      <p className="eyebrow mb-2">{t("account.title")}</p>
      <h1 className="text-h1 text-ink">{t("account.logIn")}</h1>
      <p className="mb-6 mt-2 text-body text-muted">
        {t("account.logInText")}
      </p>
      <form className="w-full" action={formAction}>
        <div className="flex w-full flex-col gap-y-3">
          <Input
            label={t("field.email")}
            name="email"
            id="login-email"
            type="email"
            title={t("field.emailInvalid2")}
            autoComplete="email"
            required
            data-testid="email-input"
          />
          <Input
            label={t("field.password")}
            name="password"
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            data-testid="password-input"
          />
        </div>
        <LocalizedClientLink
          href="/wachtwoord-vergeten"
          className="mt-1 inline-flex min-h-tap items-center text-small text-ink underline underline-offset-4 hover:text-gold-ink"
          data-testid="forgot-password-link"
        >
          {t("account.forgot")}
        </LocalizedClientLink>
        <ErrorMessage error={message} data-testid="login-error-message" />
        <SubmitButton
          data-testid="sign-in-button"
          className="mt-4 w-full min-h-[3.25rem]"
        >
          {t("account.logIn")}
        </SubmitButton>
      </form>
      <p className="mt-6 border-t border-line pt-5 text-center text-small text-muted">
        {t("account.noAccount")}{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="font-semibold text-ink underline underline-offset-4 hover:text-gold-ink -my-3 inline-flex min-h-tap min-w-tap items-center"
          data-testid="register-button"
        >
          {t("account.create")}
        </button>
      </p>
    </div>
  )
}

export default Login
