import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import { getCategories, createCategory, getCategoryById, updateCategory, deleteCategory } from "../controllers/categoryController.js";

const router = express.Router();

router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.post("/", protect, upload.single("icon"), createCategory);
router.put("/:id", protect, upload.single("icon"), updateCategory);
router.delete("/:id", protect, deleteCategory);

export default router;
