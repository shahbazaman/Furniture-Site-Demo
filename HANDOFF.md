# HANDOFF — Account 1 -> Account 2
## DONE (frontend only; `npm run build` passes, NOT yet checked in a real browser)
- Vite + Tailwind + brand tokens, fonts, placeholder logo (public/logo.svg, components/Logo.jsx)
- Loader, Nav (transparent -> burgundy, mobile menu), Footer
- Hero with GSAP pinned scroll driving an R3F scene (three/Stage.jsx, three/store.js)
- Story, Collections, Scroll Story (room fades in), Configurator (fabric/colour/wood, front/side/rear/reset, enquiry prefills contact form), Featured (calls /api/products, labelled samples if offline), Craft, Lookbook, Testimonials (hidden if none), Contact form (POST /api/enquiries; shows honest error if backend is down)
- vercel.json SPA fallback
## PLACEHOLDERS to replace
- Sofa is a primitive placeholder. Drop a GLB at frontend/public/models/sofa.glb and it loads automatically. Name Blender materials with: fabric/upholstery/cushion/velvet/leather (upholstery) and wood/leg/frame (wood). Regex lives in three/config.js.
- Logo is temporary. All photos are labelled gradient blocks. HDR uses drei preset "apartment" (loads from CDN); swap for /environments/showroom.hdr.
## NOT DONE (Account 2 and 3)
- Entire backend (backend/ only has .env.example), admin dashboard, product detail page /products/:slug, collection pages, cart/wishlist persistence, checkout/Razorpay, WhatsApp button, search, SEO (meta, JSON-LD, sitemap, robots), privacy/terms pages, 3D disposal audit, mobile polish, README + deployment steps.
- Configurator options are hardcoded in three/config.js; must become product-driven from the API.
## NEXT (Account 2)
1. backend/: server.js, config/db.js, 7 Mongoose models, JWT auth + role middleware, validation, Helmet/CORS/rate-limit, all REST routes, `export default app` + vercel.json for serverless.
2. Seed script (admin user from env, sample categories).
3. Admin dashboard at /admin (protected route, React Router) covering the spec list.
4. Wire frontend to API (Featured, Testimonials, Contact, SiteSettings for contact info and logo).
## Env vars
Frontend: VITE_API_URL. Backend: MONGO_URI, JWT_SECRET, CLIENT_URL, NODE_ENV.
## Known issues
- Stage chunk is ~930 KB (three.js); lazy-loaded already. Consider drei-only imports later.
- Pinned sections not tested on real mobile. Nav "Account" links to /admin which does not exist yet.
