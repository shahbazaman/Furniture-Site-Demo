import { useEffect, useState } from "react"
import { settingsService } from "../../services/settingsService"
import { useSettings } from "../../context/SettingsContext"
import SEO from "../../components/SEO"

const inp = "w-full border border-champagne bg-ivory px-3 py-2 text-sm outline-none focus:border-burgundy"

export default function Settings() {
  const { setSettings: setContextSettings } = useSettings()
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    settingsService
      .get()
      .then((s) => setForm(s))
      .catch(() => setError("Unable to load settings."))
  }, [])

  if (!form) {
    return (
      <p className="text-sm text-warm">{error || "Loading settings…"}</p>
    )
  }

  const updateNested = (section, key, value) => {
    setForm((prev) => ({
      ...prev,
      [section]: { ...(prev[section] || {}), [key]: value },
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setNotice("")
    setError("")
    try {
      const updated = await settingsService.update(form)
      setForm(updated)
      setContextSettings(updated)
      setNotice("Settings saved and published.")
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update settings.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <SEO title="Site Settings — RUVARI Admin" />
      <div className="space-y-6">
        <div>
          <p className="eyebrow text-walnut">Configuration</p>
          <h1 className="text-3xl md:text-4xl mt-1">Site Settings</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 bg-cream border border-champagne p-6 md:p-8">
          <section className="space-y-4">
            <h2 className="eyebrow text-walnut">Brand &amp; Logo</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                placeholder="Brand name"
                className={inp}
                value={form.brand?.name || ""}
                onChange={(e) => updateNested("brand", "name", e.target.value)}
              />
              <input
                placeholder="Tagline"
                className={inp}
                value={form.brand?.tagline || ""}
                onChange={(e) => updateNested("brand", "tagline", e.target.value)}
              />
              <input
                placeholder="Logo URL (leave blank for placeholder)"
                className={inp}
                value={form.logoUrl || ""}
                onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
              />
            </div>
          </section>

          <section className="space-y-4 border-t border-champagne pt-6">
            <h2 className="eyebrow text-walnut">Contact, WhatsApp &amp; Hours</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Email"
                className={inp}
                value={form.contact?.email || ""}
                onChange={(e) => updateNested("contact", "email", e.target.value)}
              />
              <input
                placeholder="Phone"
                className={inp}
                value={form.contact?.phone || ""}
                onChange={(e) => updateNested("contact", "phone", e.target.value)}
              />
              <input
                placeholder="WhatsApp number with country code (e.g. 9198XXXXXXXX)"
                className={inp}
                value={form.whatsappNumber || ""}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              />
              <input
                placeholder="Business hours (e.g. Mon–Sat, 10:30 AM – 7:30 PM)"
                className={inp}
                value={form.businessHours || ""}
                onChange={(e) => setForm({ ...form, businessHours: e.target.value })}
              />
              <input
                placeholder="Google Maps URL"
                className={inp + " md:col-span-2"}
                value={form.googleMapsUrl || ""}
                onChange={(e) => setForm({ ...form, googleMapsUrl: e.target.value })}
              />
            </div>
          </section>

          <section className="space-y-4 border-t border-champagne pt-6">
            <h2 className="eyebrow text-walnut">Showroom Address</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                placeholder="Address line 1"
                className={inp}
                value={form.address?.line1 || ""}
                onChange={(e) => updateNested("address", "line1", e.target.value)}
              />
              <input
                placeholder="Address line 2"
                className={inp}
                value={form.address?.line2 || ""}
                onChange={(e) => updateNested("address", "line2", e.target.value)}
              />
              <input
                placeholder="City"
                className={inp}
                value={form.address?.city || ""}
                onChange={(e) => updateNested("address", "city", e.target.value)}
              />
              <input
                placeholder="State"
                className={inp}
                value={form.address?.state || ""}
                onChange={(e) => updateNested("address", "state", e.target.value)}
              />
              <input
                placeholder="Postal code"
                className={inp}
                value={form.address?.postalCode || ""}
                onChange={(e) => updateNested("address", "postalCode", e.target.value)}
              />
              <input
                placeholder="Country"
                className={inp}
                value={form.address?.country || ""}
                onChange={(e) => updateNested("address", "country", e.target.value)}
              />
            </div>
          </section>

          <section className="space-y-4 border-t border-champagne pt-6">
            <h2 className="eyebrow text-walnut">Social Links</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {["instagram", "facebook", "pinterest", "youtube"].map((net) => (
                <input
                  key={net}
                  placeholder={`${net.charAt(0).toUpperCase() + net.slice(1)} URL`}
                  className={inp}
                  value={form.social?.[net] || ""}
                  onChange={(e) => updateNested("social", net, e.target.value)}
                />
              ))}
            </div>
          </section>

          <section className="space-y-4 border-t border-champagne pt-6">
            <h2 className="eyebrow text-walnut">Homepage &amp; Craftsmanship Content</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Hero eyebrow"
                className={inp}
                value={form.homepage?.heroEyebrow || ""}
                onChange={(e) => updateNested("homepage", "heroEyebrow", e.target.value)}
              />
              <input
                placeholder="Hero title"
                className={inp}
                value={form.homepage?.heroTitle || ""}
                onChange={(e) => updateNested("homepage", "heroTitle", e.target.value)}
              />
              <input
                placeholder="Contact heading"
                className={inp}
                value={form.homepage?.contactHeading || ""}
                onChange={(e) => updateNested("homepage", "contactHeading", e.target.value)}
              />
              <input
                placeholder="Contact subheading"
                className={inp}
                value={form.homepage?.contactSubheading || ""}
                onChange={(e) => updateNested("homepage", "contactSubheading", e.target.value)}
              />
              <input
                placeholder="Craftsmanship title"
                className={inp}
                value={form.craftsmanship?.title || ""}
                onChange={(e) => updateNested("craftsmanship", "title", e.target.value)}
              />
              <input
                placeholder="Craftsmanship subtitle"
                className={inp}
                value={form.craftsmanship?.subtitle || ""}
                onChange={(e) => updateNested("craftsmanship", "subtitle", e.target.value)}
              />
            </div>
            <textarea
              rows={2}
              placeholder="Craftsmanship narrative"
              className={inp}
              value={form.craftsmanship?.body || ""}
              onChange={(e) => updateNested("craftsmanship", "body", e.target.value)}
            />
          </section>

          <section className="space-y-4 border-t border-champagne pt-6">
            <h2 className="eyebrow text-walnut">SEO &amp; Storefront Commerce</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Default SEO Title"
                className={inp}
                value={form.seo?.title || ""}
                onChange={(e) => updateNested("seo", "title", e.target.value)}
              />
              <input
                placeholder="Default OG Image URL"
                className={inp}
                value={form.seo?.ogImage || ""}
                onChange={(e) => updateNested("seo", "ogImage", e.target.value)}
              />
            </div>
            <textarea
              rows={2}
              placeholder="Default Meta Description"
              className={inp}
              value={form.seo?.description || ""}
              onChange={(e) => updateNested("seo", "description", e.target.value)}
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={Boolean(form.checkoutEnabled)}
                onChange={(e) => setForm({ ...form, checkoutEnabled: e.target.checked })}
              />
              Enable online cart &amp; checkout
            </label>
          </section>

          {notice && <p className="text-sm text-walnut">{notice}</p>}
          {error && <p className="text-sm text-burgundy">{error}</p>}

          <div>
            <button disabled={saving} className="btn btn-solid">
              {saving ? "Saving…" : "Save Settings"}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}
