import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useSettings } from "../context/SettingsContext"

gsap.registerPlugin(ScrollTrigger)

const CRAFT_PLATES = [
  {
    id: "craft-wood",
    num: "01",
    label: "Wood textures",
    img: "/images/aung-myin-thu-EDdHTQcxzAE-unsplash.jpg",
  },
  {
    id: "craft-upholstery",
    num: "02",
    label: "Upholstery",
    img: "/images/kevin-shek-kcxZ-YUZ8VE-unsplash.jpg",
  },
  {
    id: "craft-fabric",
    num: "03",
    label: "Fabric patterns",
    img: "/images/lisa-amann-lDAkoo6TpWE-unsplash.jpg",
  },
  {
    id: "craft-joints",
    num: "04",
    label: "Joints & finishes",
    img: "/images/clay-banks-Y9iAaT2my2I-unsplash.jpg",
  },
]

export default function Craft() {
  const { settings } = useSettings()
  const sectionRef = useRef()
  const [activeId, setActiveId] = useState(CRAFT_PLATES[0].id)

  const title = settings?.craftsmanship?.title || "BEAUTY IS IN THE DETAILS."
  const subtitle = settings?.craftsmanship?.subtitle
  const body = settings?.craftsmanship?.body

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true })
    const observers = []
    CRAFT_PLATES.forEach((plate) => {
      const el = document.getElementById(plate.id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(plate.id)
          })
        },
        { rootMargin: "-25% 0px -45% 0px", threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => observers.forEach((o) => o.disconnect())
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".craft-parallax-img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -12, scale: 1.24 },
          {
            yPercent: 12,
            scale: 1.24,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        )
      })
    }, sectionRef)

    let refreshTimer
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            clearTimeout(refreshTimer)
            refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150)
          })
        : null
    if (ro) ro.observe(document.body)

    return () => {
      observers.forEach((o) => o.disconnect())
      ro?.disconnect()
      clearTimeout(refreshTimer)
      ctx.revert()
    }
  }, [])

  const scrollToPlate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" })
  }

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative z-20 px-5 sm:px-8 md:px-12 py-16 md:py-24 bg-deep text-ivory"
    >
      <div className="grid md:grid-cols-12 gap-10 md:gap-12 items-start">
        <aside className="md:col-span-5 md:sticky md:top-28 space-y-6">
          <p className="eyebrow text-champagne">Material Study</p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl uppercase leading-[1.05]">{title}</h2>
          {subtitle && <p className="eyebrow text-champagne">{subtitle}</p>}
          {body ? (
            <p className="text-sm text-ivory/80 leading-relaxed max-w-md">{body}</p>
          ) : (
            <p className="text-xs text-ivory/60 max-w-md">
              Craftsmanship copy is editable from the admin dashboard; no manufacturing claims are
              made until supplied.
            </p>
          )}

          <nav aria-label="Craftsmanship chapters" className="hidden md:block pt-4 border-t border-ivory/15 space-y-2">
            {CRAFT_PLATES.map((plate) => {
              const isActive = activeId === plate.id
              return (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => scrollToPlate(plate.id)}
                  className={
                    "w-full flex items-center justify-between py-2.5 text-left border-b border-ivory/10 transition-colors " +
                    (isActive ? "text-ivory" : "text-ivory/45 hover:text-ivory/80")
                  }
                >
                  <span className="flex items-center gap-3">
                    <span className="eyebrow text-champagne">{plate.num}</span>
                    <span className="serif text-xl sm:text-2xl">{plate.label}</span>
                  </span>
                  <span
                    className={
                      "h-px transition-all duration-300 bg-champagne " +
                      (isActive ? "w-8" : "w-0")
                    }
                  />
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Sticky horizontal chapter bar for mobile viewports */}
        <div className="md:hidden sticky top-14 sm:top-16 z-30 -mx-5 sm:-mx-8 px-5 sm:px-8 py-2.5 bg-deep/95 backdrop-blur-sm border-y border-ivory/15 flex items-center gap-2 overflow-x-auto">
          {CRAFT_PLATES.map((plate) => {
            const isActive = activeId === plate.id
            return (
              <button
                key={plate.id}
                type="button"
                onClick={() => scrollToPlate(plate.id)}
                className={
                  "shrink-0 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] border transition-colors whitespace-nowrap " +
                  (isActive
                    ? "border-champagne bg-champagne/15 text-ivory"
                    : "border-ivory/20 text-ivory/55 hover:text-ivory")
                }
              >
                <span className="text-champagne mr-1.5">{plate.num}</span>
                {plate.label}
              </button>
            )
          })}
        </div>

        <div className="md:col-span-7 space-y-10 md:space-y-16">
          {CRAFT_PLATES.map((plate) => (
            <figure
              key={plate.id}
              id={plate.id}
              className="group space-y-4 scroll-mt-32 md:scroll-mt-28"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-charcoal">
                <img
                  src={plate.img}
                  alt={plate.label}
                  loading="lazy"
                  decoding="async"
                  className="craft-parallax-img w-full h-full object-cover opacity-90 will-change-transform"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-4 left-4 eyebrow text-champagne bg-deep/75 backdrop-blur-sm px-3 py-1">
                  {plate.num} · {plate.label}
                </span>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
