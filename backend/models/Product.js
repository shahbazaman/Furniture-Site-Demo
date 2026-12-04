import mongoose from "mongoose"

const materialSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    rough: { type: Number, default: 0.8, min: 0, max: 1 },
    metal: { type: Number, default: 0, min: 0, max: 1 },
  },
  { _id: false }
)

const swatchSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    hex: { type: String, required: true, trim: true },
  },
  { _id: false }
)

const specSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
)

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    sku: { type: String, default: "", trim: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null },
    description: { type: String, default: "", trim: true },
    price: { type: Number, default: null, min: 0 },
    images: { type: [String], default: [] },
    modelUrl: { type: String, default: "", trim: true },
    materials: { type: [materialSchema], default: [] },
    colours: { type: [swatchSchema], default: [] },
    woodFinishes: { type: [swatchSchema], default: [] },
    dimensions: { type: String, default: "", trim: true },
    specifications: { type: [specSchema], default: [] },
    stockStatus: {
      type: String,
      enum: ["in_stock", "made_to_order", "out_of_stock", "enquire"],
      default: "made_to_order",
    },
    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export const Product = mongoose.models.Product || mongoose.model("Product", productSchema)
