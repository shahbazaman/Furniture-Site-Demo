import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Search, User, ShoppingBag, Menu, X } from "lucide-react"
import Logo from "./Logo"
import { useCart } from "../context/CartContext"
import { useSettings } from "../context/SettingsContext"

const links = [
  ["Home", "/#home"],
  ["Collections", "/collections/all"],
  ["Our Story", "/#story"],
  ["Craftsmanship", "/#craft"],
  ["Contact", "/#contact"],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const location = useLocation()
  const navigate = useNavigate()
  const { totalCount } = useCart()
  const { settings } = useSettings()

  const isHome = location.pathname === "/"
  const solid = !isHome || scrolled

  useEffect(() => {
    setOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f()
    window.addEventListener("scroll", f, { passive: true })
    return () => window.removeEventListener("scroll", f)
  }, [])

  const ink = "text-charcoal"

  const handleNavClick = (e, href) => {
    setOpen(false)
    if (isHome && href.startsWith("/#")) {
      e.preventDefault()
      const target = document.getElementById(href.slice(2))
      if (target) target.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    setSearchOpen(false)
    navigate(trimmed ? `/collections/all?search=${encodeURIComponent(trimmed)}` : "/collections/all")
  }

  return (
    <header
      className={
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b " +
        (solid
          ? "bg-ivory/95 backdrop-blur-md border-[#E8E2D9] shadow-[0_2px_14px_rgba(35,35,35,0.04)]"
          : "bg-ivory/90 backdrop-blur-sm border-[#EAE2D6]")
      }
    >
      <nav aria-label="Main" className="flex items-center justify-center md:justify-between px-5 sm:px-8 md:px-12 h-16 sm:h-20">
        <Link to="/" onClick={(e) => handleNavClick(e, "/#home")}>
          <Logo light={false} />
        </Link>
        <ul className={"hidden lg:flex gap-8 xl:gap-10 eyebrow " + ink}>
          {links.map(([l, h]) => (
            <li key={l}>
              <Link
                to={h}
                onClick={(e) => handleNavClick(e, h)}
                className="hover:text-burgundy transition-colors"
              >
                {l}
              </Link>
            </li>
          ))}
        </ul>
        <div className={"hidden md:flex items-center gap-2.5 sm:gap-3 " + ink}>
          <button
            type="button"
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((s) => !s)}
            className="h-9 w-9 rounded-md bg-cream hover:bg-champagne/30 flex items-center justify-center transition"
          >
            <Search size={17} />
          </button>
          <Link
            to="/admin"
            aria-label="Admin dashboard"
            className="hidden sm:flex h-9 w-9 rounded-md bg-cream hover:bg-champagne/30 items-center justify-center transition"
          >
            <User size={17} />
          </Link>
          <Link
            to={settings?.checkoutEnabled ? "/cart" : "/collections/all"}
            aria-label={settings?.checkoutEnabled ? "Shopping bag" : "Browse catalogue"}
            className="relative h-9 w-9 rounded-md bg-cream hover:bg-champagne/30 flex items-center justify-center transition"
          >
            <ShoppingBag size={17} />
            {settings?.checkoutEnabled && totalCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 text-[10px] bg-burgundy text-ivory rounded-full w-4 h-4 flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="lg:hidden h-9 w-9 rounded-md bg-cream flex items-center justify-center"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {searchOpen && (
        <form
          onSubmit={handleSearch}
          className="bg-ivory text-charcoal border-b border-champagne/60 px-5 sm:px-8 md:px-12 py-3 flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3"
        >
          <Search size={16} className="text-warm shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pieces…"
            className="flex-1 min-w-[140px] bg-transparent outline-none text-sm py-1"
          />
          <button type="submit" className="btn btn-solid !py-2 !px-4">
            Search
          </button>
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="p-1 text-warm hover:text-charcoal"
          >
            <X size={16} />
          </button>
        </form>
      )}

      {open && (
        <ul className="lg:hidden bg-ivory text-charcoal border-b border-[#E8E2D9] px-5 sm:px-8 pb-6 pt-3 space-y-3.5 eyebrow">
          {links.map(([l, h]) => (
            <li key={l} className="border-b border-cream pb-2.5">
              <Link to={h} onClick={(e) => handleNavClick(e, h)} className="block">
                {l}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/admin" onClick={() => setOpen(false)} className="block text-burgundy">
              Admin
            </Link>
          </li>
        </ul>
      )}
    </header>
  )
}
