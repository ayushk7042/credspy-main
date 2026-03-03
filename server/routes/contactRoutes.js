import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { submitContact, getContacts, markRead, deleteContact } from "../controllers/contactController.js";

const router = express.Router();
router.post("/", submitContact);
router.get("/", protect, getContacts);
router.patch("/:id/read", protect, markRead);
router.delete("/:id", protect, deleteContact);

export default router;
