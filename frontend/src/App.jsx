import { useState } from "react"
import Loader from "./components/Loader"; import Nav from "./components/Nav"; import Footer from "./components/Footer"
import Hero from "./sections/Hero"; import Story from "./sections/Story"; import Collections from "./sections/Collections"
import ScrollStory from "./sections/ScrollStory"; import Configurator from "./sections/Configurator"; import Featured from "./sections/Featured"
import Craft from "./sections/Craft"; import Lookbook from "./sections/Lookbook"; import Testimonials from "./sections/Testimonials"; import Contact from "./sections/Contact"
export default function App() {
  const [ready, setReady] = useState(false)
  return (
    <>
      {!ready && <Loader onDone={() => setReady(true)} />}
      <Nav />
      <main><Hero /><Story /><Collections /><ScrollStory /><Configurator /><Featured /><Craft /><Lookbook /><Testimonials /><Contact /></main>
      <Footer />
    </>
  )
}
