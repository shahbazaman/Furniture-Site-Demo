import Logo from "./Logo"
export default function Footer() {
  return (
    <footer className="bg-burgundy text-ivory px-6 md:px-12 pt-20 pb-10">
      <div className="grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2"><Logo /><p className="eyebrow text-champagne mt-6">The Art of Legacy</p><p className="mt-6 max-w-sm text-ivory/70 text-sm leading-relaxed">Furniture created to become part of your legacy.</p></div>
        <div><h3 className="eyebrow mb-5 text-champagne">Explore</h3><ul className="space-y-3 text-sm text-ivory/80"><li><a href="#collections">Collections</a></li><li><a href="#story">Our Story</a></li><li><a href="#craft">Craftsmanship</a></li><li><a href="#contact">Contact</a></li></ul></div>
        <div><h3 className="eyebrow mb-5 text-champagne">Legal</h3><ul className="space-y-3 text-sm text-ivory/80"><li><a href="/privacy">Privacy Policy</a></li><li><a href="/terms">Terms &amp; Conditions</a></li></ul><p className="text-xs text-ivory/50 mt-6">Instagram / Facebook links: set in admin (Account 2).</p></div>
      </div>
      <p className="mt-16 text-xs text-ivory/50">© {new Date().getFullYear()} RUVARI. All rights reserved.</p>
    </footer>
  )
}
