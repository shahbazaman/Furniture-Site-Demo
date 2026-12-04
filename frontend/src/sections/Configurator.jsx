import { useState, lazy, Suspense } from "react"
import { FABRICS, COLOURS, WOODS } from "../three/config"
import { canWebGL } from "../three/store"
import { setEnquiry } from "../context/enquiry"
const ConfigStage = lazy(() => import("../three/Stage").then((m) => ({ default: m.ConfigStage })))
export default function Configurator() {
  const [fabricId, setF] = useState("velvet"); const [colourId, setC] = useState("burgundy"); const [woodId, setW] = useState("walnut"); const [view, setV] = useState(null)
  const label = (a, id) => a.find((x) => x.id === id).label
  const enquire = () => { setEnquiry("I would like to enquire about the RUVARI Signature Sofa. Upholstery: " + label(FABRICS, fabricId) + ", colour: " + label(COLOURS, colourId) + ", wood finish: " + label(WOODS, woodId) + "."); document.getElementById("contact").scrollIntoView({ behavior: "smooth" }) }
  const Sw = ({ items, val, set, hex }) => <div className="flex flex-wrap gap-3">{items.map((i) => <button key={i.id} onClick={() => set(i.id)} aria-pressed={val === i.id} title={i.label} className={"px-3 py-2 text-xs border flex items-center gap-2 " + (val === i.id ? "border-burgundy bg-burgundy text-ivory" : "border-champagne")}>{hex && <span className="w-3 h-3 rounded-full border border-warm" style={{ background: i.hex }} />}{i.label}</button>)}</div>
  return (
    <section id="configurator" className="px-6 md:px-12 py-24 bg-cream">
      <p className="eyebrow text-walnut">Configurator</p><h2 className="text-4xl md:text-6xl mt-2 mb-10">RUVARI Signature Sofa</h2>
      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3">
          <div className="relative h-[55vh] lg:h-[70vh] bg-ivory">{canWebGL() ? <Suspense fallback={<p className="p-6 text-sm">Loading 3D…</p>}><ConfigStage fabricId={fabricId} colourId={colourId} woodId={woodId} view={view} /></Suspense> : <div className="ph w-full h-full" />}
            <span className="absolute top-3 left-3 text-[10px] eyebrow bg-champagne text-deep px-2 py-1">Preview model — placeholder, not final product</span></div>
          <div className="flex gap-3 mt-4 text-xs">{["front", "side", "rear", "reset"].map((n) => <button key={n} className="btn btn-line !py-2 !px-4" onClick={() => setV({ name: n, stamp: Date.now() })}>{n}</button>)}</div>
          <p className="text-xs text-warm mt-3">Drag to rotate, scroll or pinch to zoom.</p>
        </div>
        <div className="lg:col-span-2 space-y-8">
          <div><h3 className="eyebrow mb-3">Upholstery</h3><Sw items={FABRICS} val={fabricId} set={setF} /></div>
          <div><h3 className="eyebrow mb-3">Colour</h3><Sw items={COLOURS} val={colourId} set={setC} hex /></div>
          <div><h3 className="eyebrow mb-3">Wood finish</h3><Sw items={WOODS} val={woodId} set={setW} hex /></div>
          <div className="text-sm text-warm border-t border-champagne pt-5"><p>Dimensions, price and availability: set in admin (not yet configured).</p></div>
          <button onClick={enquire} className="btn btn-solid w-full">Enquire about this design</button>
        </div>
      </div>
    </section>
  )
}
