import { Router } from "express"
import { body, param } from "express-validator"
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
} from "../controllers/productController.js"
import { optionalAuth, protect } from "../middleware/auth.js"
import { requireAdmin } from "../middleware/admin.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.get("/", optionalAuth, listProducts)
router.get("/:slug", optionalAuth, getProduct)

router.post(
  "/",
  protect,
  requireAdmin,
  [
    body("name").trim().notEmpty().withMessage("Product name is required."),
    body("price")
      .optional({ values: "null" })
      .custom((v) => v === "" || v === null || (!Number.isNaN(Number(v)) && Number(v) >= 0))
      .withMessage("Price must be a non-negative number."),
  ],
  validate,
  createProduct
)

router.put(
  "/:id",
  protect,
  requireAdmin,
  [
    param("id").isMongoId().withMessage("Invalid product ID."),
    body("price")
      .optional({ values: "null" })
      .custom((v) => v === "" || v === null || (!Number.isNaN(Number(v)) && Number(v) >= 0))
      .withMessage("Price must be a non-negative number."),
  ],
  validate,
  updateProduct
)

router.delete(
  "/:id",
  protect,
  requireAdmin,
  [param("id").isMongoId().withMessage("Invalid product ID.")],
  validate,
  deleteProduct
)

export default router
