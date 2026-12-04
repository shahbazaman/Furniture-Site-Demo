import { Enquiry } from "../models/Enquiry.js"
import { ApiError } from "../utils/apiError.js"

export async function createEnquiry(req, res, next) {
  try {
    const {
      customerName,
      phone,
      email,
      message,
      product,
      selectedMaterial,
      selectedColour,
      selectedWood,
    } = req.body

    const enquiry = await Enquiry.create({
      customerName: String(customerName).trim(),
      phone: phone ? String(phone).trim() : "",
      email: String(email).toLowerCase().trim(),
      message: String(message).trim(),
      product: product || null,
      selectedMaterial: selectedMaterial ? String(selectedMaterial).trim() : "",
      selectedColour: selectedColour ? String(selectedColour).trim() : "",
      selectedWood: selectedWood ? String(selectedWood).trim() : "",
      status: "new",
    })

    res.status(201).json({ enquiry, message: "Thank you. Your enquiry was received." })
  } catch (err) {
    next(err)
  }
}

export async function listEnquiries(req, res, next) {
  try {
    const filter = {}
    if (req.query.status && ["new", "contacted", "closed"].includes(req.query.status)) {
      filter.status = req.query.status
    }
    const enquiries = await Enquiry.find(filter)
      .populate("product", "name slug")
      .sort({ createdAt: -1 })
    res.json({ enquiries })
  } catch (err) {
    next(err)
  }
}

export async function updateEnquiry(req, res, next) {
  try {
    const { status } = req.body
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate("product", "name slug")

    if (!enquiry) {
      return next(new ApiError(404, "Enquiry not found."))
    }
    res.json({ enquiry })
  } catch (err) {
    next(err)
  }
}

export async function deleteEnquiry(req, res, next) {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id)
    if (!enquiry) {
      return next(new ApiError(404, "Enquiry not found."))
    }
    res.json({ message: "Enquiry deleted." })
  } catch (err) {
    next(err)
  }
}
