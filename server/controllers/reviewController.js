import Review from "../models/Review.js";

export const getAllReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find().populate("card", "title").sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    next(err);
  }
};

export const getReviewsByCard = async (req, res, next) => {
  try {
    const reviews = await Review.find({ card: req.params.cardId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    next(err);
  }
};

export const addReview = async (req, res, next) => {
  try {
    const { username, comment, rating } = req.body;
    if (!username || !comment || !rating) return res.status(400).json({ message: "Username, comment and rating required" });
    const review = await Review.create({ card: req.params.cardId, username, comment, rating: Number(rating) });
    res.status(201).json(review);
  } catch (err) {
    next(err);
  }
};

export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    res.json({ message: "Review deleted" });
  } catch (err) {
    next(err);
  }
};
