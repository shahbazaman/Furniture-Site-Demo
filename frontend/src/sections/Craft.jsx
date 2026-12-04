import { useSettings } from "../context/SettingsContext"

export default function Craft() {
  const { settings } = useSettings()
  const title = settings?.craftsmanship?.title || "BEAUTY IS IN THE DETAILS."
  const subtitle = settings?.craftsmanship?.subtitle
  const body = settings?.craftsmanship?.body

  return (
    <section id="craft" className="px-6 md:px-12 py-24 bg-deep text-ivory">
      <h2 className="text-4xl md:text-6xl uppercase">{title}</h2>
      {subtitle && <p className="eyebrow text-champagne mt-3">{subtitle}</p>}
      {body && <p className="mt-5 max-w-2xl text-sm text-ivory/80 leading-relaxed">{body}</p>}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
        {["Wood textures", "Upholstery", "Fabric patterns", "Joints & finishes"].map((t) => (
          <div key={t} className="ph aspect-square" role="img" aria-label={"Placeholder: " + t}>
            <span className="absolute top-3 left-3 eyebrow text-deep">{t}</span>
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
