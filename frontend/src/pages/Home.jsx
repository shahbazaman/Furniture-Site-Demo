import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import Loader from "../components/Loader"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"
import Hero from "../sections/Hero"
import Story from "../sections/Story"
import Collections from "../sections/Collections"
import ScrollStory from "../sections/ScrollStory"
import Configurator from "../sections/Configurator"
import Featured from "../sections/Featured"
import Craft from "../sections/Craft"
import Lookbook from "../sections/Lookbook"
import Testimonials from "../sections/Testimonials"
import Contact from "../sections/Contact"
import { useSettings } from "../context/SettingsContext"

export default function Home() {
  const [ready, setReady] = useState(false)
  const { settings } = useSettings()
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [location.hash])

  return (
    <>
      <SEO
        title={settings?.seo?.title || "NAUME — The Art of Legacy"}
        description={
          settings?.seo?.description ||
          "NAUME: premium furniture designed to live, built to last. The Art of Legacy."
        }
      />
      {!ready && <Loader onDone={() => setReady(true)} />}
      <Nav />
      <main>
        {/* Shared sticky wrapper so Story immediately slides up over sticky Hero */}
        <div className="relative">
          <Hero />
          <Story />
        </div>
        <Collections />
        <ScrollStory />
        <Configurator />
        <Featured />
        <Craft />
        <Lookbook />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
