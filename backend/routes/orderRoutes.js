import { Router } from "express"
import { body, param } from "express-validator"
import {
  createOrder,
  getOrder,
  listOrders,
  updateOrderStatus,
  verifyOrderPayment,
} from "../controllers/orderController.js"
import { optionalAuth, protect } from "../middleware/auth.js"
import { requireAdmin } from "../middleware/admin.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.post(
  "/",
  optionalAuth,
  [
    body("customerInfo.name").trim().notEmpty().withMessage("Customer name is required."),
    body("customerInfo.email").trim().isEmail().withMessage("Valid customer email is required."),
    body("customerInfo.phone").trim().notEmpty().withMessage("Customer phone is required."),
    body("shipping.address").trim().notEmpty().withMessage("Shipping address is required."),
    body("shipping.city").trim().notEmpty().withMessage("Shipping city is required."),
    body("shipping.postalCode").trim().notEmpty().withMessage("Postal code is required."),
    body("items").isArray({ min: 1 }).withMessage("At least one item is required."),
    body("items.*.product").isMongoId().withMessage("Valid product ID is required."),
    body("items.*.quantity").isInt({ min: 1 }).withMessage("Quantity must be at least 1."),
  ],
  validate,
  createOrder
)

router.post(
  "/verify-payment",
  optionalAuth,
  [
    body("orderId").isMongoId().withMessage("Invalid order ID."),
    body("razorpayPaymentId").trim().notEmpty().withMessage("Payment ID is required."),
    body("razorpaySignature").trim().notEmpty().withMessage("Signature is required."),
  ],
  validate,
  verifyOrderPayment
)

router.get("/", protect, requireAdmin, listOrders)

router.get(
  "/:id",
  protect,
  [param("id").isMongoId().withMessage("Invalid order ID.")],
  validate,
  getOrder
)

router.put(
  "/:id/status",
  protect,
  requireAdmin,
  [
    param("id").isMongoId().withMessage("Invalid order ID."),
    body("orderStatus")
      .optional()
      .isIn(["pending", "confirmed", "in_production", "shipped", "delivered", "cancelled"])
      .withMessage("Invalid order status."),
    body("paymentStatus")
      .optional()
      .isIn(["pending", "paid", "failed", "refunded"])
      .withMessage("Invalid payment status."),
  ],
  validate,
  updateOrderStatus
)

export default router
