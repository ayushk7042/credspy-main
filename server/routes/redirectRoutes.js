import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { listRedirects, createRedirect, updateRedirect, deleteRedirect } from "../controllers/redirectController.js";

const router = express.Router();
router.use(protect);

router.get("/", listRedirects);
router.post("/", createRedirect);
router.put("/:id", updateRedirect);
router.delete("/:id", deleteRedirect);

export default router;
