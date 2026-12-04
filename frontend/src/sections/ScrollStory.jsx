import { useEffect, useRef, lazy, Suspense } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { scrollState, canWebGL } from "../three/store"

gsap.registerPlugin(ScrollTrigger)

const ScrollStage = lazy(() => import("../three/Stage").then((m) => ({ default: m.ScrollStage })))

const STEPS = [
  "Appears",
  "Cushion · Leather Fabric",
  "Shell · Molded Timber",
  "Legs & Base · Brushed Steel",
  "The Room Forms",
  "At Home",
]

function stepIndexForProgress(p) {
  if (p < 0.14) return 0
  if (p < 0.37) return 1
  if (p < 0.59) return 2
  if (p < 0.80) return 3
  if (p < 0.93) return 4
  return 5
}

export default function ScrollStory() {
  const ref = useRef()
  const label = useRef()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scrollState.story = 1
      return
    }
    scrollState.story = 0
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: "top top",
      end: "+=115%",
      pin: true,
      scrub: true,
      onUpdate: (s) => {
        scrollState.story = s.progress
        if (label.current) {
          label.current.textContent = STEPS[stepIndexForProgress(s.progress)]
        }
      },
    })
    return () => st.kill()
  }, [])

  return (
    <section
      ref={ref}
      className="relative z-20 h-[100svh] bg-ivory overflow-hidden"
      aria-label="Scroll story"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {canWebGL() ? (
          <Suspense fallback={null}>
            <ScrollStage
              k="story"
              room
              callouts
              modelUrl="/models/mid_century_lounge_chair_1k.glb"
            />
          </Suspense>
        ) : (
          <div className="ph w-full h-full" />
        )}
      </div>
      <div className="relative z-10 px-5 sm:px-8 md:px-12 pt-24 md:pt-28 pointer-events-none">
        <p className="eyebrow text-walnut">The Journey</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl mt-2">From object to home.</h2>
        <p ref={label} className="eyebrow text-burgundy mt-4 md:mt-6">
          Appears
        </p>
      </div>
    </section>
  )
}
