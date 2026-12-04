import { useEffect, useState } from "react"
import { api } from "../services/api"
import { enquiry } from "../context/enquiry"
export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "" }); const [st, setSt] = useState({ s: "idle" })
  useEffect(() => { const l = (m) => setF((o) => ({ ...o, message: m })); enquiry.listeners.add(l); return () => enquiry.listeners.delete(l) }, [])
  const submit = async (e) => { e.preventDefault(); setSt({ s: "busy" }); try { await api.post("/enquiries", { customerName: f.name, email: f.email, phone: f.phone, message: f.message }); setSt({ s: "ok" }) } catch { setSt({ s: "err" }) } }
  const inp = "w-full bg-transparent border-b border-ivory/40 py-3 outline-none focus:border-ivory placeholder:text-ivory/50"
  return (
    <section id="contact" className="px-6 md:px-12 py-24 bg-burgundy text-ivory grid md:grid-cols-2 gap-14">
      <div><h2 className="text-4xl md:text-6xl">LET’S CREATE SOMETHING TIMELESS.</h2><p className="mt-6 text-ivory/80 max-w-md">Discover furniture that brings character, comfort and elegance into your space.</p>
        <p className="mt-10 text-sm text-ivory/60">Showroom address, phone, WhatsApp, email, hours and map: not yet supplied. They will appear here once added in the admin dashboard.</p></div>
      <form onSubmit={submit} className="space-y-6" aria-label="Enquiry form">
        <label className="block"><span className="sr-only">Name</span><input required className={inp} placeholder="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label className="block"><span className="sr-only">Email</span><input type="email" required className={inp} placeholder="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label className="block"><span className="sr-only">Phone</span><input className={inp} placeholder="Phone" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></label>
        <label className="block"><span className="sr-only">Message</span><textarea required rows={4} className={inp} placeholder="Message" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
        <button disabled={st.s === "busy"} className="btn border-ivory hover:bg-ivory hover:text-burgundy">{st.s === "busy" ? "Sending…" : "Send enquiry"}</button>
        <p role="status" className="text-sm">{st.s === "ok" && "Thank you. Your enquiry was received."}{st.s === "err" && "Could not send: the backend is not connected yet."}</p>
      </form>
    </section>
  )
}
