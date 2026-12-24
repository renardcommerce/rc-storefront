import { useT } from "@lib/i18n/use-t"
import { Label } from "@medusajs/ui"
import React, { useEffect, useImperativeHandle, useState } from "react"

import Eye from "@modules/common/icons/eye"
import EyeOff from "@modules/common/icons/eye-off"

type InputProps = Omit<
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
  "placeholder"
> & {
  label: string
  errors?: Record<string, unknown>
  touched?: Record<string, unknown>
  name: string
  topLabel?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ type, name, label, touched, required, topLabel, ...props }, ref) => {
  const t = useT()
    const inputRef = React.useRef<HTMLInputElement>(null)
    const [showPassword, setShowPassword] = useState(false)
    const [inputType, setInputType] = useState(type)
    // Label en veld altijd koppelen, ook als er geen id wordt meegegeven.
    const autoId = React.useId()
    const id = props.id ?? `${name}-${autoId}`

    useEffect(() => {
      if (type === "password" && showPassword) {
        setInputType("text")
      }

      if (type === "password" && !showPassword) {
        setInputType("password")
      }
    }, [type, showPassword])

    useImperativeHandle(ref, () => inputRef.current!)

    return (
      <div className="flex flex-col w-full">
        {topLabel && (
          <Label className="mb-2 txt-compact-medium-plus">{topLabel}</Label>
        )}
        <div className="flex relative z-0 w-full txt-compact-medium">
          <input
            type={inputType}
            name={name}
            id={id}
            placeholder=" "
            required={required}
            className="pt-5 pb-1 block w-full h-12 px-4 mt-0 bg-ui-bg-field border rounded-field appearance-none focus:outline-none focus:ring-0 focus:shadow-borders-interactive-with-active border-ui-border-base hover:border-ui-border-strong"
            {...props}
            ref={inputRef}
          />
          <label
            htmlFor={id}
            onClick={() => inputRef.current?.focus()}
            className="flex items-center justify-center mx-3 px-1 transition-all absolute duration-200 top-3.5 -z-1 origin-0 text-ui-fg-subtle"
          >
            {label}
            {required && <span className="text-danger" aria-hidden="true">*</span>}
          </label>
          {type === "password" && (
            <button
              type="button"
              aria-label={showPassword ? t("field.hidePassword") : t("field.showPassword")}
              aria-pressed={showPassword}
              onClick={() => setShowPassword(!showPassword)}
              className="text-ui-fg-subtle h-12 min-w-[44px] px-3 flex items-center justify-center focus:outline-none transition-all duration-150 outline-none focus:text-ui-fg-base absolute right-0 top-0"
            >
              {showPassword ? <Eye /> : <EyeOff />}
            </button>
          )}
        </div>
      </div>
    )
  }
)

Input.displayName = "Input"

export default Input
