import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getSeoMeta, upsertSeoMeta, getSeoScore } from "../controllers/seoController.js";

const router = express.Router();
router.get("/:entityType/:entityId/score", protect, getSeoScore);
router.get("/:entityType/:entityId", getSeoMeta);
router.put("/:entityType/:entityId", protect, upsertSeoMeta);

export default router;
