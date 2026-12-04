# HANDOFF — Account 1 -> Account 2
## DONE
- Frontend foundation (Account 1): Vite + Tailwind + brand tokens, fonts, placeholder logo, Loader, Nav, Footer, Hero/Story/Collections/ScrollStory/Configurator/Featured/Craft/Lookbook/Testimonials/Contact, vercel.json SPA fallback.
- Backend API (Step 1):
  - `backend/config/db.js`: cached Mongoose connection for Vercel serverless.
  - `backend/models/`: `User`, `Category`, `Product`, `Order`, `Enquiry`, `Testimonial`, `SiteSettings`.
  - `backend/middleware/`: JWT `protect` & `optionalAuth`, `requireAdmin`, `validate`, `authLimiter` & `enquiryLimiter`, `notFound` & `errorHandler`.
  - `backend/routes/` & `backend/controllers/`: `/api/auth/{register,login,me}`, `/api/products(/:slug)`, `/api/categories`, `/api/enquiries`, `/api/orders(/:id,/:id/status,/verify-payment)`, `/api/testimonials`, `/api/settings(,/stats)`, `/api/health`.
  - `backend/services/payment.js`: Razorpay order creation & HMAC-SHA256 server-side signature verification.
  - `backend/server.js`: exports Express app, calls `listen()` only when not on Vercel, Helmet + CORS (`CLIENT_URL`) + Morgan + central error handler.
  - `backend/vercel.json`: serverless Express routing.
  - `backend/scripts/seed.js`: seeds admin user from `ADMIN_EMAIL`/`ADMIN_PASSWORD`, 6 categories, "RUVARI Signature Sofa" (no invented price), and singleton `SiteSettings`.
  - Verified every public, anonymous-rejected, user-403, and admin CRUD route with `curl.exe` against an in-memory MongoDB instance (`scripts/verify-server.js`).

## PLACEHOLDERS to replace
- Sofa is a primitive placeholder. Drop a GLB at `frontend/public/models/sofa.glb` and it loads automatically. Name Blender materials with: fabric/upholstery/cushion/velvet/leather (upholstery) and wood/leg/frame (wood). Regex lives in `three/config.js`.
- Logo is temporary. All photos are labelled gradient blocks. HDR uses drei preset "apartment" (loads from CDN); swap for `/environments/showroom.hdr`.

## NEXT
- Step 2: Frontend wiring (react-router routes, services/*, AuthContext/SettingsContext, wire Configurator, Featured, Testimonials, Contact, Footer, Collections to real API).
- Step 3: Admin dashboard at `/admin` (JWT login, protected route, dashboard stats, products/categories/enquiries/orders/testimonials/settings CRUD).
- Step 4: Product detail page (`/products/:slug`) & collection pages (`/collections/:slug`), 3D viewer, WhatsApp link from SiteSettings, dynamic titles & Product JSON-LD.

## Env vars
- Frontend: `VITE_API_URL`
- Backend: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV`, `PORT`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`

## Known issues
- Stage chunk is ~930 KB (three.js); lazy-loaded already. Consider drei-only imports later.
- Pinned sections not tested on real mobile.
