import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { subscribe, getSubscribers, toggleSubscriber } from "../controllers/subscriberController.js";

const router = express.Router();
router.post("/", subscribe);
router.get("/", protect, getSubscribers);
router.patch("/:id/toggle", protect, toggleSubscriber);

export default router;
