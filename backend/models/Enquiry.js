import mongoose from "mongoose"

const enquirySchema = new mongoose.Schema({
  customerName: { type: String, required: true, trim: true, maxlength: 140 },
  phone: { type: String, default: "", trim: true, maxlength: 40 },
  email: { type: String, required: true, lowercase: true, trim: true, maxlength: 160 },
  message: { type: String, required: true, trim: true, maxlength: 4000 },
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", default: null },
  selectedMaterial: { type: String, default: "", trim: true },
  selectedColour: { type: String, default: "", trim: true },
  selectedWood: { type: String, default: "", trim: true },
  status: { type: String, enum: ["new", "contacted", "closed"], default: "new" },
  createdAt: { type: Date, default: Date.now },
})

export const Enquiry = mongoose.models.Enquiry || mongoose.model("Enquiry", enquirySchema)
