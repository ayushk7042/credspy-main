// // routes/reviewRoutes.js
// import express from "express";
// import { getReviews, addReview } from "../controllers/reviewController.js";
// import { protect } from "../middleware/authMiddleware.js";
// import { getReviewsByCard, addReview } from "../controllers/reviewController.js";

// const router = express.Router();

// // Get reviews for a card
// router.get("/:cardId", getReviewsByCard);

// // Add review for a card (protected)
// router.post("/:cardId",  addReview);

// export default router;
import express from "express";
import { getAllReviews, getReviewsByCard, addReview, deleteReview } from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getAllReviews);
router.get("/:cardId", getReviewsByCard);
router.post("/:cardId", addReview);
router.delete("/:id", protect, deleteReview);

export default router;
