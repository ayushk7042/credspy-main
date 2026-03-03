import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import { getPublicTestimonials, getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from "../controllers/testimonialController.js";

const router = express.Router();
router.get("/public", getPublicTestimonials);
router.get("/", protect, getTestimonials);
router.post("/", protect, upload.single("image"), createTestimonial);
router.put("/:id", protect, upload.single("image"), updateTestimonial);
router.delete("/:id", protect, deleteTestimonial);

export default router;
