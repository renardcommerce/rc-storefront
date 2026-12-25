export type Tracking = { number: string; url: string | null }

type LabelLike = { tracking_number?: unknown; tracking_url?: unknown } | null | undefined
type FulfillmentLike = { canceled_at?: unknown; labels?: LabelLike[] | null } | null | undefined

/** Track & trace-codes van een bestelling, zonder dubbele en zonder geannuleerde zendingen. */
export function trackingOf(fulfillments: FulfillmentLike[] | null | undefined): Tracking[] {
  const out = new Map<string, Tracking>()
  for (const f of fulfillments ?? []) {
    if (!f || f.canceled_at) continue
    for (const l of f.labels ?? []) {
      const number = typeof l?.tracking_number === "string" ? l.tracking_number.trim() : ""
      if (!number) continue
      const url = typeof l?.tracking_url === "string" && /^https:\/\//.test(l.tracking_url) ? l.tracking_url : null
      if (!out.get(number)?.url) out.set(number, { number, url })
    }
  }
  return [...out.values()]
}
