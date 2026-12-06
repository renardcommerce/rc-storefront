import React from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { buttonClass, ButtonSize, ButtonVariant } from "./styles"

type Common = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: React.ReactNode
}

type AsButton = Common &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined
  }
type AsLink = Common & { href: string; "aria-label"?: string }

/** RC-knop. Met `href` wordt het een (land-bewuste) link met dezelfde stijl. */
export default function RcButton(props: AsButton | AsLink) {
  const { variant, size, className, children } = props
  const cls = buttonClass(variant, size, className)
  if ("href" in props && props.href) {
    return (
      <LocalizedClientLink
        href={props.href}
        className={cls}
        aria-label={props["aria-label"]}
      >
        {children}
      </LocalizedClientLink>
    )
  }
  const { variant: _v, size: _s, className: _c, ...rest } = props as AsButton
  return (
    <button type="button" {...rest} className={cls}>
      {children}
    </button>
  )
}
