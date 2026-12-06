import { RefObject, useEffect, useState } from "react"

/**
 * Of het element in beeld is. `null` zolang er nog niet gemeten is (server-
 * render en eerste paint), zodat aanroepers niets tonen op basis van een gok.
 */
export const useIntersection = (
  element: RefObject<HTMLDivElement | null>,
  rootMargin: string
) => {
  const [isVisible, setState] = useState<boolean | null>(null)

  useEffect(() => {
    if (!element.current) {
      return
    }

    const el = element.current

    const observer = new IntersectionObserver(
      ([entry]) => {
        setState(entry.isIntersecting)
      },
      { rootMargin }
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [element, rootMargin])

  return isVisible
}
