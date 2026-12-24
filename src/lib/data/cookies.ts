import "server-only"
import { cookies as nextCookies } from "next/headers"

export const getAuthHeaders = async (): Promise<
  { authorization: string } | {}
> => {
  try {
    const cookies = await nextCookies()
    const token = cookies.get("_medusa_jwt")?.value

    if (!token) {
      return {}
    }

    return { authorization: `Bearer ${token}` }
  } catch {
    return {}
  }
}

export const getCacheTag = async (tag: string): Promise<string> => {
  try {
    const cookies = await nextCookies()
    const cacheId = cookies.get("_medusa_cache_id")?.value

    if (!cacheId) {
      return ""
    }

    return `${tag}-${cacheId}`
  } catch (error) {
    return ""
  }
}

export const getCacheOptions = async (
  tag: string
): Promise<{ tags: string[] } | {}> => {
  if (typeof window !== "undefined") {
    return {}
  }

  const cacheTag = await getCacheTag(tag)

  if (!cacheTag) {
    return {}
  }

  return { tags: [`${cacheTag}`] }
}

export const setAuthToken = async (token: string) => {
  const cookies = await nextCookies()
  cookies.set("_medusa_jwt", token, {
    // Even lang als de token zelf (Medusa: 1 dag). Langer heeft geen zin: dan lijkt iemand
    // nog ingelogd en toont de shop bewaarde accountgegevens, terwijl de login verlopen is.
    maxAge: 60 * 60 * 24,
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  })
}

export const removeAuthToken = async () => {
  const cookies = await nextCookies()
  cookies.set("_medusa_jwt", "", {
    maxAge: -1,
  })
}

/**
 * Taaladres van de klant tijdens het afrekenen. Alleen gezet buiten /nl en /be: de betaalpagina
 * stuurt terug naar het land, en zo komt een Franstalige klant toch weer op /fr uit.
 */
export const getMarketCookie = async () => (await nextCookies()).get("_rc_market")?.value

export const setMarketCookie = async (code: string) => {
  const cookies = await nextCookies()
  cookies.set("_rc_market", code, {
    maxAge: 60 * 60 * 24,
    httpOnly: true,
    // lax: moet meekomen bij de terugkeer vanaf de betaalpagina
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  })
}

export const removeMarketCookie = async () => {
  const cookies = await nextCookies()
  if (cookies.has("_rc_market")) cookies.set("_rc_market", "", { maxAge: -1 })
}

export const getCartId = async () => {
  const cookies = await nextCookies()
  return cookies.get("_medusa_cart_id")?.value
}

export const setCartId = async (cartId: string) => {
  const cookies = await nextCookies()
  cookies.set("_medusa_cart_id", cartId, {
    maxAge: 60 * 60 * 24 * 7,
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  })
}

export const removeCartId = async () => {
  const cookies = await nextCookies()
  cookies.set("_medusa_cart_id", "", {
    maxAge: -1,
  })
}
