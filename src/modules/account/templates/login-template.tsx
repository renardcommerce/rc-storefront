"use client"

import { useT } from "@lib/i18n/use-t"
import { useEffect, useRef, useState } from "react"

import { titleWithBrand } from "@lib/util/brand"

import Register from "@modules/account/components/register"
import Login from "@modules/account/components/login"

export enum LOGIN_VIEW {
  SIGN_IN = "sign-in",
  REGISTER = "register",
}

const LoginTemplate = () => {
  const t = useT()
  const [currentView, setCurrentView] = useState("sign-in")
  const firstRender = useRef(true)

  // Registreren en inloggen delen één URL; de paginatitel volgt de weergave (met merknaam).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    document.title = titleWithBrand(
      currentView === LOGIN_VIEW.REGISTER ? t("account.register") : t("account.logIn")
    )
  }, [currentView])

  return (
    <div className="content-container flex justify-center py-8 small:py-16">
      <div className="w-full max-w-md small:rounded-card small:bg-surface small:p-10 small:ring-1 small:ring-inset small:ring-line">
        {currentView === "sign-in" ? (
          <Login setCurrentView={setCurrentView} />
        ) : (
          <Register setCurrentView={setCurrentView} />
        )}
      </div>
    </div>
  )
}

export default LoginTemplate
