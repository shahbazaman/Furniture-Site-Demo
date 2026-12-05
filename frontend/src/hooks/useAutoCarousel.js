import { useEffect, useState } from "react"

export function useAutoCarousel(trackRef, { intervalMs = 3600, gap = 16, enabled = true } = {}) {
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!enabled || paused) return
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    const timer = setInterval(() => {
      const el = trackRef.current
      if (!el || el.scrollWidth <= el.clientWidth + 4) return
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" })
        return
      }
      const cardWidth = el.firstElementChild?.getBoundingClientRect().width
      const step = cardWidth ? cardWidth + gap : Math.max(260, el.clientWidth * 0.65)
      el.scrollBy({ left: step, behavior: "smooth" })
    }, intervalMs)

    return () => clearInterval(timer)
  }, [trackRef, intervalMs, gap, enabled, paused])

  return {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onTouchStart: () => setPaused(true),
    onTouchEnd: () => setPaused(false),
  }
}
