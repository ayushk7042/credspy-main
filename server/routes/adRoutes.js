import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import {
  getAds,
  getAdBySlot,
  getAdById,
  createAd,
  updateAd,
  deleteAd,
} from "../controllers/adController.js";

const router = express.Router();

router.get("/", getAds);
router.get("/slot/:slot", getAdBySlot);
router.get("/:id", getAdById);
router.post("/", protect, upload.single("image"), createAd);
router.put("/:id", protect, upload.single("image"), updateAd);
router.delete("/:id", protect, deleteAd);

export default router;
