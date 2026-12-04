import { useEffect, useState } from "react"
import { enquiryService } from "../../services/enquiryService"
import SEO from "../../components/SEO"

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState([])
  const [filter, setFilter] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const load = (status = filter) => {
    setLoading(true)
    enquiryService
      .list(status ? { status } : {})
      .then(setEnquiries)
      .catch(() => setError("Unable to load enquiries."))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load(filter)
  }, [filter])

  const changeStatus = async (id, status) => {
    try {
      const updated = await enquiryService.updateStatus(id, status)
      setEnquiries((prev) => prev.map((e) => (e._id === id ? updated : e)))
    } catch {
      setError("Failed to update enquiry status.")
    }
  }

  const remove = async (id) => {
    if (!window.confirm("Delete this enquiry?")) return
    try {
      await enquiryService.remove(id)
      setEnquiries((prev) => prev.filter((e) => e._id !== id))
    } catch {
      setError("Failed to delete enquiry.")
    }
  }

  return (
    <>
      <SEO title="Enquiries — RUVARI Admin" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-walnut">Client Concierge</p>
            <h1 className="text-3xl md:text-4xl mt-1">Enquiries</h1>
          </div>
          <div className="flex gap-2">
            {[
              ["", "All"],
              ["new", "New"],
              ["contacted", "Contacted"],
              ["closed", "Closed"],
            ].map(([val, label]) => (
              <button
                key={label}
                type="button"
                onClick={() => setFilter(val)}
                className={
                  "px-3 py-1.5 text-xs uppercase tracking-widest border " +
                  (filter === val
                    ? "bg-burgundy text-ivory border-burgundy"
                    : "border-champagne text-charcoal")
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="text-sm text-burgundy">{error}</p>}

        {loading ? (
          <p className="text-sm text-warm">Loading enquiries…</p>
        ) : enquiries.length === 0 ? (
          <p className="text-sm text-warm">No enquiries found.</p>
        ) : (
          <div className="space-y-4">
            {enquiries.map((e) => (
              <div key={e._id} className="bg-cream border border-champagne p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="serif text-2xl">{e.customerName}</p>
                    <p className="text-xs text-warm">
                      {e.email}
                      {e.phone ? ` · ${e.phone}` : ""}
                      {" · "}
                      {new Date(e.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      value={e.status}
                      onChange={(ev) => changeStatus(e._id, ev.target.value)}
                      className="border border-champagne bg-ivory px-2.5 py-1.5 text-xs uppercase tracking-wider"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => remove(e._id)}
                      className="text-xs text-burgundy underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {(e.product?.name || e.selectedMaterial || e.selectedColour || e.selectedWood) && (
                  <p className="text-xs text-walnut bg-ivory px-3 py-2 border border-champagne">
                    {[
                      e.product?.name && `Piece: ${e.product.name}`,
                      e.selectedMaterial && `Material: ${e.selectedMaterial}`,
                      e.selectedColour && `Colour: ${e.selectedColour}`,
                      e.selectedWood && `Wood: ${e.selectedWood}`,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}

                <p className="text-sm text-charcoal whitespace-pre-wrap">{e.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
