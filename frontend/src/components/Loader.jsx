import { useEffect, useRef, useState } from "react"
import Logo from "./Logo"
export default function Loader({ onDone }) {
  const [p, setP] = useState(0); const [out, setOut] = useState(false)
  const doneRef = useRef(onDone)
  doneRef.current = onDone
  useEffect(() => {
    let v = 0; const t = setInterval(() => { v += 6 + Math.random() * 10; if (v >= 100) { v = 100; clearInterval(t); setTimeout(() => setOut(true), 250); setTimeout(() => doneRef.current?.(), 1000) } setP(v) }, 80)
    return () => clearInterval(t)
  }, [])
  return (
    <div role="status" aria-label="Loading" className="fixed inset-0 z-[100] bg-burgundy flex flex-col items-center justify-center transition-opacity duration-700" style={{ opacity: out ? 0 : 1, pointerEvents: out ? "none" : "auto" }}>
      <Logo className="scale-150" />
      <p className="eyebrow text-champagne mt-8">The Art of Legacy</p>
      <div className="w-48 h-px bg-ivory/20 mt-10"><div className="h-px bg-ivory transition-all" style={{ width: p + "%" }} /></div>
    </div>
  )
}
