import { useEffect, useState } from "react"
import { api } from "../services/api"
// Only approved, admin-supplied reviews are shown. No fake testimonials.
export default function Testimonials() {
  const [t, setT] = useState([])
  useEffect(() => { api.get("/testimonials").then((r) => setT(r.data.testimonials || r.data)).catch(() => {}) }, [])
  if (!t.length) return null
  return (<section className="px-6 md:px-12 py-24 bg-cream"><h2 className="text-4xl mb-10">Words from our clients</h2><div className="grid md:grid-cols-3 gap-8">{t.map((x) => <figure key={x._id}><blockquote className="serif text-2xl">“{x.review}”</blockquote><figcaption className="eyebrow mt-4 text-warm">{x.customerName}</figcaption></figure>)}</div></section>)
}
