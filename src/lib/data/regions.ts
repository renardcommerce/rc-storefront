"use server"

import { sdk } from "@lib/config"
import medusaError from "@lib/util/medusa-error"
import { countryOf } from "@lib/i18n/markets"
import { HttpTypes } from "@medusajs/types"
import { getCacheOptions } from "./cookies"

export const listRegions = async () => {
  const next = {
    revalidate: 300,
    ...(await getCacheOptions("regions")),
  }

  return sdk.client
    .fetch<{ regions: HttpTypes.StoreRegion[] }>(`/store/regions`, {
      method: "GET",
      next,
      cache: "force-cache",
    })
    .then(({ regions }) => regions)
    .catch(medusaError)
}

export const retrieveRegion = async (id: string) => {
  const next = {
    revalidate: 300,
    ...(await getCacheOptions(["regions", id].join("-"))),
  }

  return sdk.client
    .fetch<{ region: HttpTypes.StoreRegion }>(`/store/regions/${id}`, {
      method: "GET",
      next,
      cache: "force-cache",
    })
    .then(({ region }) => region)
    .catch(medusaError)
}

export const getRegion = async (marketCode: string) => {
  // /fr en /en hebben geen eigen land in Medusa: ze horen bij een bestaand land.
  const countryCode = countryOf(marketCode)
  try {
    // Geen eigen geheugen ernaast: dan zou een gewijzigde regio pas na een herstart zichtbaar zijn.
    const regions = await listRegions()

    if (!regions) {
      return null
    }

    return regions.find((region) => region.countries?.some((c) => c?.iso_2 === countryCode))
  } catch (e: any) {
    return null
  }
}
