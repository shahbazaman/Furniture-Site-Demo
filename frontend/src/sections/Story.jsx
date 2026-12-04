import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const P = [
  ["01", "Timeless Design", "Furniture that transcends temporary trends."],
  ["02", "Crafted With Purpose", "Attention to detail in every material, shape and finish."],
  ["03", "Made For Generations", "Furniture designed to become part of lasting memories."],
]

const STORY_SLIDES = [
  {
    src: "/images/jean-philippe-delberghe-T5BF4OyQLwU-unsplash.jpg",
    alt: "Sculptural sofa in a composed architectural room",
  },
  {
    src: "/images/jean-philippe-delberghe-FWDHciBr55Q-unsplash.jpg",
    alt: "Warm leather seating beside floor-to-ceiling drapery",
  },
  {
    src: "/images/aung-myin-thu-EDdHTQcxzAE-unsplash.jpg",
    alt: "Handcrafted cane and solid timber lounge chair in natural light",
  },
  {
    src: "/images/clay-banks-Y9iAaT2my2I-unsplash.jpg",
    alt: "Woven leather and solid oak lounge silhouette",
  },
  {
    src: "/images/hadi-yazdi-aznaveh-FoTZazW3WxY-unsplash.jpg",
    alt: "Curved upholstered sofa resting on sculpted wood legs",
  },
]

export default function Story() {
  const sectionRef = useRef()
  const innerRef = useRef()
  const [slideIdx, setSlideIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef(null)

  const prevSlide = () =>
    setSlideIdx((i) => (i - 1 + STORY_SLIDES.length) % STORY_SLIDES.length)
  const nextSlide = () =>
    setSlideIdx((i) => (i + 1) % STORY_SLIDES.length)

  const onTouchStart = (e) => {
    touchStart.current = e.touches?.[0]?.clientX ?? null
  }
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return
    const endX = e.changedTouches?.[0]?.clientX ?? touchStart.current
    const dx = endX - touchStart.current
    touchStart.current = null
    if (Math.abs(dx) > 40) {
      if (dx < 0) nextSlide()
      else prevSlide()
    }
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerRef.current,
        { y: 40, opacity: 0.7 },
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            end: "top 25%",
            scrub: true,
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % STORY_SLIDES.length)
    }, 3800)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative z-20 bg-ivory shadow-[0_-24px_60px_rgba(36,33,31,0.08)] px-5 sm:px-8 md:px-12 py-10 sm:py-14 md:py-16"
    >
      <div ref={innerRef} className="grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7">
          <h2 className="text-3xl sm:text-4xl md:text-5xl leading-tight">
            MORE THAN FURNITURE.<br />A LEGACY IN EVERY DETAIL.
          </h2>
          <p className="mt-4 sm:mt-5 max-w-lg text-warm leading-relaxed text-xs sm:text-sm md:text-base">
            At Naume, furniture is more than an object. It is a reflection of identity,
            craftsmanship and the spaces we call home.
          </p>
          <div className="mt-6 sm:mt-8 grid sm:grid-cols-3 gap-5 sm:gap-6">
            {P.map(([n, t, d]) => (
              <div key={n} className="border-t border-champagne pt-3.5">
                <p className="eyebrow text-walnut">{n}</p>
                <h3 className="text-lg sm:text-xl mt-2 uppercase">{t}</h3>
                <p className="text-xs sm:text-sm text-warm mt-1.5">{d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-5">
          <div
            className="relative aspect-[4/3] sm:aspect-[4/4] max-h-[430px] bg-cream overflow-hidden touch-pan-y select-none"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {STORY_SLIDES.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? "eager" : "lazy"}
                decoding="async"
                className={
                  "absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out " +
                  (idx === slideIdx
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-105 pointer-events-none")
                }
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-charcoal/35 to-transparent pointer-events-none" />
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous story slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 h-9 w-9 rounded-full bg-ivory/80 hover:bg-ivory text-charcoal flex items-center justify-center shadow-sm backdrop-blur-sm transition"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next story slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 h-9 w-9 rounded-full bg-ivory/80 hover:bg-ivory text-charcoal flex items-center justify-center shadow-sm backdrop-blur-sm transition"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
              {STORY_SLIDES.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`Show story slide ${idx + 1}`}
                  aria-pressed={idx === slideIdx}
                  onClick={() => setSlideIdx(idx)}
                  className={
                    "h-1.5 rounded-full transition-all duration-500 " +
                    (idx === slideIdx ? "w-6 bg-ivory" : "w-2 bg-ivory/50 hover:bg-ivory/80")
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
