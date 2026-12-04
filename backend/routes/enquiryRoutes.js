import { Router } from "express"
import { body, param } from "express-validator"
import {
  createEnquiry,
  deleteEnquiry,
  listEnquiries,
  updateEnquiry,
} from "../controllers/enquiryController.js"
import { protect } from "../middleware/auth.js"
import { requireAdmin } from "../middleware/admin.js"
import { enquiryLimiter } from "../middleware/rateLimit.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.post(
  "/",
  enquiryLimiter,
  [
    body("customerName").trim().notEmpty().withMessage("Name is required."),
    body("email").trim().isEmail().withMessage("Valid email is required."),
    body("message").trim().notEmpty().withMessage("Message is required."),
    body("product").optional({ values: "falsy" }).isMongoId().withMessage("Invalid product ID."),
  ],
  validate,
  createEnquiry
)

router.get("/", protect, requireAdmin, listEnquiries)

router.put(
  "/:id",
  protect,
  requireAdmin,
  [
    param("id").isMongoId().withMessage("Invalid enquiry ID."),
    body("status").isIn(["new", "contacted", "closed"]).withMessage("Invalid enquiry status."),
  ],
  validate,
  updateEnquiry
)

router.delete(
  "/:id",
  protect,
  requireAdmin,
  [param("id").isMongoId().withMessage("Invalid enquiry ID.")],
  validate,
  deleteEnquiry
)

export default router
