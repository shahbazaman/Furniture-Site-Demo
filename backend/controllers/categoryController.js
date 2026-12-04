import mongoose from "mongoose"
import { Category } from "../models/Category.js"
import { ApiError } from "../utils/apiError.js"
import { slugify } from "../utils/slugify.js"

export async function listCategories(req, res, next) {
  try {
    const includeAll = req.query.all === "true" && req.user?.role === "admin"
    const filter = includeAll ? {} : { active: true }
    const categories = await Category.find(filter).sort({ name: 1 })
    res.json({ categories })
  } catch (err) {
    next(err)
  }
}

export async function getCategory(req, res, next) {
  try {
    const { slug } = req.params
    const query = mongoose.isValidObjectId(slug)
      ? { $or: [{ slug: slug.toLowerCase() }, { _id: slug }] }
      : { slug: slug.toLowerCase() }

    const category = await Category.findOne(query)
    if (!category || (!category.active && req.user?.role !== "admin")) {
      return next(new ApiError(404, "Category not found."))
    }
    res.json({ category })
  } catch (err) {
    next(err)
  }
}

export async function createCategory(req, res, next) {
  try {
    const { name, slug, description, coverImage, active } = req.body
    const computedSlug = slugify(slug || name)
    if (!computedSlug) {
      return next(new ApiError(400, "A valid category name or slug is required."))
    }

    const category = await Category.create({
      name: String(name).trim(),
      slug: computedSlug,
      description: description || "",
      coverImage: coverImage || "",
      active: active !== undefined ? Boolean(active) : true,
    })
    res.status(201).json({ category })
  } catch (err) {
    next(err)
  }
}

export async function updateCategory(req, res, next) {
  try {
    const { id } = req.params
    const updates = {}
    if (req.body.name !== undefined) updates.name = String(req.body.name).trim()
    if (req.body.slug !== undefined) updates.slug = slugify(req.body.slug)
    if (req.body.description !== undefined) updates.description = String(req.body.description)
    if (req.body.coverImage !== undefined) updates.coverImage = String(req.body.coverImage)
    if (req.body.active !== undefined) updates.active = Boolean(req.body.active)

    const category = await Category.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    })
    if (!category) {
      return next(new ApiError(404, "Category not found."))
    }
    res.json({ category })
  } catch (err) {
    next(err)
  }
}

export async function deleteCategory(req, res, next) {
  try {
    const category = await Category.findByIdAndDelete(req.params.id)
    if (!category) {
      return next(new ApiError(404, "Category not found."))
    }
    res.json({ message: "Category deleted." })
  } catch (err) {
    next(err)
  }
}
