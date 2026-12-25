import { getT } from "@lib/i18n/server"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

// Compacte regel onder het overzicht: geen blok vóór de artikelen.
const SignInPrompt = () => {
  const t = getT()
  return (
    <p className="px-1 text-small text-muted">
      {t("cart.haveAccount")}{" "}
      <LocalizedClientLink
        href="/account"
        className="py-3 font-semibold text-ink underline underline-offset-4 hover:text-gold-ink"
        data-testid="sign-in-button"
      >
        {t("cart.logIn")}
      </LocalizedClientLink>{" "}
      {t("cart.fasterCheckout")}
    </p>
  )
}

export default SignInPrompt
