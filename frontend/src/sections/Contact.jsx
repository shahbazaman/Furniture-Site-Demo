import { useEffect, useState } from "react"
import { enquiry } from "../context/enquiry"
import { enquiryService } from "../services/enquiryService"
import { useSettings } from "../context/SettingsContext"
import { formatAddress } from "../utils/format"
import { buildWhatsAppUrl } from "../utils/whatsapp"

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "" })
  const [meta, setMeta] = useState(null)
  const [st, setSt] = useState({ s: "idle", msg: "" })
  const { settings } = useSettings()

  useEffect(() => {
    if (enquiry.message) {
      setF((o) => ({ ...o, message: enquiry.message }))
      setMeta(enquiry.meta || null)
    }
    const l = (m, nextMeta) => {
      setF((o) => ({ ...o, message: m }))
      setMeta(nextMeta || null)
    }
    enquiry.listeners.add(l)
    return () => enquiry.listeners.delete(l)
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setSt({ s: "busy", msg: "" })
    try {
      await enquiryService.create({
        customerName: f.name,
        email: f.email,
        phone: f.phone,
        message: f.message,
        ...(meta || {}),
      })
      setSt({ s: "ok", msg: "Thank you. Your enquiry was received." })
      setF({ name: "", email: "", phone: "", message: "" })
      setMeta(null)
    } catch (err) {
      setSt({
        s: "err",
        msg: err.response?.data?.message || "Could not send enquiry. Please try again later.",
      })
    }
  }

  const addressText = formatAddress(settings?.address)
  const whatsappUrl = buildWhatsAppUrl(settings?.whatsappNumber)
  const hasContactInfo = Boolean(
    addressText ||
      settings?.contact?.phone ||
      settings?.contact?.email ||
      settings?.businessHours ||
      settings?.googleMapsUrl ||
      whatsappUrl
  )

  const heading = settings?.homepage?.contactHeading || "LET’S CREATE SOMETHING TIMELESS."
  const subheading =
    settings?.homepage?.contactSubheading ||
    "Discover furniture that brings character, comfort and elegance into your space."

  const inp =
    "w-full bg-transparent border-b border-ivory/40 py-3 outline-none focus:border-ivory placeholder:text-ivory/50"

  return (
    <section id="contact" className="relative z-20 px-5 sm:px-8 md:px-12 py-12 md:py-16 bg-burgundy text-ivory grid md:grid-cols-2 gap-8 md:gap-12">
      <div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl leading-[1.06]">{heading}</h2>
        <p className="mt-4 text-sm text-ivory/80 max-w-md">{subheading}</p>

        {hasContactInfo ? (
          <div className="mt-6 space-y-2.5 text-sm text-ivory/80">
            {addressText && (
              <p>
                <span className="eyebrow text-champagne block mb-1">Showroom</span>
                {addressText}
              </p>
            )}
            {settings?.contact?.phone && (
              <p>
                <span className="eyebrow text-champagne block mb-1">Phone</span>
                <a href={`tel:${settings.contact.phone}`} className="hover:underline">
                  {settings.contact.phone}
                </a>
              </p>
            )}
            {settings?.contact?.email && (
              <p>
                <span className="eyebrow text-champagne block mb-1">Email</span>
                <a href={`mailto:${settings.contact.email}`} className="hover:underline">
                  {settings.contact.email}
                </a>
              </p>
            )}
            {settings?.businessHours && (
              <p>
                <span className="eyebrow text-champagne block mb-1">Hours</span>
                {settings.businessHours}
              </p>
            )}
            <div className="flex flex-wrap gap-3 pt-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn border-champagne text-champagne hover:bg-champagne hover:text-deep !py-2.5 !px-5"
                >
                  Chat on WhatsApp
                </a>
              )}
              {settings?.googleMapsUrl && (
                <a
                  href={settings.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn border-ivory/50 text-ivory hover:bg-ivory hover:text-burgundy !py-2.5 !px-5"
                >
                  Open in Maps
                </a>
              )}
            </div>
          </div>
        ) : (
          <p className="mt-6 text-xs sm:text-sm text-ivory/60">
            Showroom address, phone, WhatsApp, email, hours and map: not yet supplied. They will
            appear here once added in the admin dashboard.
          </p>
        )}
      </div>

      <form onSubmit={submit} className="space-y-4" aria-label="Enquiry form">
        <label className="block">
          <span className="sr-only">Name</span>
          <input
            required
            className={inp}
            placeholder="Name"
            value={f.name}
            onChange={(e) => setF({ ...f, name: e.target.value })}
          />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input
            type="email"
            required
            className={inp}
            placeholder="Email"
            value={f.email}
            onChange={(e) => setF({ ...f, email: e.target.value })}
          />
        </label>
        <label className="block">
          <span className="sr-only">Phone</span>
          <input
            className={inp}
            placeholder="Phone"
            value={f.phone}
            onChange={(e) => setF({ ...f, phone: e.target.value })}
          />
        </label>
        <label className="block">
          <span className="sr-only">Message</span>
          <textarea
            required
            rows={3}
            className={inp}
            placeholder="Message"
            value={f.message}
            onChange={(e) => setF({ ...f, message: e.target.value })}
          />
        </label>
        <div className="pt-2 flex justify-center">
          <button disabled={st.s === "busy"} className="btn border-ivory hover:bg-ivory hover:text-burgundy">
            {st.s === "busy" ? "Sending…" : "Send enquiry"}
          </button>
        </div>
        {st.msg && (
          <p role="status" className="text-sm text-center">
            {st.msg}
          </p>
        )}
      </form>
    </section>
  )
}
