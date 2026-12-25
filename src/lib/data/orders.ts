"use server"

import { localItems } from "@lib/i18n/catalog"
import { getLang } from "@lib/i18n/server"
import { sdk } from "@lib/config"
import medusaError from "@lib/util/medusa-error"
import { ACTION_FAILED } from "@lib/util/stock"
import { Tracking, trackingOf } from "@lib/util/tracking"
import { getAuthHeaders } from "./cookies"
import { HttpTypes } from "@medusajs/types"

export const retrieveOrder = async (id: string) => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.client
    .fetch<HttpTypes.StoreOrderResponse>(`/store/orders/${id}`, {
      method: "GET",
      query: {
        fields:
          "*payment_collections.payments,*items,*items.metadata,*items.variant,*items.product",
      },
      headers,
      // Nooit uit de cache: betaling, verzending en bezorging veranderen buiten de shop om.
      cache: "no-store",
    })
    .then(({ order }) => localItems(order, getLang()))
    .catch((err) => medusaError(err))
}

/** Track & trace van een bestelling. Los verzoek: lukt dit niet, dan blijft de bestelling gewoon zichtbaar. */
export const retrieveOrderTracking = async (id: string): Promise<Tracking[]> =>
  sdk.client
    .fetch<{ order: { fulfillments?: Parameters<typeof trackingOf>[0] } }>(`/store/orders/${id}`, {
      method: "GET",
      query: { fields: "id,*fulfillments,*fulfillments.labels" },
      headers: { ...(await getAuthHeaders()) },
      cache: "no-store",
    })
    .then(({ order }) => trackingOf(order.fulfillments))
    .catch((err) => {
      console.error("track & trace:", err?.message)
      return []
    })

export const listOrders = async (
  limit: number = 10,
  offset: number = 0,
  filters?: Record<string, any>
) => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.client
    .fetch<HttpTypes.StoreOrderListResponse>(`/store/orders`, {
      method: "GET",
      query: {
        limit,
        offset,
        order: "-created_at",
        fields: "*items,+items.metadata,*items.variant,*items.product",
        ...filters,
      },
      headers,
      // Nooit uit de cache: betaling, verzending en bezorging veranderen buiten de shop om.
      cache: "no-store",
    })
    .then(({ orders }) => orders.map((o) => localItems(o, getLang())))
    .catch((err) => medusaError(err))
}

export const acceptTransferRequest = async (id: string, token: string) => {
  const headers = await getAuthHeaders()

  return await sdk.store.order
    .acceptTransfer(id, { token }, {}, headers)
    .then(({ order }) => ({ success: true, error: null, order }))
    .catch((err) => {
      console.error("bestelling koppelen:", err?.message)
      return { success: false, error: ACTION_FAILED, order: null }
    })
}

export const declineTransferRequest = async (id: string, token: string) => {
  const headers = await getAuthHeaders()

  return await sdk.store.order
    .declineTransfer(id, { token }, {}, headers)
    .then(({ order }) => ({ success: true, error: null, order }))
    .catch((err) => {
      console.error("bestelling koppelen:", err?.message)
      return { success: false, error: ACTION_FAILED, order: null }
    })
}
