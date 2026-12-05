import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Menu, MessageCircle, Search, ShoppingBag, Truck, X } from "lucide-react"
import { useCart } from "../context/CartContext"
import { useSettings } from "../context/SettingsContext"
import { buildWhatsAppUrl } from "../utils/whatsapp"

const MENU_LINKS = [
  ["Home", "/#home"],
  ["All Collections", "/collections/all"],
  ["Our Story", "/#story"],
  ["Craftsmanship", "/#craft"],
  ["Contact & Studio", "/#contact"],
  ["Admin Dashboard", "/admin"],
]

export default function MobileBottomBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const location = useLocation()
  const navigate = useNavigate()
  const { totalCount } = useCart()
  const { settings } = useSettings()

  const isAdmin = location.pathname.startsWith("/admin")
  const whatsappUrl = buildWhatsAppUrl(settings?.whatsappNumber)

  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.hash])

  if (isAdmin) return null

  const handleLinkClick = (e, href) => {
    setMenuOpen(false)
    if (location.pathname === "/" && href.startsWith("/#")) {
      e.preventDefault()
      document.getElementById(href.slice(2))?.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    setSearchOpen(false)
    navigate(trimmed ? `/collections/all?search=${encodeURIComponent(trimmed)}` : "/collections/all")
  }

  const handleChat = () => {
    setMenuOpen(false)
    setSearchOpen(false)
    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer")
      return
    }
    if (location.pathname === "/") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
    } else {
      navigate("/#contact")
    }
  }

  return (
    <div className="md:hidden">
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-charcoal/40 backdrop-blur-[1px]"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="absolute bottom-[72px] inset-x-0 bg-ivory border-t border-[#E6DFD5] px-5 py-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-cream">
              <span className="eyebrow text-walnut">Navigation</span>
              <button
                type="button"
                aria-label="Close mobile menu"
                onClick={() => setMenuOpen(false)}
                className="p-1 text-charcoal"
              >
                <X size={18} />
              </button>
            </div>
            <ul className="space-y-2.5 eyebrow text-charcoal">
              {MENU_LINKS.map(([label, href]) => (
                <li key={label} className="border-b border-cream/80 pb-2">
                  <Link
                    to={href}
                    onClick={(e) => handleLinkClick(e, href)}
                    className="block py-1 hover:text-burgundy transition"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {searchOpen && (
        <div
          className="fixed inset-0 z-40 bg-charcoal/40 backdrop-blur-[1px]"
          onClick={() => setSearchOpen(false)}
        >
          <form
            onSubmit={handleSearch}
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-[72px] inset-x-0 bg-ivory border-t border-[#E6DFD5] px-4 py-3.5 flex items-center gap-2 shadow-2xl"
          >
            <Search size={17} className="text-warm shrink-0" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search furniture pieces…"
              className="flex-1 min-w-0 bg-cream/60 border border-[#DCD4C8] rounded-md px-3 py-2 text-sm outline-none focus:border-burgundy"
            />
            <button type="submit" className="btn btn-solid rounded-md !py-2 !px-4">
              Go
            </button>
            <button
              type="button"
              aria-label="Close mobile search"
              onClick={() => setSearchOpen(false)}
              className="p-1.5 text-warm"
            >
              <X size={18} />
            </button>
          </form>
        </div>
      )}

      <nav
        aria-label="Mobile quick actions"
        className="fixed bottom-0 inset-x-0 z-50 bg-ivory/95 backdrop-blur-md border-t border-[#E6DFD5] shadow-[0_-4px_18px_rgba(35,35,35,0.06)]"
      >
        <div className="grid grid-cols-5 h-[72px] items-center px-2">
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false)
              setMenuOpen((o) => !o)
            }}
            aria-label="Open mobile menu"
            aria-expanded={menuOpen}
            className="group flex flex-col items-center justify-center gap-1 text-charcoal hover:text-burgundy transition-colors duration-200"
          >
            <span
              className={
                "h-9 w-9 rounded-md flex items-center justify-center transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-sm group-active:scale-95 " +
                (menuOpen
                  ? "bg-burgundy text-ivory"
                  : "bg-cream group-hover:bg-champagne/45 group-active:bg-burgundy group-active:text-ivory")
              }
            >
              <Menu size={17} strokeWidth={1.8} />
            </span>
            <span className="text-[10px] font-medium leading-none">Menu</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              setSearchOpen((o) => !o)
            }}
            aria-label="Search mobile"
            aria-expanded={searchOpen}
            className="group flex flex-col items-center justify-center gap-1 text-charcoal hover:text-burgundy transition-colors duration-200"
          >
            <span
              className={
                "h-9 w-9 rounded-md flex items-center justify-center transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-sm group-active:scale-95 " +
                (searchOpen
                  ? "bg-burgundy text-ivory"
                  : "bg-cream group-hover:bg-champagne/45 group-active:bg-burgundy group-active:text-ivory")
              }
            >
              <Search size={17} strokeWidth={1.8} />
            </span>
            <span className="text-[10px] font-medium leading-none">Search</span>
          </button>

          <Link
            to="/collections/all"
            className="group flex flex-col items-center justify-center gap-1 text-charcoal hover:text-burgundy transition-colors duration-200"
          >
            <span
              className={
                "h-9 w-9 rounded-md flex items-center justify-center transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-sm group-active:scale-95 " +
                (location.pathname.startsWith("/collections")
                  ? "bg-burgundy text-ivory"
                  : "bg-cream group-hover:bg-champagne/45 group-active:bg-burgundy group-active:text-ivory")
              }
            >
              <Truck size={17} strokeWidth={1.8} />
            </span>
            <span className="text-[10px] font-medium leading-none">Quick</span>
          </Link>

          <Link
            to="/cart"
            className="group relative flex flex-col items-center justify-center gap-1 text-charcoal hover:text-burgundy transition-colors duration-200"
          >
            <span
              className={
                "relative h-9 w-9 rounded-md flex items-center justify-center transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-sm group-active:scale-95 " +
                (location.pathname === "/cart"
                  ? "bg-burgundy text-ivory"
                  : "bg-cream group-hover:bg-champagne/45 group-active:bg-burgundy group-active:text-ivory")
              }
            >
              <ShoppingBag size={17} strokeWidth={1.8} />
              <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-burgundy text-ivory text-[9px] font-medium flex items-center justify-center leading-none">
                {totalCount}
              </span>
            </span>
            <span className="text-[10px] font-medium leading-none">Cart</span>
          </Link>

          <button
            type="button"
            onClick={handleChat}
            aria-label="Chat with studio"
            className="group flex flex-col items-center justify-center gap-1 text-charcoal hover:text-burgundy transition-colors duration-200"
          >
            <span className="h-9 w-9 rounded-md bg-cream flex items-center justify-center transition-all duration-200 group-hover:-translate-y-0.5 group-hover:bg-champagne/45 group-hover:shadow-sm group-active:scale-95 group-active:bg-burgundy group-active:text-ivory">
              <MessageCircle size={17} strokeWidth={1.8} />
            </span>
            <span className="text-[10px] font-medium leading-none">Chat</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
