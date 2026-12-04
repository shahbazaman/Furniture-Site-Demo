import { Router } from "express"
import { body } from "express-validator"
import { login, me, register } from "../controllers/authController.js"
import { protect } from "../middleware/auth.js"
import { authLimiter } from "../middleware/rateLimit.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.post(
  "/register",
  authLimiter,
  [
    body("name").trim().notEmpty().withMessage("Name is required.").isLength({ max: 120 }),
    body("email").trim().isEmail().withMessage("Valid email is required."),
    body("password")
      .isString()
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters."),
  ],
  validate,
  register
)

router.post(
  "/login",
  authLimiter,
  [
    body("email").trim().isEmail().withMessage("Valid email is required."),
    body("password").isString().notEmpty().withMessage("Password is required."),
  ],
  validate,
  login
)

router.get("/me", protect, me)

export default router
