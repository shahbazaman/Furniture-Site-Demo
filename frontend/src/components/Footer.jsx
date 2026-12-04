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
    <footer className="relative z-20 bg-burgundy text-ivory border-t-[10px] border-champagne/85 px-5 sm:px-8 md:px-12 pt-7 pb-5 md:pt-12 md:pb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 md:gap-8">
        <div className="col-span-2 md:col-span-2">
          <Logo />
          <p className="eyebrow text-champagne mt-2 md:mt-3">{tagline}</p>
          <p className="mt-2 md:mt-3 max-w-sm text-ivory/70 text-xs sm:text-sm leading-relaxed">
            Furniture created to become part of your legacy.
          </p>
          {(addressText || settings?.contact?.email || settings?.contact?.phone || whatsappUrl) && (
            <div className="mt-3 md:mt-4 space-y-1 text-xs text-ivory/75">
              {addressText && <p>{addressText}</p>}
              {settings?.contact?.phone && <p>{settings.contact.phone}</p>}
              {settings?.contact?.email && <p>{settings.contact.email}</p>}
              {whatsappUrl && (
                <p className="pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-champagne hover:text-ivory"
                  >
                    WhatsApp Concierge
                  </a>
                </p>
              )}
            </div>
          )}
        </div>

        <div className="col-span-1">
          <h3 className="eyebrow mb-2.5 md:mb-3 text-champagne">Explore</h3>
          <ul className="space-y-1.5 md:space-y-2 text-xs sm:text-sm text-ivory/80">
            <li><Link to="/collections/all">All Pieces</Link></li>
            <li><Link to="/#collections">Collections</Link></li>
            <li><Link to="/#story">Our Story</Link></li>
            <li><Link to="/#craft">Craftsmanship</Link></li>
            <li><Link to="/#contact">Contact</Link></li>
          </ul>
        </div>

        <div className="col-span-1">
          <h3 className="eyebrow mb-2.5 md:mb-3 text-champagne">Legal</h3>
          <ul className="space-y-1.5 md:space-y-2 text-xs sm:text-sm text-ivory/80">
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
          </ul>
          {socialLinks.length > 0 && (
            <div className="mt-4 md:mt-5">
              <h4 className="eyebrow mb-1.5 md:mb-2 text-champagne">Follow</h4>
              <ul className="space-y-1 md:space-y-1.5 text-xs sm:text-sm text-ivory/80">
                {socialLinks.map(([label, url]) => (
                  <li key={label}>
                    <a href={url} target="_blank" rel="noreferrer" className="hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <p className="mt-5 pt-4 md:mt-8 md:pt-6 border-t border-ivory/10 text-xs text-ivory/50">
        © {new Date().getFullYear()} {brandName}. All rights reserved.
      </p>
    </footer>
  )
}
