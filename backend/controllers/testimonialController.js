import { Testimonial } from "../models/Testimonial.js"
import { ApiError } from "../utils/apiError.js"

export async function listTestimonials(req, res, next) {
  try {
    const includeAll = req.query.all === "true" && req.user?.role === "admin"
    const filter = includeAll ? {} : { approved: true }
    const testimonials = await Testimonial.find(filter)
      .populate("relatedProduct", "name slug")
      .sort({ createdAt: -1 })
    res.json({ testimonials })
  } catch (err) {
    next(err)
  }
}

export async function createTestimonial(req, res, next) {
  try {
    const { customerName, review, rating, relatedProduct, approved } = req.body
    const testimonial = await Testimonial.create({
      customerName: String(customerName).trim(),
      review: String(review).trim(),
      rating: rating !== undefined ? Number(rating) : 5,
      relatedProduct: relatedProduct || null,
      approved: approved !== undefined ? Boolean(approved) : false,
    })
    await testimonial.populate("relatedProduct", "name slug")
    res.status(201).json({ testimonial })
  } catch (err) {
    next(err)
  }
}

export async function updateTestimonial(req, res, next) {
  try {
    const updates = {}
    if (req.body.customerName !== undefined) updates.customerName = String(req.body.customerName).trim()
    if (req.body.review !== undefined) updates.review = String(req.body.review).trim()
    if (req.body.rating !== undefined) updates.rating = Number(req.body.rating)
    if (req.body.relatedProduct !== undefined) updates.relatedProduct = req.body.relatedProduct || null
    if (req.body.approved !== undefined) updates.approved = Boolean(req.body.approved)

    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).populate("relatedProduct", "name slug")

    if (!testimonial) {
      return next(new ApiError(404, "Testimonial not found."))
    }
    res.json({ testimonial })
  } catch (err) {
    next(err)
  }
}

export async function deleteTestimonial(req, res, next) {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id)
    if (!testimonial) {
      return next(new ApiError(404, "Testimonial not found."))
    }
    res.json({ message: "Testimonial deleted." })
  } catch (err) {
    next(err)
  }
}
