export default function Craft() {
  return (
    <section id="craft" className="px-6 md:px-12 py-24 bg-deep text-ivory">
      <h2 className="text-4xl md:text-6xl">BEAUTY IS IN THE DETAILS.</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">{["Wood textures", "Upholstery", "Fabric patterns", "Joints & finishes"].map((t) => <div key={t} className="ph aspect-square" role="img" aria-label={"Placeholder: " + t}><span className="absolute top-3 left-3 eyebrow text-deep">{t}</span></div>)}</div>
      <p className="text-xs text-ivory/60 mt-6">Craftsmanship copy is editable from the admin dashboard; no manufacturing claims are made until supplied.</p>
    </section>
  )
}
