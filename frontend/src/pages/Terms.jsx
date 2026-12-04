import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"
import { useSettings } from "../context/SettingsContext"

export default function Terms() {
  const { settings } = useSettings()
  const brand = settings?.brand?.name || "RUVARI"

  return (
    <>
      <SEO title={`Terms & Conditions — ${brand}`} description={`Terms and conditions for ${brand}.`} />
      <Nav />
      <main className="pt-28 pb-24 px-6 md:px-12 min-h-screen bg-ivory">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="eyebrow text-walnut">Legal</p>
          <h1 className="text-4xl md:text-5xl">Terms &amp; Conditions</h1>
          <p className="text-sm text-warm leading-relaxed">
            All bespoke and made-to-order pieces are crafted to confirmed specifications,
            upholstery selections, and timber finishes. Natural variations in grain, stone, and
            textile weave are inherent characteristics of authentic materials.
          </p>
          <p className="text-sm text-warm leading-relaxed">
            Lead times, pricing, and delivery schedules are confirmed in writing prior to order
            commencement. 3D previews are visual representations; final material samples are
            available upon enquiry.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
