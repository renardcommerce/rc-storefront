"use server"

import { localItems } from "@lib/i18n/catalog"
import { getLang } from "@lib/i18n/server"
import { sdk } from "@lib/config"
import { countryOf, marketForCountry } from "@lib/i18n/markets"
import medusaError from "@lib/util/medusa-error"
import { cartErrorMessage } from "@lib/util/stock"
import { HttpTypes } from "@medusajs/types"
import { revalidateTag } from "next/cache"
import { redirect } from "next/navigation"
import {
  getAuthHeaders,
  getCacheOptions,
  getCacheTag,
  getCartId,
  getMarketCookie,
  removeCartId,
  removeMarketCookie,
  setCartId,
  setMarketCookie,
} from "./cookies"
import { getRegion } from "./regions"
import { getLocale } from "@lib/data/locale-actions"
import { taxCountryUpdate } from "@lib/util/cart-address"
import { isUsableCart } from "@lib/util/cart-state"

/**
 * Retrieves a cart by its ID. If no ID is provided, it will use the cart ID from the cookies.
 * @param cartId - optional - The ID of the cart to retrieve.
 * @returns The cart object if found, or null if not found.
 */
export async function retrieveCart(cartId?: string, fields?: string) {
  const id = cartId || (await getCartId())
  fields ??=
    "*items, *region, *items.product, *items.variant, *items.thumbnail, *items.metadata, +items.total, *promotions, +shipping_methods.name, +completed_at"

  if (!id) {
    return null
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  const next = {
    ...(await getCacheOptions("carts")),
  }

  return await sdk.client
    .fetch<HttpTypes.StoreCartResponse>(`/store/carts/${id}`, {
      method: "GET",
      query: {
        fields,
      },
      headers,
      next,
      cache: "force-cache",
    })
    // Een afgeronde cart (al besteld) telt niet meer als winkelwagen.
    .then(({ cart }: { cart: HttpTypes.StoreCart }) =>
      isUsableCart(cart) ? localItems(cart, getLang()) : null
    )
    .catch(() => null)
}

export async function getOrSetCart(marketCode: string) {
  const countryCode = countryOf(marketCode)
  const region = await getRegion(countryCode)

  if (!region) {
    throw new Error(`Geen regio gevonden voor landcode: ${countryCode}`)
  }

  let cart = await retrieveCart(
    undefined,
    "id,region_id,completed_at,shipping_address.country_code,shipping_address.address_1"
  )

  const headers = {
    ...(await getAuthHeaders()),
  }

  if (!cart) {
    const locale = await getLocale()
    // Verzendland meteen meegeven: zonder land rekent Medusa geen btw uit.
    const country = taxCountryUpdate(null, countryCode)
    const cartResp = await sdk.store.cart.create(
      {
        region_id: region.id,
        locale: locale || undefined,
        ...(country ? { shipping_address: { country_code: country } } : {}),
      },
      {},
      headers
    )
    cart = cartResp.cart

    await setCartId(cart.id)

    const cartCacheTag = await getCacheTag("carts")
    revalidateTag(cartCacheTag)
    return cart
  }

  const update: HttpTypes.StoreUpdateCart = {}
  if (cart.region_id !== region.id) {
    update.region_id = region.id
  }
  // Oudere carts zonder land (btw 0) alsnog een land geven; een door de
  // klant ingevuld adres blijft staan.
  const country = taxCountryUpdate(cart, countryCode)
  if (country) {
    update.shipping_address = { country_code: country }
  }
  if (Object.keys(update).length) {
    await sdk.store.cart.update(cart.id, update, {}, headers)
    const cartCacheTag = await getCacheTag("carts")
    revalidateTag(cartCacheTag)
  }

  return cart
}

export async function updateCart(data: HttpTypes.StoreUpdateCart) {
  const cartId = await getCartId()

  if (!cartId) {
    throw new Error("Geen winkelwagen gevonden. Maak eerst een winkelwagen aan voordat je deze bijwerkt")
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.store.cart
    .update(cartId, data, {}, headers)
    .then(async ({ cart }: { cart: HttpTypes.StoreCart }) => {
      const cartCacheTag = await getCacheTag("carts")
      revalidateTag(cartCacheTag)

      const fulfillmentCacheTag = await getCacheTag("fulfillment")
      revalidateTag(fulfillmentCacheTag)

      return cart
    })
    .catch(medusaError)
}

export type CartActionResult = { error: string } | undefined

export async function addToCart({
  variantId,
  quantity,
  countryCode,
}: {
  variantId: string
  quantity: number
  countryCode: string
}): Promise<CartActionResult> {
  if (!variantId) {
    throw new Error("Variant-ID ontbreekt bij het toevoegen aan de winkelwagen")
  }

  const cart = await getOrSetCart(countryCode)

  if (!cart) {
    throw new Error("Winkelwagen ophalen of aanmaken is mislukt")
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  return await sdk.store.cart
    .createLineItem(
      cart.id,
      {
        variant_id: variantId,
        quantity,
      },
      {},
      headers
    )
    .then(async () => {
      const cartCacheTag = await getCacheTag("carts")
      revalidateTag(cartCacheTag)

      const fulfillmentCacheTag = await getCacheTag("fulfillment")
      revalidateTag(fulfillmentCacheTag)
    })
    .then(() => undefined)
    .catch((error): CartActionResult => {
      console.error("addToCart:", error?.message)
      return { error: cartErrorMessage(error) }
    })
}

export async function updateLineItem({
  lineId,
  quantity,
}: {
  lineId: string
  quantity: number
}): Promise<CartActionResult> {
  if (!lineId) {
    throw new Error("Regel-ID ontbreekt bij het bijwerken van de winkelwagenregel")
  }

  const cartId = await getCartId()

  if (!cartId) {
    throw new Error("Winkelwagen-ID ontbreekt bij het bijwerken van de winkelwagenregel")
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  return await sdk.store.cart
    .updateLineItem(cartId, lineId, { quantity }, {}, headers)
    .then(async () => {
      const cartCacheTag = await getCacheTag("carts")
      revalidateTag(cartCacheTag)

      const fulfillmentCacheTag = await getCacheTag("fulfillment")
      revalidateTag(fulfillmentCacheTag)
    })
    .then(() => undefined)
    .catch((error): CartActionResult => {
      console.error("updateLineItem:", error?.message)
      return { error: cartErrorMessage(error) }
    })
}

export async function deleteLineItem(lineId: string) {
  if (!lineId) {
    throw new Error("Regel-ID ontbreekt bij het verwijderen van de winkelwagenregel")
  }

  const cartId = await getCartId()

  if (!cartId) {
    throw new Error("Winkelwagen-ID ontbreekt bij het verwijderen van de winkelwagenregel")
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  await sdk.store.cart
    .deleteLineItem(cartId, lineId, {}, headers)
    .then(async () => {
      const cartCacheTag = await getCacheTag("carts")
      revalidateTag(cartCacheTag)

      const fulfillmentCacheTag = await getCacheTag("fulfillment")
      revalidateTag(fulfillmentCacheTag)
    })
    .catch(medusaError)
}

export async function setShippingMethod({
  cartId,
  shippingMethodId,
}: {
  cartId: string
  shippingMethodId: string
}) {
  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.store.cart
    .addShippingMethod(cartId, { option_id: shippingMethodId }, {}, headers)
    .then(async () => {
      const cartCacheTag = await getCacheTag("carts")
      revalidateTag(cartCacheTag)
    })
    .catch(medusaError)
}

export async function initiatePaymentSession(
  cart: HttpTypes.StoreCart,
  data: HttpTypes.StoreInitializePaymentSession
) {
  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.store.payment
    .initiatePaymentSession(cart, data, {}, headers)
    .then(async (resp) => {
      const cartCacheTag = await getCacheTag("carts")
      revalidateTag(cartCacheTag)
      return resp
    })
    .catch(medusaError)
}

export async function applyPromotions(codes: string[]) {
  const cartId = await getCartId()

  if (!cartId) {
    throw new Error("Geen winkelwagen gevonden")
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.store.cart
    .update(cartId, { promo_codes: codes }, {}, headers)
    .then(async () => {
      const cartCacheTag = await getCacheTag("carts")
      revalidateTag(cartCacheTag)

      const fulfillmentCacheTag = await getCacheTag("fulfillment")
      revalidateTag(fulfillmentCacheTag)
    })
    .catch(medusaError)
}

export async function applyGiftCard(code: string) {
  //   const cartId = getCartId()
  //   if (!cartId) return "No cartId cookie found"
  //   try {
  //     await updateCart(cartId, { gift_cards: [{ code }] }).then(() => {
  //       revalidateTag("cart")
  //     })
  //   } catch (error: any) {
  //     throw error
  //   }
}

export async function removeDiscount(code: string) {
  // const cartId = getCartId()
  // if (!cartId) return "No cartId cookie found"
  // try {
  //   await deleteDiscount(cartId, code)
  //   revalidateTag("cart")
  // } catch (error: any) {
  //   throw error
  // }
}

export async function removeGiftCard(
  codeToRemove: string,
  giftCards: any[]
  // giftCards: GiftCard[]
) {
  //   const cartId = getCartId()
  //   if (!cartId) return "No cartId cookie found"
  //   try {
  //     await updateCart(cartId, {
  //       gift_cards: [...giftCards]
  //         .filter((gc) => gc.code !== codeToRemove)
  //         .map((gc) => ({ code: gc.code })),
  //     }).then(() => {
  //       revalidateTag("cart")
  //     })
  //   } catch (error: any) {
  //     throw error
  //   }
}

export async function submitPromotionForm(
  currentState: unknown,
  formData: FormData
) {
  const code = formData.get("code") as string
  try {
    await applyPromotions([code])
  } catch (e: any) {
    return e.message
  }
}

// TODO: Pass a POJO instead of a form entity here
export async function setAddresses(currentState: unknown, formData: FormData) {
  const country = String(formData?.get("shipping_address.country_code"))
  const market = marketForCountry(formData?.get("market"), country)
  try {
    if (!formData) {
      throw new Error("Geen formuliergegevens gevonden bij het opslaan van de adressen")
    }
    const cartId = getCartId()
    if (!cartId) {
      throw new Error("Geen winkelwagen gevonden bij het opslaan van de adressen")
    }

    const data = {
      shipping_address: {
        first_name: formData.get("shipping_address.first_name"),
        last_name: formData.get("shipping_address.last_name"),
        address_1: formData.get("shipping_address.address_1"),
        address_2: "",
        company: formData.get("shipping_address.company"),
        postal_code: formData.get("shipping_address.postal_code"),
        city: formData.get("shipping_address.city"),
        country_code: formData.get("shipping_address.country_code"),
        province: formData.get("shipping_address.province"),
        phone: formData.get("shipping_address.phone"),
      },
      email: formData.get("email"),
      // Medusa kopieert dit naar de bestelling; rc-medusa kiest er de taal van de mails mee.
      metadata: { market },
    } as any

    const sameAsBilling = formData.get("same_as_billing")
    if (sameAsBilling === "on") data.billing_address = data.shipping_address

    if (sameAsBilling !== "on")
      data.billing_address = {
        first_name: formData.get("billing_address.first_name"),
        last_name: formData.get("billing_address.last_name"),
        address_1: formData.get("billing_address.address_1"),
        address_2: "",
        company: formData.get("billing_address.company"),
        postal_code: formData.get("billing_address.postal_code"),
        city: formData.get("billing_address.city"),
        country_code: formData.get("billing_address.country_code"),
        province: formData.get("billing_address.province"),
        phone: formData.get("billing_address.phone"),
      }
    await updateCart(data)
  } catch (e) {
    // Medusa antwoordt technisch en in het Engels; de klant krijgt een gewone melding.
    console.error("[checkout] adres opslaan mislukt", e instanceof Error ? e.name : typeof e)
    return cartErrorMessage(e)
  }

  if (market !== country) await setMarketCookie(market)
  else await removeMarketCookie()

  redirect(`/${market}/checkout?step=delivery`)
}

/**
 * Places an order for a cart. If no cart ID is provided, it will use the cart ID from the cookies.
 * @param cartId - optional - The ID of the cart to place an order for.
 * @returns The cart object if the order was successful, or null if not.
 */
export async function placeOrder(cartId?: string) {
  const id = cartId || (await getCartId())

  if (!id) {
    throw new Error("Geen winkelwagen gevonden bij het plaatsen van de bestelling")
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  const cartRes = await sdk.store.cart
    .complete(id, {}, headers)
    .then(async (cartRes) => {
      const cartCacheTag = await getCacheTag("carts")
      revalidateTag(cartCacheTag)
      return cartRes
    })
    .catch(medusaError)

  if (cartRes?.type === "order") {
    const countryCode =
      cartRes.order.shipping_address?.country_code?.toLowerCase()

    const orderCacheTag = await getCacheTag("orders")
    revalidateTag(orderCacheTag)

    // Eerst de cookie echt weghalen: redirect() gooit meteen, en een niet
    // afgewachte removeCartId() ging bij de Mollie-terugkeer verloren.
    await removeCartId()
    const market = marketForCountry(await getMarketCookie(), String(countryCode))
    await removeMarketCookie()
    redirect(`/${market}/order/${cartRes?.order.id}/confirmed`)
  }

  return cartRes.cart
}

/**
 * Updates the countrycode param and revalidates the regions cache
 * @param regionId
 * @param countryCode
 */
export async function updateRegion(countryCode: string, currentPath: string) {
  const cartId = await getCartId()
  const region = await getRegion(countryCode)

  if (!region) {
    throw new Error(`Geen regio gevonden voor landcode: ${countryCode}`)
  }

  if (cartId) {
    // Land wisselen (NL/BE) zet ook het verzendland voor de btw, zolang de
    // klant nog geen adres heeft ingevuld.
    const cart = await retrieveCart(
      cartId,
      "id,completed_at,shipping_address.country_code,shipping_address.address_1"
    )
    if (cart) {
      const country = taxCountryUpdate(cart, countryOf(countryCode))
      await updateCart({
        region_id: region.id,
        ...(country ? { shipping_address: { country_code: country } } : {}),
      })
    }
    // Geen (bruikbare) cart: niets bijwerken. De volgende "in winkelwagen"
    // maakt via getOrSetCart een nieuwe aan en overschrijft de cookie.
    const cartCacheTag = await getCacheTag("carts")
    revalidateTag(cartCacheTag)
  }

  const regionCacheTag = await getCacheTag("regions")
  revalidateTag(regionCacheTag)

  const productsCacheTag = await getCacheTag("products")
  revalidateTag(productsCacheTag)

  redirect(`/${countryCode}${currentPath}`)
}

export async function listCartOptions() {
  const cartId = await getCartId()
  const headers = {
    ...(await getAuthHeaders()),
  }
  const next = {
    revalidate: 300,
    ...(await getCacheOptions("shippingOptions")),
  }

  return await sdk.client.fetch<{
    shipping_options: HttpTypes.StoreCartShippingOption[]
  }>("/store/shipping-options", {
    query: { cart_id: cartId },
    next,
    headers,
    cache: "force-cache",
  })
}
