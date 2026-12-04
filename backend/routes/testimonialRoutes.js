import { Router } from "express"
import { body, param } from "express-validator"
import {
  createTestimonial,
  deleteTestimonial,
  listTestimonials,
  updateTestimonial,
} from "../controllers/testimonialController.js"
import { optionalAuth, protect } from "../middleware/auth.js"
import { requireAdmin } from "../middleware/admin.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.get("/", optionalAuth, listTestimonials)

router.post(
  "/",
  protect,
  requireAdmin,
  [
    body("customerName").trim().notEmpty().withMessage("Customer name is required."),
    body("review").trim().notEmpty().withMessage("Review text is required."),
    body("rating").optional().isInt({ min: 1, max: 5 }).withMessage("Rating must be 1 to 5."),
    body("relatedProduct").optional({ values: "falsy" }).isMongoId().withMessage("Invalid product ID."),
  ],
  validate,
  createTestimonial
)

router.put(
  "/:id",
  protect,
  requireAdmin,
  [
    param("id").isMongoId().withMessage("Invalid testimonial ID."),
    body("rating").optional().isInt({ min: 1, max: 5 }).withMessage("Rating must be 1 to 5."),
  ],
  validate,
  updateTestimonial
)

router.delete(
  "/:id",
  protect,
  requireAdmin,
  [param("id").isMongoId().withMessage("Invalid testimonial ID.")],
  validate,
  deleteTestimonial
)

export default router
