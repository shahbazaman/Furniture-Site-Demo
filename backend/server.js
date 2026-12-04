import "dotenv/config"
import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import { connectDB } from "./config/db.js"
import { errorHandler, notFound } from "./middleware/errorHandler.js"
import authRoutes from "./routes/authRoutes.js"
import productRoutes from "./routes/productRoutes.js"
import categoryRoutes from "./routes/categoryRoutes.js"
import enquiryRoutes from "./routes/enquiryRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import testimonialRoutes from "./routes/testimonialRoutes.js"
import settingsRoutes from "./routes/settingsRoutes.js"

const app = express()

app.set("trust proxy", 1)
app.use(helmet())

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean)

if (process.env.VERCEL_URL) {
  allowedOrigins.push(`https://${process.env.VERCEL_URL}`)
}
if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  allowedOrigins.push(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
}

app.use((req, res, next) => {
  const requestHost = req.headers.host
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true)
      }
      try {
        if (requestHost && new URL(origin).host === requestHost) {
          return callback(null, true)
        }
      } catch {
        // ignore malformed Origin header
      }
      return callback(new Error("Origin not allowed by CORS."))
    },
    credentials: true,
  })(req, res, next)
})

app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"))
app.use(express.json({ limit: "1mb" }))

for (const prefix of ["/api", ""]) {
  app.get(`${prefix}/health`, (req, res) => {
    res.json({ ok: true, service: "naume-api" })
  })
}

app.use(async (req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (err) {
    next(err)
  }
})

for (const prefix of ["/api", ""]) {
  app.use(`${prefix}/auth`, authRoutes)
  app.use(`${prefix}/products`, productRoutes)
  app.use(`${prefix}/categories`, categoryRoutes)
  app.use(`${prefix}/enquiries`, enquiryRoutes)
  app.use(`${prefix}/orders`, orderRoutes)
  app.use(`${prefix}/testimonials`, testimonialRoutes)
  app.use(`${prefix}/settings`, settingsRoutes)
}

app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000

if (!process.env.VERCEL && process.env.NODE_ENV !== "test") {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`NAUME API listening on port ${PORT}`)
      })
    })
    .catch((err) => {
      console.error("Failed to connect to MongoDB:", err.message)
      process.exit(1)
    })
}

export default app
