import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const P = [
  ["01", "Timeless Design", "Furniture that transcends temporary trends."],
  ["02", "Crafted With Purpose", "Attention to detail in every material, shape and finish."],
  ["03", "Made For Generations", "Furniture designed to become part of lasting memories."],
]

export default function Story() {
  const sectionRef = useRef()
  const innerRef = useRef()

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

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative z-20 bg-ivory shadow-[0_-24px_60px_rgba(36,33,31,0.12)] px-5 sm:px-8 md:px-12 py-16 sm:py-24 md:py-28"
    >
      <div ref={innerRef} className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-7">
          <h2 className="text-3xl sm:text-5xl md:text-6xl leading-tight">
            MORE THAN FURNITURE.<br />A LEGACY IN EVERY DETAIL.
          </h2>
          <p className="mt-6 sm:mt-8 max-w-lg text-warm leading-relaxed text-sm sm:text-base">
            At Ruvari, furniture is more than an object. It is a reflection of identity,
            craftsmanship and the spaces we call home.
          </p>
          <div className="mt-10 sm:mt-16 grid sm:grid-cols-3 gap-6 sm:gap-8">
            {P.map(([n, t, d]) => (
              <div key={n} className="border-t border-champagne pt-5">
                <p className="eyebrow text-walnut">{n}</p>
                <h3 className="text-xl sm:text-2xl mt-3 uppercase">{t}</h3>
                <p className="text-sm text-warm mt-2">{d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="md:col-span-5 grid gap-6">
          <div className="aspect-[4/5] bg-cream overflow-hidden">
            <img
              src="/images/jean-philippe-delberghe-T5BF4OyQLwU-unsplash.jpg"
              alt="Sculptural sofa in a composed architectural room"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/9] md:w-2/3 md:ml-auto bg-cream overflow-hidden">
            <img
              src="/images/lisa-amann-lDAkoo6TpWE-unsplash.jpg"
              alt="Close-up of woven upholstery texture"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
