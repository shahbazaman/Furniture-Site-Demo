import mongoose from "mongoose"

const siteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: "singleton", unique: true },
    brand: {
      name: { type: String, default: "RUVARI" },
      tagline: { type: String, default: "The Art of Legacy" },
    },
    logoUrl: { type: String, default: "" },
    contact: {
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
    },
    address: {
      line1: { type: String, default: "" },
      line2: { type: String, default: "" },
      city: { type: String, default: "" },
      state: { type: String, default: "" },
      postalCode: { type: String, default: "" },
      country: { type: String, default: "" },
    },
    businessHours: { type: String, default: "" },
    whatsappNumber: { type: String, default: "" },
    social: {
      instagram: { type: String, default: "" },
      facebook: { type: String, default: "" },
      pinterest: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
    googleMapsUrl: { type: String, default: "" },
    homepage: {
      heroEyebrow: { type: String, default: "The Art of Legacy" },
      heroTitle: { type: String, default: "Designed to Live. Built to Last." },
      heroSubtitle: { type: String, default: "" },
      storyTitle: { type: String, default: "Crafted for generations." },
      storyBody: { type: String, default: "" },
      featuredTitle: { type: String, default: "Selected pieces" },
      contactHeading: { type: String, default: "LET'S CREATE SOMETHING TIMELESS." },
      contactSubheading: {
        type: String,
        default: "Discover furniture that brings character, comfort and elegance into your space.",
      },
    },
    craftsmanship: {
      title: { type: String, default: "Craftsmanship" },
      subtitle: { type: String, default: "" },
      body: { type: String, default: "" },
    },
    seo: {
      title: { type: String, default: "RUVARI — The Art of Legacy" },
      description: {
        type: String,
        default: "RUVARI: premium furniture designed to live, built to last. The Art of Legacy.",
      },
      ogImage: { type: String, default: "" },
    },
    checkoutEnabled: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export const SiteSettings =
  mongoose.models.SiteSettings || mongoose.model("SiteSettings", siteSettingsSchema)
