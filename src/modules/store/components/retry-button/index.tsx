"use client"

import { useT } from "@lib/i18n/use-t"
import { useRouter } from "next/navigation"
import { useTransition } from "react"

// Ververst de serverpagina, zodat de producten opnieuw worden opgehaald.
const RetryButton = () => {
  const t = useT()

  const router = useRouter()
  const [pending, startTransition] = useTransition()

  return (
    <button
      type="button"
      onClick={() => startTransition(() => router.refresh())}
      disabled={pending}
      className="mt-4 h-10 rounded-circle bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-grey-80 disabled:opacity-60"
      data-testid="retry-button"
    >
      {t(pending ? "common.busy" : "common.retry")}
    </button>
  )
}

export default RetryButton
