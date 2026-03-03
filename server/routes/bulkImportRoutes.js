import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { uploadMemory } from "../middleware/uploadMemoryMiddleware.js";
import { importCards } from "../controllers/bulkImportController.js";

const router = express.Router();
router.post("/cards", protect, uploadMemory.single("file"), importCards);

export default router;
