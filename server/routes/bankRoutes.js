import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { getBanks, createBank, getBankById, updateBank, deleteBank } from "../controllers/bankController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", getBanks);
router.get("/:id", getBankById);
router.post("/", protect, upload.single("logo"), createBank);
router.put("/:id", protect, upload.single("logo"), updateBank);
router.delete("/:id", protect, deleteBank);
export default router;
