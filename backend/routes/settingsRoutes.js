import { Router } from "express"
import { getAdminStats, getSettings, updateSettings } from "../controllers/settingsController.js"
import { protect } from "../middleware/auth.js"
import { requireAdmin } from "../middleware/admin.js"

const router = Router()

router.get("/", getSettings)
router.put("/", protect, requireAdmin, updateSettings)
router.get("/stats", protect, requireAdmin, getAdminStats)

export default router
