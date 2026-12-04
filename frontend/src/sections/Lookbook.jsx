const LOOKBOOK_ITEMS = [
  {
    label: "Contemporary Living Room",
    img: "/images/jean-philippe-delberghe-FWDHciBr55Q-unsplash.jpg",
  },
  {
    label: "Minimalist Bedroom",
    img: "/images/urban-vintage-jWK-1PJMFeM-unsplash.jpg",
  },
  {
    label: "Luxury Dining Room",
    img: "/images/jonathan-borba-YdomJdFdbDo-unsplash.jpg",
  },
  {
    label: "Modern Office",
    img: "/images/scopic-ltd-NLlWwR4d3qU-unsplash.jpg",
  },
  {
    label: "Warm Wooden Interiors",
    img: "/images/mohid-tahir-BHThOmX0yGs-unsplash.jpg",
  },
]

export default function Lookbook() {
  return (
    <section className="relative z-20 bg-ivory px-5 sm:px-8 md:px-12 py-16 md:py-24">
      <p className="eyebrow text-walnut">Lookbook</p>
      <h2 className="text-3xl sm:text-4xl md:text-6xl mt-2 mb-8 md:mb-10">Interior inspiration</h2>
      <div className="grid md:grid-cols-6 gap-5">
        {LOOKBOOK_ITEMS.map((item, i) => (
          <div
            key={item.label}
            className={
              "relative overflow-hidden bg-cream aspect-[4/5] " +
              (i === 0 ? "md:col-span-3 md:row-span-2 md:aspect-auto" : "md:col-span-3 md:aspect-[16/9]")
            }
          >
            <img
              src={item.img}
              alt={item.label}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-transparent" />
            <span className="absolute top-4 left-4 serif text-2xl text-ivory drop-shadow-sm">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
