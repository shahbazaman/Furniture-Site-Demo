# HANDOFF — RUVARI (Full Stack)

## DONE
- **Frontend foundation (Account 1)**: Vite + Tailwind + brand tokens, fonts, placeholder logo, Loader, Nav, Footer, Hero/Story/Collections/ScrollStory/Configurator/Featured/Craft/Lookbook/Testimonials/Contact, `vercel.json` SPA fallback.
- **Step 1 — Backend (`/backend`, Node + Express + ES modules)**:
  - `config/db.js`: cached Mongoose connection for Vercel serverless.
  - `models/`: `User`, `Category`, `Product`, `Order`, `Enquiry`, `Testimonial`, `SiteSettings`.
  - `middleware/`: JWT `protect` & `optionalAuth`, `requireAdmin`, `validate`, `authLimiter` & `enquiryLimiter`, `notFound` & `errorHandler`.
  - `controllers/` & `routes/`: `/api/auth/{register,login,me}`, `/api/products(/:slug)`, `/api/categories`, `/api/enquiries`, `/api/orders(/:id,/:id/status,/verify-payment)`, `/api/testimonials`, `/api/settings(,/stats)`, `/api/health`.
  - `services/payment.js`: Razorpay order creation & HMAC-SHA256 server-side signature verification.
  - `server.js` & `vercel.json`: exports Express `app`, calls `listen()` only when not on Vercel, Helmet + CORS (`CLIENT_URL`) + Morgan + central error handler.
  - `scripts/seed.js`: creates admin user from `ADMIN_EMAIL`/`ADMIN_PASSWORD`, 6 categories, `"RUVARI Signature Sofa"` (no invented price), and singleton `SiteSettings`.
- **Step 2 — Frontend wiring**:
  - React Router routes: `/`, `/collections/:slug`, `/products/:slug`, `/cart`, `/checkout`, `/orders/:id`, `/privacy`, `/terms`, `/admin/*`, `*`.
  - Services (`services/*`), contexts (`AuthContext`, `SettingsContext`, `WishlistContext`, `CartContext`, `enquiry.js`), hooks (`useSettings`, `useProducts`, `useReducedMotion`), and utils (`whatsapp.js`, `format.js`, `seo.js`).
  - Wired `Collections`, `Configurator`, `Featured`, `Testimonials`, `Contact`, `Craft`, `Footer`, `Logo`, and `Nav` to live APIs with honest fallbacks when offline and hiding unconfigured contact/social fields.
- **Step 3 — Protected Admin Dashboard (`/admin/*`)**:
  - JWT login (`/admin/login`) + `ProtectedRoute` verifying session via `/api/auth/me` and `role === "admin"`.
  - `Dashboard` (live counts), `Products` (stock/featured/active toggles, delete), `ProductForm` (images list, GLB `modelUrl`, materials/colours/wood finishes/specifications editors), `Categories` CRUD, `Enquiries` status updates, `Orders` status & payment updates, `Testimonials` create/approve/reject, `Settings` (brand, logo, contact, address, hours, WhatsApp, maps, social, homepage/craftsmanship copy, SEO, checkout toggle).
- **Step 4 — Product Detail Page, WhatsApp & SEO**:
  - `/products/:slug` with interactive 3D `ModelViewer` (reusing `ConfigStage`), image gallery, material/colour/wood selectors, dimensions, specifications, availability, quantity, `"Enquire on WhatsApp"` building a `wa.me` link from `SiteSettings` (hidden if no number is set), dynamic `<title>`/`<meta>` via `SEO.jsx`, and `Product` JSON-LD.
  - Added `public/robots.txt` and `public/sitemap.xml`.

## NOT DONE / PLACEHOLDERS TO REPLACE
- Replace sample `GlamVelvetSofa.glb` with official product GLB files as needed (named with upholstery/wood materials matching `three/config.js`) and set `modelUrl` per product in `/admin`.
- Replace placeholder logo (`/public/logo.svg`) via URL in `/admin/settings` (`logoUrl`).
- Note on `frontend/public/textures/*.blend.zip`: Blender `.blend.zip` archives are source files and cannot be loaded directly by Three.js; export PBR textures as `.jpg`/`.png`/`.webp` or embed them inside `.glb` models.
- Note on `frontend/public/environments/*.exr`: 4K `.exr` files (~22–25 MB each) are present; the app currently uses the lightweight `Environment preset="apartment"` for fast web loading.
- Populate real showroom address, phone, WhatsApp number, email, business hours, social links, and product prices in `/admin/settings` and `/admin/products`.
- Optional: Razorpay client modal integration on `/checkout` if enabling `checkoutEnabled` with live `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`.

## Env vars
- **Frontend**: `VITE_API_URL`
- **Backend**: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV`, `PORT`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`

## Known issues
- Main frontend bundle (`index-*.js`) is ~1.2 MB and `Stage` / 3D chunks are code-split; Three.js / R3F + GSAP + Framer Motion contribute to bundle size. Consider manual chunk splitting in `vite.config.js` if desired.
- Pinned GSAP ScrollTrigger sections and admin tables have not been interactively checked in a real mobile browser yet.
