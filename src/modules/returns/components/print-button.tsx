"use client"
import T from "@modules/i18n/t"

const PrintButton = () => (
  <button
    type="button"
    onClick={() => window.print()}
    className="inline-flex h-12 items-center rounded-circle bg-ink px-7 text-sm font-semibold text-paper transition-colors hover:bg-ink/85"
    data-testid="print-return"
  >
    <T k="return.print" />
  </button>
)

export default PrintButton
