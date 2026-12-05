"use client"

import { Printer } from "lucide-react"

import { buttonClass } from "@modules/common/components/ui/styles"

export default function PrintButton({ text }: { text: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={buttonClass("secondary", "md", "w-fit print:hidden")}
      data-testid="print-button"
    >
      <Printer size={18} aria-hidden="true" /> {text}
    </button>
  )
}
