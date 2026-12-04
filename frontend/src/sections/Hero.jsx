import { useEffect, useRef, useState, lazy, Suspense } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { scrollState, canWebGL } from "../three/store"
import { pickRandomHeroModel } from "../three/config"

gsap.registerPlugin(ScrollTrigger)
const ScrollStage = lazy(() => import("../three/Stage").then((m) => ({ default: m.ScrollStage })))

export default function Hero() {
  const wrapRef = useRef()
  const ref = useRef()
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

    // Pin Hero without pinSpacing inside a 200svh wrapper so Story slides up over it
    // once the 3D play completes, hiding the pin end cleanly behind Story.
    const st = ScrollTrigger.create({
      trigger: wrapRef.current,
      start: "top top",
      end: "bottom bottom",
      pin: ref.current,
      pinSpacing: false,
      scrub: true,
      onUpdate: (s) => {
        scrollState.hero = Math.min(1, s.progress * 1.9)
        if (text.current) {
          text.current.style.opacity = String(Math.max(0, 1 - s.progress * 2.6))
        }
      },
    })
    return () => st.kill()
  }, [reducedMotion])

  return (
    <div
      id="home"
      ref={wrapRef}
      className={reducedMotion ? "relative z-10 h-[100svh]" : "relative z-10 h-[200svh]"}
    >
      <section ref={ref} className="relative h-[100svh] bg-ivory overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          {canWebGL() ? (
            <Suspense fallback={null}>
              <ScrollStage k="hero" modelUrl={heroModel} />
            </Suspense>
          ) : (
            <div className="ph w-full h-full" />
          )}
        </div>
        <div
          ref={text}
          className="relative z-10 h-full flex flex-col justify-between px-5 sm:px-8 md:px-12 pt-24 sm:pt-28 md:pt-32 pb-8 sm:pb-10 pointer-events-none bg-gradient-to-b from-ivory/85 via-ivory/25 to-transparent md:bg-none"
        >
          <div className="max-w-xl">
            <h1 className="text-4xl sm:text-5xl md:text-7xl leading-[1.02]">
              DESIGNED TO LIVE.<br />BUILT TO LAST.
            </h1>
            <p className="mt-4 sm:mt-6 text-sm md:text-base text-warm max-w-md leading-relaxed">
              Where timeless craftsmanship meets contemporary living. Discover furniture created to
              become part of your legacy.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4 pointer-events-auto">
              <a href="#collections" className="btn btn-solid !px-6 !py-3.5 sm:!px-8 sm:!py-4">
                Explore Collection
              </a>
              <a href="#story" className="btn btn-line bg-ivory/80 backdrop-blur-sm !px-6 !py-3.5 sm:!px-8 sm:!py-4">
                Discover Our Story
              </a>
            </div>
          </div>
          <p className="eyebrow text-warm self-center">Scroll to explore</p>
        </div>
      </section>
    </div>
  )
}
