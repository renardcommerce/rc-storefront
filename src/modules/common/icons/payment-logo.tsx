// Officiële betaalmethode-logo's van Mollie (public/payment-methods/*.svg,
// lokaal geserveerd: geen verzoeken naar mollie.com vanuit de browser).
// Decoratief: de naam van de methode staat er altijd als tekst naast.
export type PaymentLogoName =
  | "ideal"
  | "bancontact"
  | "creditcard"
  | "applepay"
  | "googlepay"
  | "paypal"

const PaymentLogo = ({ name }: { name: PaymentLogoName }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={`/payment-methods/${name}.svg`}
    alt=""
    aria-hidden="true"
    width={32}
    height={24}
    className="h-6 w-8 shrink-0"
    loading="lazy"
    decoding="async"
  />
)

export default PaymentLogo
