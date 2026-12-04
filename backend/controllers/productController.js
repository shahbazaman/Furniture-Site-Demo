import mongoose from "mongoose"
import { Product } from "../models/Product.js"
import { Category } from "../models/Category.js"
import { ApiError } from "../utils/apiError.js"
import { slugify } from "../utils/slugify.js"

function escapeRegex(value = "") {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export async function listProducts(req, res, next) {
  try {
    const { category, material, price, minPrice, maxPrice, featured, search, all, page = 1, limit = 50 } = req.query
    const filter = {}

    const includeInactive = all === "true" && req.user?.role === "admin"
    if (!includeInactive) {
      filter.active = true
    }

    if (featured === "true") filter.featured = true
    if (featured === "false") filter.featured = false

    if (category) {
      if (mongoose.isValidObjectId(category)) {
        filter.category = category
      } else {
        const cat = await Category.findOne({ slug: String(category).toLowerCase() })
        if (!cat) {
          return res.json({ products: [], total: 0, page: 1, pages: 0 })
        }
        filter.category = cat._id
      }
    }

    if (material) {
      const rx = new RegExp(escapeRegex(material), "i")
      filter.$or = [{ "materials.id": rx }, { "materials.label": rx }]
    }

    const priceCond = {}
    if (minPrice !== undefined && minPrice !== "") priceCond.$gte = Number(minPrice)
    if (maxPrice !== undefined && maxPrice !== "") priceCond.$lte = Number(maxPrice)
    if (price !== undefined && price !== "") {
      if (String(price).includes("-")) {
        const [lo, hi] = String(price).split("-").map(Number)
        if (!Number.isNaN(lo)) priceCond.$gte = lo
        if (!Number.isNaN(hi)) priceCond.$lte = hi
      } else {
        const val = Number(price)
        if (!Number.isNaN(val)) priceCond.$lte = val
      }
    }
    if (Object.keys(priceCond).length > 0) {
      filter.price = priceCond
    }

    if (search && String(search).trim()) {
      const rx = new RegExp(escapeRegex(String(search).trim()), "i")
      const searchCond = [{ name: rx }, { description: rx }, { sku: rx }]
      if (filter.$or) {
        filter.$and = [{ $or: filter.$or }, { $or: searchCond }]
        delete filter.$or
      } else {
        filter.$or = searchCond
      }
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1)
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 50))
    const skip = (pageNum - 1) * limitNum

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate("category", "name slug")
        .sort({ featured: -1, createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Product.countDocuments(filter),
    ])

    res.json({
      products,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
    })
  } catch (err) {
    next(err)
  }
}

export async function getProduct(req, res, next) {
  try {
    const { slug } = req.params
    const query = mongoose.isValidObjectId(slug)
      ? { $or: [{ slug: slug.toLowerCase() }, { _id: slug }] }
      : { slug: slug.toLowerCase() }

    const product = await Product.findOne(query).populate("category", "name slug")
    if (!product || (!product.active && req.user?.role !== "admin")) {
      return next(new ApiError(404, "Product not found."))
    }

    res.json({ product })
  } catch (err) {
    next(err)
  }
}

function normalizeMaterials(items) {
  if (!Array.isArray(items)) return undefined
  return items
    .filter((m) => m && (m.label || typeof m === "string"))
    .map((m) => {
      if (typeof m === "string") {
        return { id: slugify(m), label: m.trim(), rough: 0.8, metal: 0 }
      }
      return {
        id: slugify(m.id || m.label),
        label: String(m.label).trim(),
        rough: m.rough !== undefined ? Number(m.rough) : 0.8,
        metal: m.metal !== undefined ? Number(m.metal) : 0,
      }
    })
}

function normalizeSwatches(items) {
  if (!Array.isArray(items)) return undefined
  return items
    .filter((s) => s && s.label && s.hex)
    .map((s) => ({
      id: slugify(s.id || s.label),
      label: String(s.label).trim(),
      hex: String(s.hex).trim(),
    }))
}

export async function createProduct(req, res, next) {
  try {
    const body = req.body
    const computedSlug = slugify(body.slug || body.name)
    if (!computedSlug) {
      return next(new ApiError(400, "A valid product name or slug is required."))
    }

    const payload = {
      name: String(body.name).trim(),
      slug: computedSlug,
      sku: body.sku ? String(body.sku).trim() : "",
      category: body.category || null,
      description: body.description || "",
      price: body.price === "" || body.price === undefined || body.price === null ? null : Number(body.price),
      images: Array.isArray(body.images) ? body.images.map((u) => String(u).trim()).filter(Boolean) : [],
      modelUrl: body.modelUrl ? String(body.modelUrl).trim() : "",
      materials: normalizeMaterials(body.materials) || [],
      colours: normalizeSwatches(body.colours) || [],
      woodFinishes: normalizeSwatches(body.woodFinishes) || [],
      dimensions: body.dimensions || "",
      specifications: Array.isArray(body.specifications)
        ? body.specifications.filter((s) => s && s.label && s.value)
        : [],
      stockStatus: body.stockStatus || "made_to_order",
      featured: Boolean(body.featured),
      active: body.active !== undefined ? Boolean(body.active) : true,
    }

    const product = await Product.create(payload)
    await product.populate("category", "name slug")
    res.status(201).json({ product })
  } catch (err) {
    next(err)
  }
}

export async function updateProduct(req, res, next) {
  try {
    const { id } = req.params
    const body = req.body
    const updates = {}

    if (body.name !== undefined) updates.name = String(body.name).trim()
    if (body.slug !== undefined) updates.slug = slugify(body.slug)
    if (body.sku !== undefined) updates.sku = String(body.sku).trim()
    if (body.category !== undefined) updates.category = body.category || null
    if (body.description !== undefined) updates.description = String(body.description)
    if (body.price !== undefined) {
      updates.price = body.price === "" || body.price === null ? null : Number(body.price)
    }
    if (Array.isArray(body.images)) {
      updates.images = body.images.map((u) => String(u).trim()).filter(Boolean)
    }
    if (body.modelUrl !== undefined) updates.modelUrl = String(body.modelUrl).trim()
    if (body.materials !== undefined) updates.materials = normalizeMaterials(body.materials) || []
    if (body.colours !== undefined) updates.colours = normalizeSwatches(body.colours) || []
    if (body.woodFinishes !== undefined) updates.woodFinishes = normalizeSwatches(body.woodFinishes) || []
    if (body.dimensions !== undefined) updates.dimensions = String(body.dimensions)
    if (Array.isArray(body.specifications)) {
      updates.specifications = body.specifications.filter((s) => s && s.label && s.value)
    }
    if (body.stockStatus !== undefined) updates.stockStatus = body.stockStatus
    if (body.featured !== undefined) updates.featured = Boolean(body.featured)
    if (body.active !== undefined) updates.active = Boolean(body.active)

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).populate("category", "name slug")

    if (!product) {
      return next(new ApiError(404, "Product not found."))
    }
    res.json({ product })
  } catch (err) {
    next(err)
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) {
      return next(new ApiError(404, "Product not found."))
    }
    res.json({ message: "Product deleted." })
  } catch (err) {
    next(err)
  }
}
