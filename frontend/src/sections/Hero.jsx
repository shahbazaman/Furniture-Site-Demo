import { useEffect, useRef, useState, lazy, Suspense } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { scrollState, canWebGL } from "../three/store"
import { pickRandomHeroModel } from "../three/config"

gsap.registerPlugin(ScrollTrigger)
const ScrollStage = lazy(() => import("../three/Stage").then((m) => ({ default: m.ScrollStage })))

export default function Hero() {
  const ref = useRef()
  const visualRef = useRef()
  const text = useRef()
  const [heroModel] = useState(() => pickRandomHeroModel())
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  )

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    scrollState.hero = 0

    // Scrub Hero 3D + parallax while Story (#story) immediately slides up over sticky Hero.
    const storyEl = document.getElementById("story")
    if (!storyEl) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: storyEl,
        start: "top bottom",
        end: "top top",
        scrub: true,
        onUpdate: (s) => {
          scrollState.hero = s.progress
          if (text.current) {
            text.current.style.opacity = String(Math.max(0, 1 - s.progress * 1.45))
            text.current.style.transform = `translate3d(0, ${-s.progress * 48}px, 0)`
          }
          if (visualRef.current) {
            const scale = 1 - s.progress * 0.08
            const y = -s.progress * 36
            visualRef.current.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`
            visualRef.current.style.opacity = String(Math.max(0.25, 1 - s.progress * 0.65))
          }
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="home"
      ref={ref}
      className={
        (reducedMotion ? "relative" : "sticky top-0") +
        " z-10 h-[100svh] bg-ivory overflow-hidden flex flex-col lg:block"
      }
    >
      <div
        ref={text}
        className="relative z-10 shrink-0 lg:h-full flex flex-col justify-between px-5 sm:px-8 md:px-12 pt-20 sm:pt-24 lg:pt-32 pb-2 lg:pb-10 lg:pointer-events-none bg-ivory/90 lg:bg-transparent will-change-transform"
      >
        <div className="max-w-xl">
          <h1 className="text-3xl sm:text-5xl md:text-7xl leading-[1.02]">
            DESIGNED TO LIVE.<br />BUILT TO LAST.
          </h1>
          <p className="mt-3 sm:mt-6 text-xs sm:text-sm md:text-base text-warm max-w-md leading-relaxed">
            Where timeless craftsmanship meets contemporary living. Discover furniture created to
            become part of your legacy.
          </p>
          <div className="mt-4 sm:mt-8 flex flex-wrap gap-3 sm:gap-4 pointer-events-auto">
            <a href="#collections" className="btn btn-solid !px-5 !py-3 sm:!px-8 sm:!py-4">
              Explore Collection
            </a>
            <a
              href="#story"
              className="btn btn-line bg-ivory/80 backdrop-blur-sm !px-5 !py-3 sm:!px-8 sm:!py-4"
            >
              Discover Our Story
            </a>
          </div>
        </div>
        <p className="hidden lg:block eyebrow text-warm self-center">Scroll to explore</p>
      </div>
      <div
        ref={visualRef}
        className="relative flex-1 min-h-0 w-full lg:absolute lg:inset-0 will-change-transform"
        aria-hidden="true"
      >
        {canWebGL() ? (
          <Suspense fallback={null}>
            <ScrollStage k="hero" modelUrl={heroModel} />
          </Suspense>
        ) : (
          <div className="ph w-full h-full" />
        )}
      </div>
      <p className="lg:hidden relative z-10 shrink-0 text-center pb-3 eyebrow text-warm bg-ivory/80">
        Scroll to explore
      </p>
    </section>
  )
}
