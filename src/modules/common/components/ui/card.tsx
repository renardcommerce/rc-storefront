import React from "react"
import { cardClass } from "./styles"

export default function Card({
  interactive,
  className,
  children,
  as: Tag = "div",
}: {
  interactive?: boolean
  className?: string
  children: React.ReactNode
  as?: "div" | "section" | "article" | "aside"
}) {
  return <Tag className={cardClass(interactive, className)}>{children}</Tag>
}
