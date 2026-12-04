import { useEffect, useState } from "react"
import { testimonialService } from "../services/testimonialService"

// Only approved, admin-supplied reviews are shown. No fake testimonials.
export default function Testimonials() {
  const [items, setItems] = useState([])

  useEffect(() => {
    let active = true
    testimonialService
      .list()
      .then((list) => {
        if (active) setItems(list)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  if (!items.length) return null

  return (
    <section className="relative z-20 px-5 sm:px-8 md:px-12 py-16 md:py-24 bg-cream">
      <p className="eyebrow text-walnut">Testimonials</p>
      <h2 className="text-3xl sm:text-4xl mb-8 md:mb-10 mt-2">Words from our clients</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {items.map((x) => (
          <figure key={x._id} className="border-t border-champagne pt-6">
            <blockquote className="serif text-2xl leading-snug">“{x.review}”</blockquote>
            <figcaption className="eyebrow mt-4 text-warm">
              {x.customerName}
              {x.relatedProduct?.name ? ` · ${x.relatedProduct.name}` : ""}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
