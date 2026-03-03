import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getPublicFaqs, getFaqs, createFaq, updateFaq, deleteFaq } from "../controllers/faqController.js";

const router = express.Router();
router.get("/public", getPublicFaqs);
router.get("/", protect, getFaqs);
router.post("/", protect, createFaq);
router.put("/:id", protect, updateFaq);
router.delete("/:id", protect, deleteFaq);

export default router;
