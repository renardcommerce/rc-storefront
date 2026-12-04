import React from "react"

/** Sectiekop: klein hoofdletter-label + kop (+ optionele actie rechts). */
export default function SectionHeading({
  eyebrow,
  title,
  as: Tag = "h2",
  action,
  className,
}: {
  eyebrow?: string
  title: string
  as?: "h1" | "h2" | "h3"
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={[
        "flex items-end justify-between gap-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <Tag className={Tag === "h1" ? "text-h1 text-ink" : "text-h2 text-ink"}>
          {title}
        </Tag>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
