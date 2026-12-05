import { Link } from "react-router-dom"
import Logo from "./Logo"
import { useSettings } from "../context/SettingsContext"
import { formatAddress } from "../utils/format"
import { buildWhatsAppUrl } from "../utils/whatsapp"

export default function Footer() {
  const { settings } = useSettings()
  const brandName = settings?.brand?.name || "NAUME"
  const tagline = settings?.brand?.tagline || "The Art of Legacy"
  const addressText = formatAddress(settings?.address)
  const whatsappUrl = buildWhatsAppUrl(settings?.whatsappNumber)

  const socialLinks = [
    ["Instagram", settings?.social?.instagram],
    ["Facebook", settings?.social?.facebook],
    ["Pinterest", settings?.social?.pinterest],
    ["YouTube", settings?.social?.youtube],
  ].filter(([, url]) => Boolean(url && String(url).trim()))

  return (
    <footer className="relative z-20 bg-ivory text-charcoal border-t-[8px] border-champagne/85 px-5 sm:px-8 md:px-12 pt-8 pb-24 md:pt-12 md:pb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 md:gap-8">
        <div className="col-span-2 md:col-span-2">
          <Logo light={false} />
          <p className="eyebrow text-walnut mt-2 md:mt-3">{tagline}</p>
          <p className="mt-2 md:mt-3 max-w-sm text-warm text-xs sm:text-sm leading-relaxed">
            Furniture created to become part of your legacy.
          </p>
          {(addressText || settings?.contact?.email || settings?.contact?.phone || whatsappUrl) && (
            <div className="mt-3 md:mt-4 space-y-1 text-xs text-warm">
              {addressText && <p>{addressText}</p>}
              {settings?.contact?.phone && <p>{settings.contact.phone}</p>}
              {settings?.contact?.email && <p>{settings.contact.email}</p>}
              {whatsappUrl && (
                <p className="pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-burgundy hover:text-deep"
                  >
                    WhatsApp Concierge
                  </a>
                </p>
              )}
            </div>
          )}
        </div>

        <div className="col-span-1 md:border-l md:border-[#E8E2D9] md:pl-8">
          <h3 className="eyebrow mb-2.5 md:mb-3 text-charcoal">Explore</h3>
          <ul className="space-y-1.5 md:space-y-2 text-xs sm:text-sm text-warm">
            <li><Link to="/collections/all" className="hover:text-burgundy transition">All Pieces</Link></li>
            <li><Link to="/#collections" className="hover:text-burgundy transition">Collections</Link></li>
            <li><Link to="/#story" className="hover:text-burgundy transition">Our Story</Link></li>
            <li><Link to="/#craft" className="hover:text-burgundy transition">Craftsmanship</Link></li>
            <li><Link to="/#contact" className="hover:text-burgundy transition">Contact</Link></li>
          </ul>
        </div>

        <div className="col-span-1 md:border-l md:border-[#E8E2D9] md:pl-8">
          <h3 className="eyebrow mb-2.5 md:mb-3 text-charcoal">Legal</h3>
          <ul className="space-y-1.5 md:space-y-2 text-xs sm:text-sm text-warm">
            <li><Link to="/privacy" className="hover:text-burgundy transition">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-burgundy transition">Terms &amp; Conditions</Link></li>
          </ul>
          {socialLinks.length > 0 && (
            <div className="mt-4 md:mt-5">
              <h4 className="eyebrow mb-1.5 md:mb-2 text-charcoal">Follow</h4>
              <ul className="space-y-1 md:space-y-1.5 text-xs sm:text-sm text-warm">
                {socialLinks.map(([label, url]) => (
                  <li key={label}>
                    <a href={url} target="_blank" rel="noreferrer" className="hover:text-burgundy transition">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 pt-4 md:mt-8 md:pt-6 border-t border-[#E8E2D9] flex flex-wrap items-center justify-between gap-3 text-xs text-warm">
        <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <Link to="/privacy" className="hover:text-charcoal">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-charcoal">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  )
}
