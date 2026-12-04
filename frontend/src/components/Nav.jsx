import { useEffect, useState } from "react"
import { Search, User, ShoppingBag, Menu, X } from "lucide-react"
import Logo from "./Logo"
const links = [["Home", "#home"], ["Collections", "#collections"], ["Our Story", "#story"], ["Craftsmanship", "#craft"], ["Contact", "#contact"]]
export default function Nav() {
  const [solid, setSolid] = useState(false); const [open, setOpen] = useState(false)
  useEffect(() => { const f = () => setSolid(window.scrollY > 80); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f) }, [])
  const ink = solid ? "text-ivory" : "text-charcoal"
  return (
    <header className={"fixed top-0 inset-x-0 z-50 transition-colors duration-500 " + (solid ? "bg-burgundy/95 backdrop-blur" : "bg-transparent")}>
      <nav aria-label="Main" className="flex items-center justify-between px-6 md:px-12 h-20">
        <a href="#home"><Logo light={solid} /></a>
        <ul className={"hidden md:flex gap-10 eyebrow " + ink}>{links.map(([l, h]) => <li key={l}><a href={h} className="hover:opacity-60 transition">{l}</a></li>)}</ul>
        <div className={"flex items-center gap-5 " + ink}>
          <a href="#featured" aria-label="Search products"><Search size={18} /></a>
          <a href="/admin" aria-label="Account" className="hidden sm:block"><User size={18} /></a>
          <a href="#featured" aria-label="Shopping bag"><ShoppingBag size={18} /></a>
          <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {open && <ul className="md:hidden bg-burgundy text-ivory px-6 pb-8 space-y-5 eyebrow">{links.map(([l, h]) => <li key={l}><a href={h} onClick={() => setOpen(false)}>{l}</a></li>)}</ul>}
    </header>
  )
}
