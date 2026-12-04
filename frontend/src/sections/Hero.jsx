import { useEffect, useRef, lazy, Suspense } from "react"
import gsap from "gsap"; import { ScrollTrigger } from "gsap/ScrollTrigger"
import { scrollState, canWebGL } from "../three/store"
gsap.registerPlugin(ScrollTrigger)
const ScrollStage = lazy(() => import("../three/Stage").then((m) => ({ default: m.ScrollStage })))
export default function Hero() {
  const ref = useRef(); const text = useRef()
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const st = ScrollTrigger.create({ trigger: ref.current, start: "top top", end: "+=110%", pin: true, scrub: true,
      onUpdate: (s) => { scrollState.hero = s.progress; text.current.style.opacity = 1 - s.progress * 1.6 } })
    return () => st.kill()
  }, [])
  return (
    <section id="home" ref={ref} className="relative h-screen bg-ivory overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        {canWebGL() ? <Suspense fallback={null}><ScrollStage k="hero" modelUrl="/models/SheenWoodLeatherSofa.glb" /></Suspense> : <div className="ph w-full h-full" />}
      </div>
      <div ref={text} className="relative z-10 h-full flex flex-col justify-between px-6 md:px-12 pt-32 pb-10 pointer-events-none">
        <div className="max-w-xl">
          <h1 className="text-5xl md:text-7xl leading-[1.02]">DESIGNED TO LIVE.<br />BUILT TO LAST.</h1>
          <p className="mt-6 text-sm md:text-base text-warm max-w-md leading-relaxed">Where timeless craftsmanship meets contemporary living. Discover furniture created to become part of your legacy.</p>
          <div className="mt-8 flex flex-wrap gap-4 pointer-events-auto"><a href="#collections" className="btn btn-solid">Explore Collection</a><a href="#story" className="btn btn-line">Discover Our Story</a></div>
        </div>
        <p className="eyebrow text-warm self-center">Scroll to explore</p>
      </div>
    </section>
  )
}
