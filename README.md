# RUVARI — The Art of Legacy

Full-stack luxury furniture showcase and bespoke configurator built with MERN (MongoDB, Express, React, Node.js), React Three Fiber, GSAP ScrollTrigger, and Tailwind CSS.

## Project Structure

- `frontend/` — Vite + React + Tailwind + R3F + GSAP storefront & `/admin` dashboard
- `backend/` — Node + Express + Mongoose REST API (Vercel serverless compatible)

## Environment Variables

### Backend (`backend/.env`)
```env
MONGO_URI=your-mongodb-atlas-connection-string
JWT_SECRET=your-long-random-jwt-secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
PORT=5000
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=your-strong-admin-password
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

## Local Development

1. **Install dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
2. **Configure environment files**
   - Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
   - Copy `frontend/.env.example` to `frontend/.env`.
3. **Seed the database**
   ```bash
   cd backend && npm run seed
   ```
   This creates the admin account from `ADMIN_EMAIL`/`ADMIN_PASSWORD`, the 6 core categories, the `RUVARI Signature Sofa` product (with no invented price), and the singleton `SiteSettings` document.
4. **Start backend & frontend**
   ```bash
   cd backend && npm run dev
   cd ../frontend && npm run dev
   ```
5. **Local verification without MongoDB Atlas**
   ```bash
   cd backend && node scripts/verify-server.js
   ```
   Starts an in-memory MongoDB instance on port `5050` with seeded data for smoke testing.

## Deploying to Vercel + MongoDB Atlas

1. **MongoDB Atlas**: Create a cluster, allow network access (`0.0.0.0/0` for Vercel serverless), create a database user, and copy the connection string into `MONGO_URI`.
2. **Backend (Vercel Project 1)**:
   - Root Directory: `backend`
   - Set env vars: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your deployed frontend URL), `NODE_ENV=production`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, plus Razorpay keys if enabling checkout.
   - `backend/vercel.json` routes all requests to `server.js` (which exports `app` and skips `listen()` when `VERCEL` is set).
3. **Frontend (Vercel Project 2)**:
   - Root Directory: `frontend`
   - Build Command: `npm run build`, Output Directory: `dist`
   - Set env var: `VITE_API_URL=https://your-backend.vercel.app/api`
   - `frontend/vercel.json` provides SPA rewrites for React Router.
4. **Seed Production Database**: Run `npm run seed` once locally pointing `backend/.env` to your Atlas `MONGO_URI`.
5. **Configure Storefront Details**: Sign in at `/admin` to add real showroom address, phone, WhatsApp number, business hours, social links, product prices, photos, and GLB model URLs.
