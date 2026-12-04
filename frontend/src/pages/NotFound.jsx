import { Link } from "react-router-dom"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found — RUVARI" />
      <Nav />
      <main className="pt-32 pb-24 px-6 md:px-12 min-h-[75vh] bg-ivory flex flex-col items-center justify-center text-center">
        <p className="eyebrow text-walnut">404</p>
        <h1 className="text-4xl md:text-6xl mt-3">Page not found.</h1>
        <p className="text-warm mt-4 max-w-md text-sm">
          The page you are looking for does not exist or has moved.
        </p>
        <Link to="/" className="btn btn-solid mt-8">
          Return home
        </Link>
      </main>
      <Footer />
    </>
  )
}
