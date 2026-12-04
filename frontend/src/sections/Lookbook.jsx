const L = ["Contemporary Living Room", "Minimalist Bedroom", "Luxury Dining Room", "Modern Office", "Warm Wooden Interiors"]
export default function Lookbook() {
  return (
    <section className="px-6 md:px-12 py-24">
      <p className="eyebrow text-walnut">Lookbook</p><h2 className="text-4xl md:text-6xl mt-2 mb-10">Interior inspiration</h2>
      <div className="grid md:grid-cols-6 gap-5">{L.map((n, i) => <div key={n} className={"ph aspect-[4/5] " + (i === 0 ? "md:col-span-3 md:row-span-2 md:aspect-auto" : "md:col-span-3 md:aspect-[16/9]") } role="img" aria-label={"Placeholder: " + n}><span className="absolute top-4 left-4 serif text-2xl text-deep">{n}</span></div>)}</div>
    </section>
  )
}
