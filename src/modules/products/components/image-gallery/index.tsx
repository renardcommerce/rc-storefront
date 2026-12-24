"use client"

import { useT } from "@lib/i18n/use-t"
import { HttpTypes } from "@medusajs/types"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"

import { galleryAlts } from "@lib/seo/image-alt"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
  productTitle?: string
}

/**
 * Productgalerij: één grote afbeelding tegelijk.
 * Mobiel: swipen (scroll-snap, geen extra library) + teller.
 * Desktop: pijlen + miniaturen. Alle afbeeldingen staan in de HTML (SEO),
 * alleen de eerste laadt direct (LCP), de rest lazy.
 */
const ImageGallery = ({ images, productTitle }: ImageGalleryProps) => {
  const visible = images.filter((image) => !!image.url)
  const t = useT()

  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  // Alt per foto: titel + soort foto uit de bestandsnaam (vooraanzicht, in gebruik, …).
  const alts = galleryAlts(productTitle, visible.map((image) => image.url), t)
  const alt = (index: number) => alts[index]

  // Actieve dia volgen tijdens swipen/scrollen
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => {
      const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth))
      setActive((prev) => (prev === i ? prev : i))
    }
    track.addEventListener("scroll", onScroll, { passive: true })
    return () => track.removeEventListener("scroll", onScroll)
  }, [])

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current
      if (!track) return
      const next = Math.max(0, Math.min(visible.length - 1, i))
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" })
      setActive(next)
    },
    [visible.length]
  )

  if (!visible.length) {
    return <div className="aspect-square w-full rounded-panel bg-bone" />
  }

  return (
    <div className="w-full" data-testid="image-gallery">
      <div className="relative">
        <div
          ref={trackRef}
          className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-panel bg-bone"
          role="region"
          aria-roledescription={t("gallery.role")}
          aria-label={t("gallery.label", { product: productTitle ?? t("gallery.theProduct") })}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") goTo(active + 1)
            if (e.key === "ArrowLeft") goTo(active - 1)
          }}
        >
          {visible.map((image, index) => (
            <div
              key={image.id}
              id={image.id}
              className="relative aspect-square w-full shrink-0 snap-center"
              aria-roledescription={t("gallery.slide")}
              aria-label={t("gallery.of", { nr: index + 1, totaal: visible.length })}
            >
              <Image
                src={image.url}
                alt={alt(index)}
                fill
                sizes="(max-width: 1023px) 100vw, (max-width: 1440px) 55vw, 760px"
                className="object-contain mix-blend-multiply"
                priority={index === 0}
                fetchPriority={index === 0 ? "high" : undefined}
                loading={index === 0 ? undefined : "lazy"}
              />
            </div>
          ))}
        </div>

        {visible.length > 1 && (
          <>
            <span
              className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-[0.75rem] font-semibold text-paper"
              aria-live="polite"
            >
              {active + 1} / {visible.length}
            </span>
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label={t("gallery.prev")}
              className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink shadow-card transition-opacity hover:bg-paper disabled:opacity-0 small:flex"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === visible.length - 1}
              aria-label={t("gallery.next")}
              className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink shadow-card transition-opacity hover:bg-paper disabled:opacity-0 small:flex"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {visible.length > 1 && (
        <ul
          className="no-scrollbar mt-3 hidden gap-2 overflow-x-auto pb-1 small:flex"
          aria-label={t("gallery.choose")}
        >
          {visible.map((image, index) => (
            <li key={image.id} className="shrink-0">
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-label={t("gallery.show", { nr: index + 1 })}
                aria-current={index === active ? "true" : undefined}
                className={[
                  "relative block h-14 w-14 overflow-hidden rounded-field bg-bone transition-shadow small:h-[4.5rem] small:w-[4.5rem]",
                  index === active
                    ? "ring-2 ring-ink"
                    : "ring-1 ring-line hover:ring-muted",
                ].join(" ")}
              >
                <Image
                  src={image.url}
                  alt=""
                  fill
                  sizes="72px"
                  className="object-contain mix-blend-multiply"
                  loading="lazy"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ImageGallery
