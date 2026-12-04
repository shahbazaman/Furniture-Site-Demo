import "dotenv/config"
import bcrypt from "bcryptjs"
import mongoose from "mongoose"
import { connectDB } from "../config/db.js"
import { User } from "../models/User.js"
import { Category } from "../models/Category.js"
import { Product } from "../models/Product.js"
import { SiteSettings } from "../models/SiteSettings.js"
import { slugify } from "../utils/slugify.js"

const CATEGORIES = [
  {
    name: "Living Room",
    description: "Architectural seating and centrepieces for living spaces.",
    coverImage: "/images/jean-philippe-delberghe-FWDHciBr55Q-unsplash.jpg",
  },
  {
    name: "Bedroom",
    description: "Restful forms crafted in solid timber and tactile upholstery.",
    coverImage: "/images/urban-vintage-jWK-1PJMFeM-unsplash.jpg",
  },
  {
    name: "Dining Room",
    description: "Tables and chairs proportioned for gathering.",
    coverImage: "/images/jonathan-borba-YdomJdFdbDo-unsplash.jpg",
  },
  {
    name: "Office Furniture",
    description: "Composed workspaces built with enduring materials.",
    coverImage: "/images/scopic-ltd-NLlWwR4d3qU-unsplash.jpg",
  },
  {
    name: "Sofas & Lounge Chairs",
    description: "Upholstered silhouettes tailored to order.",
    coverImage: "/images/ambo-ampeng-KEGGJPKxcSc-unsplash.jpg",
  },
  {
    name: "Custom Furniture",
    description: "Bespoke dimensions, timbers, and upholstery to commission.",
    coverImage: "/images/hadi-yazdi-aznaveh-FoTZazW3WxY-unsplash.jpg",
  },
]

const SIGNATURE_SOFA = {
  name: "RUVARI Signature Sofa",
  slug: "ruvari-signature-sofa",
  description: "Signature tailored sofa. Dimensions, price, and lead time available on enquiry.",
  price: null,
  images: [
    "/images/ambo-ampeng-KEGGJPKxcSc-unsplash.jpg",
    "/images/hadi-yazdi-aznaveh-FoTZazW3WxY-unsplash.jpg",
  ],
  modelUrl: "/models/GlamVelvetSofa.glb",
  materials: [
    { id: "linen", label: "Premium Linen", rough: 0.92, metal: 0 },
    { id: "velvet", label: "Velvet", rough: 0.65, metal: 0 },
    { id: "leather", label: "Leather", rough: 0.42, metal: 0.05 },
    { id: "boucle", label: "Bouclé", rough: 1, metal: 0 },
    { id: "textured", label: "Textured Fabric", rough: 0.85, metal: 0 },
  ],
  colours: [
    { id: "ivory", label: "Ivory", hex: "#EFE9DD" },
    { id: "beige", label: "Beige", hex: "#C9B79C" },
    { id: "charcoal", label: "Charcoal", hex: "#3A3836" },
    { id: "walnut", label: "Walnut Brown", hex: "#6B4A35" },
    { id: "burgundy", label: "Burgundy", hex: "#603637" },
    { id: "olive", label: "Olive Green", hex: "#66684A" },
  ],
  woodFinishes: [
    { id: "oak", label: "Natural Oak", hex: "#B58B5A" },
    { id: "walnut", label: "Walnut", hex: "#6F4B32" },
    { id: "dark", label: "Dark Walnut", hex: "#3B2619" },
    { id: "black", label: "Black Wood", hex: "#1C1A19" },
    { id: "ash", label: "Natural Ash", hex: "#D2BC98" },
  ],
  dimensions: "",
  specifications: [],
  stockStatus: "made_to_order",
  featured: true,
  active: true,
}

export async function seedDatabase() {
  const adminEmail = process.env.ADMIN_EMAIL
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminEmail || !adminPassword) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD environment variables are required to seed.")
  }

  await connectDB()

  const normalizedEmail = adminEmail.toLowerCase().trim()
  const passwordHash = await bcrypt.hash(adminPassword, 10)
  await User.findOneAndUpdate(
    { email: normalizedEmail },
    {
      name: "RUVARI Admin",
      email: normalizedEmail,
      passwordHash,
      role: "admin",
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )

  const categoryMap = {}
  for (const item of CATEGORIES) {
    const slug = slugify(item.name)
    const doc = await Category.findOneAndUpdate(
      { slug },
      {
        name: item.name,
        slug,
        description: item.description,
        coverImage: item.coverImage || "",
        active: true,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )
    categoryMap[slug] = doc._id
  }

  const sofaCategoryId = categoryMap["sofas-and-lounge-chairs"] || null
  await Product.findOneAndUpdate(
    { slug: SIGNATURE_SOFA.slug },
    { ...SIGNATURE_SOFA, category: sofaCategoryId },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )

  await SiteSettings.findOneAndUpdate(
    { key: "singleton" },
    { $setOnInsert: { key: "singleton" } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )

  return {
    adminEmail: normalizedEmail,
    categoriesCount: Object.keys(categoryMap).length,
    productSlug: SIGNATURE_SOFA.slug,
  }
}

const isMain = process.argv[1] && process.argv[1].endsWith("seed.js")
if (isMain) {
  seedDatabase()
    .then(async (summary) => {
      console.log("Seed complete:", summary)
      await mongoose.disconnect()
      process.exit(0)
    })
    .catch(async (err) => {
      console.error("Seed failed:", err.message)
      await mongoose.disconnect().catch(() => {})
      process.exit(1)
    })
}
