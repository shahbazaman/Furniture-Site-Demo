# RUVARI — THE ART OF LEGACY (condensed spec)
IMPORTANT: paste the FULL original project specification below this line so every account has it.
---
Stack: React+Vite, Tailwind, R3F/drei, GSAP ScrollTrigger, Framer Motion, React Router, Axios | Node, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs, Helmet, CORS, rate limit, validation. Deploy: Vercel (frontend + separate backend), Atlas.
Palette: burgundy #603637, deep #452528, ivory #F7F3ED, cream #EAE2D6, champagne #C6AE91, walnut #75523D, charcoal #24211F, warm grey #898078. Fonts: Cormorant Garamond + Inter.
Models: Product, Category, User, Order, Enquiry, Testimonial, SiteSettings (fields in the full spec).
API: /api/products(/:slug), /categories, /auth/{register,login,me}, /enquiries, /orders(/:id,/:id/status), /testimonials, /settings. Admin routes need JWT + role.
Admin /admin: dashboard stats, products, categories, uploads (URL fields; Vercel disk not persistent), GLB URLs, materials/colours/woods, stock, enquiries, orders, testimonials, homepage, contact, social, SEO.
Rules: never invent address/phone/email/social/prices/reviews/history. Placeholders clearly labelled. No fake payments (verify Razorpay server-side). No non-functional buttons. Reduced motion support. Product info not only in WebGL. WhatsApp number comes from SiteSettings.
