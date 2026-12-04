import { useSettings } from "../context/SettingsContext"

const CRAFT_TILES = [
  { label: "Wood textures", img: "/images/aung-myin-thu-EDdHTQcxzAE-unsplash.jpg" },
  { label: "Upholstery", img: "/images/kevin-shek-kcxZ-YUZ8VE-unsplash.jpg" },
  { label: "Fabric patterns", img: "/images/lisa-amann-lDAkoo6TpWE-unsplash.jpg" },
  { label: "Joints & finishes", img: "/images/clay-banks-Y9iAaT2my2I-unsplash.jpg" },
]

export default function Craft() {
  const { settings } = useSettings()
  const title = settings?.craftsmanship?.title || "BEAUTY IS IN THE DETAILS."
  const subtitle = settings?.craftsmanship?.subtitle
  const body = settings?.craftsmanship?.body

  return (
    <section id="craft" className="relative z-20 px-5 sm:px-8 md:px-12 py-16 md:py-24 bg-deep text-ivory">
      <h2 className="text-3xl sm:text-4xl md:text-6xl uppercase">{title}</h2>
      {subtitle && <p className="eyebrow text-champagne mt-3">{subtitle}</p>}
      {body && <p className="mt-5 max-w-2xl text-sm text-ivory/80 leading-relaxed">{body}</p>}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
        {CRAFT_TILES.map((t) => (
          <div key={t.label} className="relative aspect-square overflow-hidden bg-charcoal">
            <img
              src={t.img}
              alt={t.label}
              loading="lazy"
              className="w-full h-full object-cover opacity-85"
            />
            <span className="absolute inset-0 bg-gradient-to-b from-charcoal/45 via-transparent to-transparent" />
            <span className="absolute top-3 left-3 eyebrow text-ivory">{t.label}</span>
          </div>
        ))}
      </div>
      {!body && (
        <p className="text-xs text-ivory/60 mt-6">
          Craftsmanship copy is editable from the admin dashboard; no manufacturing claims are made
          until supplied.
        </p>
      )}
    </section>
  )
}
