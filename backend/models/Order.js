import mongoose from "mongoose"

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, default: "", trim: true },
    selectedMaterial: { type: String, default: "", trim: true },
    selectedColour: { type: String, default: "", trim: true },
    selectedWood: { type: String, default: "", trim: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 },
  },
  { _id: false }
)

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    customerInfo: {
      name: { type: String, required: true, trim: true },
      email: { type: String, required: true, lowercase: true, trim: true },
      phone: { type: String, required: true, trim: true },
    },
    items: { type: [orderItemSchema], required: true },
    totalAmount: { type: Number, required: true, min: 0 },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },
    paymentDetails: {
      razorpayOrderId: { type: String, default: "" },
      razorpayPaymentId: { type: String, default: "" },
      razorpaySignature: { type: String, default: "" },
    },
    orderStatus: {
      type: String,
      enum: ["pending", "confirmed", "in_production", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    shipping: {
      address: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, default: "", trim: true },
      postalCode: { type: String, required: true, trim: true },
      country: { type: String, default: "", trim: true },
    },
  },
  { timestamps: true }
)

export const Order = mongoose.models.Order || mongoose.model("Order", orderSchema)
