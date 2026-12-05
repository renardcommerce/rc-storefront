import LocalizedClientLink from "@modules/common/components/localized-client-link"

// Compacte regel onder het overzicht: geen blok vóór de artikelen.
const SignInPrompt = () => {
  return (
    <p className="px-1 text-small text-muted">
      Heb je een account?{" "}
      <LocalizedClientLink
        href="/account"
        className="inline-flex min-h-tap items-center font-semibold text-ink underline underline-offset-4 hover:text-gold-ink"
        data-testid="sign-in-button"
      >
        Log in
      </LocalizedClientLink>{" "}
      voor een snellere checkout.
    </p>
  )
}

export default SignInPrompt
