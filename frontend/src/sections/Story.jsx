const P = [
  ["01", "Timeless Design", "Furniture that transcends temporary trends."],
  ["02", "Crafted With Purpose", "Attention to detail in every material, shape and finish."],
  ["03", "Made For Generations", "Furniture designed to become part of lasting memories."],
]

export default function Story() {
  return (
    <section id="story" className="px-6 md:px-12 py-28 grid md:grid-cols-12 gap-10">
      <div className="md:col-span-7">
        <h2 className="text-4xl md:text-6xl leading-tight">
          MORE THAN FURNITURE.<br />A LEGACY IN EVERY DETAIL.
        </h2>
        <p className="mt-8 max-w-lg text-warm leading-relaxed">
          At Ruvari, furniture is more than an object. It is a reflection of identity, craftsmanship
          and the spaces we call home.
        </p>
        <div className="mt-16 grid sm:grid-cols-3 gap-8">
          {P.map(([n, t, d]) => (
            <div key={n} className="border-t border-champagne pt-5">
              <p className="eyebrow text-walnut">{n}</p>
              <h3 className="text-2xl mt-3 uppercase">{t}</h3>
              <p className="text-sm text-warm mt-2">{d}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="md:col-span-5 grid gap-6">
        <div className="aspect-[4/5] bg-cream overflow-hidden">
          <img
            src="/images/jean-philippe-delberghe-T5BF4OyQLwU-unsplash.jpg"
            alt="Sculptural sofa in a composed architectural room"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="aspect-[16/9] md:w-2/3 md:ml-auto bg-cream overflow-hidden">
          <img
            src="/images/lisa-amann-lDAkoo6TpWE-unsplash.jpg"
            alt="Close-up of woven upholstery texture"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
