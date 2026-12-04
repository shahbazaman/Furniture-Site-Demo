import { Router } from "express"
import { body, param } from "express-validator"
import {
  createCategory,
  deleteCategory,
  getCategory,
  listCategories,
  updateCategory,
} from "../controllers/categoryController.js"
import { optionalAuth, protect } from "../middleware/auth.js"
import { requireAdmin } from "../middleware/admin.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.get("/", optionalAuth, listCategories)
router.get("/:slug", optionalAuth, getCategory)

router.post(
  "/",
  protect,
  requireAdmin,
  [body("name").trim().notEmpty().withMessage("Category name is required.")],
  validate,
  createCategory
)

router.put(
  "/:id",
  protect,
  requireAdmin,
  [param("id").isMongoId().withMessage("Invalid category ID.")],
  validate,
  updateCategory
)

router.delete(
  "/:id",
  protect,
  requireAdmin,
  [param("id").isMongoId().withMessage("Invalid category ID.")],
  validate,
  deleteCategory
)

export default router
