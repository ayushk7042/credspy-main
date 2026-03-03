import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { trackClick, getClicks, getClickStats } from "../controllers/affiliateClickController.js";

const router = express.Router();
router.post("/track", trackClick);
router.get("/", protect, getClicks);
router.get("/stats", protect, getClickStats);

export default router;
