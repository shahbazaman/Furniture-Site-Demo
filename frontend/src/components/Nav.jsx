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
    const f = () => setScrolled(window.scrollY > 80)
    f()
    window.addEventListener("scroll", f, { passive: true })
    return () => window.removeEventListener("scroll", f)
  }, [])

  const ink = solid ? "text-ivory" : "text-charcoal"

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
        "fixed top-0 inset-x-0 z-50 transition-colors duration-500 " +
        (solid ? "bg-burgundy/95 backdrop-blur" : "bg-transparent")
      }
    >
      <nav aria-label="Main" className="flex items-center justify-between px-5 sm:px-8 md:px-12 h-16 sm:h-20">
        <Link to="/" onClick={(e) => handleNavClick(e, "/#home")}>
          <Logo light={solid} />
        </Link>
        <ul className={"hidden lg:flex gap-8 xl:gap-10 eyebrow " + ink}>
          {links.map(([l, h]) => (
            <li key={l}>
              <Link to={h} onClick={(e) => handleNavClick(e, h)} className="hover:opacity-60 transition">
                {l}
              </Link>
            </li>
          ))}
        </ul>
        <div className={"flex items-center gap-5 " + ink}>
          <button
            type="button"
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((s) => !s)}
            className="hover:opacity-70 transition"
          >
            <Search size={18} />
          </button>
          <Link to="/admin" aria-label="Admin dashboard" className="hidden sm:block hover:opacity-70 transition">
            <User size={18} />
          </Link>
          <Link
            to={settings?.checkoutEnabled ? "/cart" : "/collections/all"}
            aria-label={settings?.checkoutEnabled ? "Shopping bag" : "Browse catalogue"}
            className="relative hover:opacity-70 transition"
          >
            <ShoppingBag size={18} />
            {settings?.checkoutEnabled && totalCount > 0 && (
              <span className="absolute -top-2 -right-2 text-[10px] bg-champagne text-deep rounded-full w-4 h-4 flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {searchOpen && (
        <form
          onSubmit={handleSearch}
          className="bg-ivory text-charcoal border-b border-champagne px-5 sm:px-8 md:px-12 py-3 flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3"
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
        <ul className="lg:hidden bg-burgundy text-ivory px-5 sm:px-8 pb-8 pt-2 space-y-4 eyebrow">
          {links.map(([l, h]) => (
            <li key={l}>
              <Link to={h} onClick={(e) => handleNavClick(e, h)}>
                {l}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/admin" onClick={() => setOpen(false)}>
              Admin
            </Link>
          </li>
        </ul>
      )}
    </header>
  )
}
