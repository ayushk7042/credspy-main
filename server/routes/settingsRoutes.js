import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getAll, getByKey, set, setBulk } from "../controllers/settingsController.js";

const router = express.Router();

router.get("/", getAll);
router.get("/:key", getByKey);
router.post("/", protect, set);
router.put("/bulk", protect, setBulk);

export default router;
