import { getT } from "@lib/i18n/server"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { buttonClass } from "@modules/common/components/ui/styles"

/**
 * E-mailadres en wachtwoord: de inloggegevens. Beide wijzigen niet via een formulier hier:
 * Medusa laat een klant zijn e-mailadres niet zelf wijzigen, en een nieuw wachtwoord loopt
 * via de bestaande herstelmail.
 */
export default function ProfileLogin({ email }: { email: string }) {
  const t = getT()
  return (
    <div className="flex flex-col gap-y-8 text-small-regular">
      <div className="flex flex-col gap-y-1" data-testid="account-email">
        <span className="uppercase text-ink">{t("field.email")}</span>
        <span className="break-all font-semibold" data-testid="current-info">
          {email}
        </span>
        <p className="text-muted">
          {t("account.emailChange")}{" "}
          <LocalizedClientLink href="/content/contact" className="text-ink underline underline-offset-4">
            {t("account.emailChangeLink")}
          </LocalizedClientLink>
        </p>
      </div>
      <div className="h-px w-full bg-line" />
      <div className="flex flex-wrap items-center justify-between gap-4" data-testid="account-password">
        <div className="flex flex-col gap-y-1">
          <span className="uppercase text-ink">{t("field.password")}</span>
          <p className="text-muted">{t("account.passwordChange")}</p>
        </div>
        <LocalizedClientLink href="/wachtwoord-vergeten" className={buttonClass("secondary", "md")}>
          {t("account.passwordChangeLink")}
        </LocalizedClientLink>
      </div>
    </div>
  )
}
