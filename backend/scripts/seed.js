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

const SHARED_MATERIALS = [
  { id: "linen", label: "Premium Linen", rough: 0.92, metal: 0 },
  { id: "velvet", label: "Velvet", rough: 0.65, metal: 0 },
  { id: "leather", label: "Leather", rough: 0.42, metal: 0.05 },
  { id: "boucle", label: "Bouclé", rough: 1, metal: 0 },
  { id: "textured", label: "Textured Fabric", rough: 0.85, metal: 0 },
]

const SHARED_COLOURS = [
  { id: "ivory", label: "Ivory", hex: "#EFE9DD" },
  { id: "beige", label: "Beige", hex: "#C9B79C" },
  { id: "charcoal", label: "Charcoal", hex: "#3A3836" },
  { id: "walnut", label: "Walnut Brown", hex: "#6B4A35" },
  { id: "burgundy", label: "Burgundy", hex: "#603637" },
  { id: "olive", label: "Olive Green", hex: "#66684A" },
]

const SHARED_WOODS = [
  { id: "oak", label: "Natural Oak", hex: "#B58B5A" },
  { id: "walnut", label: "Walnut", hex: "#6F4B32" },
  { id: "dark", label: "Dark Walnut", hex: "#3B2619" },
  { id: "black", label: "Black Wood", hex: "#1C1A19" },
  { id: "ash", label: "Natural Ash", hex: "#D2BC98" },
]

const PRODUCTS = [
  {
    name: "NAUME Signature Sofa",
    slug: "naume-signature-sofa",
    categorySlug: "sofas-and-lounge-chairs",
    description: "Curved velvet silhouette with tapered legs. Dimensions and price available on enquiry.",
    images: ["/images/ambo-ampeng-KEGGJPKxcSc-unsplash.jpg", "/images/hadi-yazdi-aznaveh-FoTZazW3WxY-unsplash.jpg"],
    modelUrl: "/models/GlamVelvetSofa.glb",
    customizable: true,
    featured: true,
  },
  {
    name: "Mid-Century Lounge Chair",
    slug: "mid-century-lounge-chair",
    categorySlug: "sofas-and-lounge-chairs",
    description: "Sculpted timber and upholstered lounge chair. Dimensions and price available on enquiry.",
    images: ["/images/aung-myin-thu-EDdHTQcxzAE-unsplash.jpg"],
    modelUrl: "/models/mid_century_lounge_chair_1k.glb",
    customizable: false,
    featured: true,
  },
  {
    name: "Heritage Wood & Leather Sofa",
    slug: "heritage-wood-leather-sofa",
    categorySlug: "sofas-and-lounge-chairs",
    description: "Carved timber frame with tailored upholstery. Dimensions and price available on enquiry.",
    images: ["/images/jean-philippe-delberghe-T5BF4OyQLwU-unsplash.jpg"],
    modelUrl: "/models/SheenWoodLeatherSofa.glb",
    customizable: true,
    featured: true,
  },
  {
    name: "Dining Table & Chairs Set",
    slug: "dining-table-and-chairs-set",
    categorySlug: "dining-room",
    description: "Composed dining table with matching chairs. Dimensions and price available on enquiry.",
    images: ["/images/jonathan-borba-YdomJdFdbDo-unsplash.jpg"],
    modelUrl: "/models/table_and_chairs.glb",
    customizable: false,
    featured: true,
  },
  {
    name: "Sheen Velvet Accent Chair",
    slug: "sheen-velvet-accent-chair",
    categorySlug: "sofas-and-lounge-chairs",
    description: "Velvet accent chair with solid wood base. Dimensions and price available on enquiry.",
    images: ["/images/martina-bombardieri-spQOEJIKzh0-unsplash.jpg"],
    modelUrl: "/models/SheenChair.glb",
    customizable: true,
    featured: false,
  },
  {
    name: "Damask Tufted Armchair",
    slug: "damask-tufted-armchair",
    categorySlug: "sofas-and-lounge-chairs",
    description: "Button-tufted oval back armchair. Dimensions and price available on enquiry.",
    images: ["/images/daniil-silantev-1P6AnKDw6S8-unsplash.jpg"],
    modelUrl: "/models/ChairDamaskPurplegold.glb",
    customizable: true,
    featured: false,
  },
  {
    name: "Tailored Lounge Sofa",
    slug: "tailored-lounge-sofa",
    categorySlug: "sofas-and-lounge-chairs",
    description: "Balanced architectural sofa form. Dimensions and price available on enquiry.",
    images: ["/images/lisa-amann-lDAkoo6TpWE-unsplash.jpg"],
    modelUrl: "/models/Sofa_01_1k.glb",
    customizable: false,
    featured: false,
  },
  {
    name: "Hug Sculpted Armchair",
    slug: "hug-sculpted-armchair",
    categorySlug: "sofas-and-lounge-chairs",
    description: "Wraparound armchair silhouette. Dimensions and price available on enquiry.",
    images: ["/images/kevin-shek-kcxZ-YUZ8VE-unsplash.jpg"],
    modelUrl: "/models/arm-chair-furniture.glb",
    customizable: false,
    featured: false,
  },
  {
    name: "Contemporary Living Sofa",
    slug: "contemporary-living-sofa",
    categorySlug: "living-room",
    description: "Deep-seated living room sofa. Dimensions and price available on enquiry.",
    images: ["/images/jean-philippe-delberghe-FWDHciBr55Q-unsplash.jpg"],
    modelUrl: "/models/living-room-sofa.glb",
    customizable: true,
    featured: false,
  },
  {
    name: "Modern Leather Sofa",
    slug: "modern-leather-sofa",
    categorySlug: "living-room",
    description: "Low-profile leather couch. Dimensions and price available on enquiry.",
    images: ["/images/bilal-mansuri-pes0_kuwsOU-unsplash.jpg"],
    modelUrl: "/models/modern-leather-sofa.glb",
    customizable: true,
    featured: false,
  },
  {
    name: "Bolstered Lounge Couch",
    slug: "bolstered-lounge-couch",
    categorySlug: "living-room",
    description: "Plush bolstered sofa with clean proportions. Dimensions and price available on enquiry.",
    images: ["/images/urban-vintage-jWK-1PJMFeM-unsplash.jpg"],
    modelUrl: "/models/furniture_couch.glb",
    customizable: true,
    featured: false,
  },
  {
    name: "Living Room Ensemble",
    slug: "living-room-ensemble",
    categorySlug: "living-room",
    description: "Coordinated sofa and paired armchairs. Dimensions and price available on enquiry.",
    images: ["/images/jean-philippe-delberghe-FWDHciBr55Q-unsplash.jpg"],
    modelUrl: "/models/furniture_set_sofa_and_2_armchairs.glb",
    customizable: false,
    featured: false,
  },
  {
    name: "Timber Sideboard Console",
    slug: "timber-sideboard-console",
    categorySlug: "living-room",
    description: "Multi-tone wood credenza and lounge storage. Dimensions and price available on enquiry.",
    images: ["/images/clay-banks-Y9iAaT2my2I-unsplash.jpg"],
    modelUrl: "/models/lounge_furniture.glb",
    customizable: true,
    featured: false,
  },
  {
    name: "Studio Living Piece",
    slug: "studio-living-piece",
    categorySlug: "living-room",
    description: "Architectural living room piece. Dimensions and price available on enquiry.",
    images: ["/images/behnam-norouzi-phXwnWWz-BM-unsplash.jpg"],
    modelUrl: "/models/furniture.glb",
    customizable: false,
    featured: false,
  },
  {
    name: "Bedroom Vanity & Stool",
    slug: "bedroom-vanity-and-stool",
    categorySlug: "bedroom",
    description: "Dressing table with mirror and cushioned stool. Dimensions and price available on enquiry.",
    images: ["/images/urban-vintage-jWK-1PJMFeM-unsplash.jpg"],
    modelUrl: "/models/furniture__no-18.glb",
    customizable: true,
    featured: false,
  },
  {
    name: "Architectural Dining Table",
    slug: "architectural-dining-table",
    categorySlug: "dining-room",
    description: "Sculpted dining table centrepiece. Dimensions and price available on enquiry.",
    images: ["/images/jonathan-borba-YdomJdFdbDo-unsplash.jpg"],
    modelUrl: "/models/table.glb",
    customizable: false,
    featured: false,
  },
  {
    name: "Classic Banquet Dining Table",
    slug: "classic-banquet-dining-table",
    categorySlug: "dining-room",
    description: "Full-length banquet dining table. Dimensions and price available on enquiry.",
    images: ["/images/jonathan-borba-YdomJdFdbDo-unsplash.jpg"],
    modelUrl: "/models/dinner_table_v.001.glb",
    customizable: false,
    featured: false,
  },
  {
    name: "Dining Lounge Set",
    slug: "dining-lounge-set",
    categorySlug: "dining-room",
    description: "Modular dining seating and table set. Dimensions and price available on enquiry.",
    images: ["/images/sam-moghadam-kvmdsTrGOBM-unsplash.jpg"],
    modelUrl: "/models/free_downloaddining_furniture.glb",
    customizable: true,
    featured: false,
  },
  {
    name: "Executive Office Lounge Set",
    slug: "executive-office-lounge-set",
    categorySlug: "office-furniture",
    description: "Composed office seating arrangement. Dimensions and price available on enquiry.",
    images: ["/images/scopic-ltd-NLlWwR4d3qU-unsplash.jpg"],
    modelUrl: "/models/office_furniture.glb",
    customizable: true,
    featured: false,
  },
  {
    name: "Minimalist Accent Chair",
    slug: "minimalist-accent-chair",
    categorySlug: "office-furniture",
    description: "Minimalist chair suited for study or desk. Dimensions and price available on enquiry.",
    images: ["/images/brunxs--MUoHL1XULM-unsplash.jpg"],
    modelUrl: "/models/chair.glb",
    customizable: false,
    featured: false,
  },
  {
    name: "Bespoke Terrace Furniture Set",
    slug: "bespoke-terrace-furniture-set",
    categorySlug: "custom-furniture",
    description: "Custom lounge seating set for open-air terraces. Dimensions and price available on enquiry.",
    images: ["/images/mohid-tahir-BHThOmX0yGs-unsplash.jpg"],
    modelUrl: "/models/beach_furniture_set_i.glb",
    customizable: false,
    featured: false,
  },
]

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
      name: "NAUME Admin",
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

  await Product.deleteMany({ slug: "ruvari-signature-sofa" })

  for (const p of PRODUCTS) {
    const categoryId = categoryMap[p.categorySlug] || null
    const productImages = [1, 2, 3, 4].map((n) => `/images/products/${p.slug}/${n}.jpg`)
    await Product.findOneAndUpdate(
      { slug: p.slug },
      {
        name: p.name,
        slug: p.slug,
        category: categoryId,
        description: p.description,
        price: null,
        images: productImages,
        modelUrl: p.modelUrl,
        materials: p.customizable ? SHARED_MATERIALS : [],
        colours: p.customizable ? SHARED_COLOURS : [],
        woodFinishes: p.customizable ? SHARED_WOODS : [],
        dimensions: "",
        specifications: [],
        stockStatus: "made_to_order",
        featured: Boolean(p.featured),
        active: true,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )
  }

  await SiteSettings.findOneAndUpdate(
    { key: "singleton" },
    {
      $set: {
        "brand.name": "NAUME",
        "seo.title": "NAUME — The Art of Legacy",
        "seo.description":
          "NAUME: premium furniture designed to live, built to last. The Art of Legacy.",
      },
      $setOnInsert: { key: "singleton" },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )

  return {
    adminEmail: normalizedEmail,
    categoriesCount: Object.keys(categoryMap).length,
    productsCount: PRODUCTS.length,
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
