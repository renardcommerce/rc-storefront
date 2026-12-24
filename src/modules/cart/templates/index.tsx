import { getT } from "@lib/i18n/server"
import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import { HttpTypes } from "@medusajs/types"

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  const t = getT()
  const count = cart?.items?.reduce((n, i) => n + i.quantity, 0) ?? 0

  return (
    <div className="py-6 small:py-12">
      <div className="content-container" data-testid="cart-container">
        {cart?.items?.length ? (
          <>
            <div className="mb-5 small:mb-8">
              <p className="eyebrow mb-2">{t("cart.order")}</p>
              <h1 className="text-h1 text-ink">{t("cart.title")}</h1>
              <p className="mt-1 text-small text-muted">
                {t(count === 1 ? "cart.itemOne" : "cart.itemMany", { aantal: count })}
              </p>
            </div>
            <div className="grid grid-cols-1 items-start gap-6 small:grid-cols-[minmax(0,1fr)_380px] small:gap-10">
              <div className="rounded-card bg-surface p-4 ring-1 ring-inset ring-line small:p-8">
                <ItemsTemplate cart={cart} />
              </div>
              {cart.region && (
                <div className="flex flex-col gap-y-4 small:sticky small:top-40">
                  <div className="rounded-card bg-surface p-5 ring-1 ring-inset ring-line small:p-8">
                    <Summary cart={cart as any} />
                  </div>
                  {!customer && <SignInPrompt />}
                </div>
              )}
            </div>
          </>
        ) : (
          <EmptyCartMessage />
        )}
      </div>
    </div>
  )
}

export default CartTemplate
