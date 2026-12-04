import { useEffect, useState } from "react"
import { Heart } from "lucide-react"
import { api } from "../services/api"
// PLACEHOLDER products shown only if the backend is unreachable. Real catalogue comes from MongoDB (/api/products).
const SAMPLE = ["Signature Sofa", "Lounge Chair", "Dining Table", "Wardrobe"].map((n, i) => ({ _id: "s" + i, name: n, category: "Sample", description: "Sample entry — replaced by database products.", sample: true }))
export default function Featured() {
  const [items, setItems] = useState(null); const [live, setLive] = useState(false); const [wish, setWish] = useState({})
  useEffect(() => { api.get("/products", { params: { featured: true } }).then((r) => { setItems(r.data.products || r.data); setLive(true) }).catch(() => setItems(SAMPLE)) }, [])
  return (
    <section id="featured" className="px-6 md:px-12 py-24">
      <p className="eyebrow text-walnut">Featured</p><h2 className="text-4xl md:text-6xl mt-2 mb-10">Selected pieces</h2>
      {!live && items && <p className="text-xs text-warm mb-6">Backend not connected — showing clearly labelled sample cards.</p>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {(items || []).map((p) => (
          <article key={p._id} className="group">
            <div className="ph aspect-[3/4] overflow-hidden relative"><button aria-label="Add to wishlist" aria-pressed={!!wish[p._id]} onClick={() => setWish({ ...wish, [p._id]: !wish[p._id] })} className="absolute top-3 right-3 z-10"><Heart size={18} fill={wish[p._id] ? "#603637" : "none"} /></button></div>
            <p className="eyebrow text-warm mt-4">{p.category?.name || p.category}</p><h3 className="text-2xl">{p.name}</h3>
            <p className="text-sm text-warm">{p.description}</p>
            {p.price != null && <p className="mt-1">₹{p.price}</p>}
            {!p.sample && <a href={"/products/" + p.slug} className="eyebrow text-burgundy mt-3 inline-block">View details</a>}
          </article>
        ))}
      </div>
    </section>
  )
}
