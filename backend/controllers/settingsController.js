import { SiteSettings } from "../models/SiteSettings.js"
import { Product } from "../models/Product.js"
import { Category } from "../models/Category.js"
import { Enquiry } from "../models/Enquiry.js"
import { Order } from "../models/Order.js"
import { Testimonial } from "../models/Testimonial.js"

const ALLOWED_FIELDS = [
  "brand",
  "logoUrl",
  "contact",
  "address",
  "businessHours",
  "whatsappNumber",
  "social",
  "googleMapsUrl",
  "homepage",
  "craftsmanship",
  "seo",
  "checkoutEnabled",
]

async function getOrCreateSettings() {
  let settings = await SiteSettings.findOne({ key: "singleton" })
  if (!settings) {
    settings = await SiteSettings.create({ key: "singleton" })
  }
  return settings
}

export async function getSettings(req, res, next) {
  try {
    const settings = await getOrCreateSettings()
    res.json({ settings })
  } catch (err) {
    next(err)
  }
}

export async function updateSettings(req, res, next) {
  try {
    await getOrCreateSettings()
    const updates = {}
    for (const field of ALLOWED_FIELDS) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field]
      }
    }

    const settings = await SiteSettings.findOneAndUpdate(
      { key: "singleton" },
      { $set: updates },
      { new: true, runValidators: true }
    )
    res.json({ settings })
  } catch (err) {
    next(err)
  }
}

export async function getAdminStats(req, res, next) {
  try {
    const [
      products,
      activeProducts,
      categories,
      enquiries,
      newEnquiries,
      orders,
      pendingOrders,
      testimonials,
      approvedTestimonials,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ active: true }),
      Category.countDocuments(),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: "new" }),
      Order.countDocuments(),
      Order.countDocuments({ orderStatus: "pending" }),
      Testimonial.countDocuments(),
      Testimonial.countDocuments({ approved: true }),
    ])

    res.json({
      stats: {
        products,
        activeProducts,
        categories,
        enquiries,
        newEnquiries,
        orders,
        pendingOrders,
        testimonials,
        approvedTestimonials,
      },
    })
  } catch (err) {
    next(err)
  }
}
