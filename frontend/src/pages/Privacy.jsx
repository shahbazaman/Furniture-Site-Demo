import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"
import { useSettings } from "../context/SettingsContext"

export default function Privacy() {
  const { settings } = useSettings()
  const brand = settings?.brand?.name || "RUVARI"

  return (
    <>
      <SEO title={`Privacy Policy — ${brand}`} description={`Privacy policy for ${brand}.`} />
      <Nav />
      <main className="pt-28 pb-24 px-6 md:px-12 min-h-screen bg-ivory">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="eyebrow text-walnut">Legal</p>
          <h1 className="text-4xl md:text-5xl">Privacy Policy</h1>
          <p className="text-sm text-warm leading-relaxed">
            {brand} collects only the contact details and project notes you choose to share when
            submitting an enquiry or placing an order. This information is used solely to respond
            to your request, prepare bespoke furniture specifications, or coordinate delivery.
          </p>
          <p className="text-sm text-warm leading-relaxed">
            We do not sell or rent client information to third parties. To update or remove your
            enquiry records, please contact us using the showroom details listed on the contact
            section once configured.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
