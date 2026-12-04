import mongoose from "mongoose"

const testimonialSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true, maxlength: 140 },
    review: { type: String, required: true, trim: true, maxlength: 2000 },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    relatedProduct: { type: mongoose.Schema.Types.ObjectId, ref: "Product", default: null },
    approved: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export const Testimonial =
  mongoose.models.Testimonial || mongoose.model("Testimonial", testimonialSchema)
