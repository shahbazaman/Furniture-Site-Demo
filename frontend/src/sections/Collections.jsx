const C = [["Living Room", "md:col-span-7"], ["Bedroom", "md:col-span-5"], ["Dining Room", "md:col-span-5"], ["Office Furniture", "md:col-span-7"], ["Sofas & Lounge Chairs", "md:col-span-7"], ["Custom Furniture", "md:col-span-5"]]
export default function Collections() {
  return (
    <section id="collections" className="px-6 md:px-12 py-24 bg-cream">
      <p className="eyebrow text-walnut">Signature Collections</p><h2 className="text-4xl md:text-6xl mt-3 mb-12">Spaces, composed.</h2>
      <div className="grid md:grid-cols-12 gap-5">
        {C.map(([n, span]) => <a key={n} href="#featured" className={"group relative block overflow-hidden aspect-[4/3] " + span}><div className="ph absolute inset-0 transition-transform duration-700 group-hover:scale-105" /><span className="absolute left-6 bottom-8 serif text-3xl text-deep">{n}</span></a>)}
      </div>
      <p className="text-xs text-warm mt-6">Collection pages and admin-managed categories arrive with the backend (Account 2).</p>
    </section>
  )
}
