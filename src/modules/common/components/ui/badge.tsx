import React from "react"
import { badgeClass, BadgeTone } from "./styles"

export default function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: BadgeTone
  className?: string
  children: React.ReactNode
}) {
  return <span className={badgeClass(tone, className)}>{children}</span>
}
