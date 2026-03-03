import Testimonial from "../models/Testimonial.js";

export const getPublicTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find({ isActive: true }).sort({ order: 1, createdAt: -1 });
    res.json(testimonials);
  } catch (err) {
    next(err);
  }
};

export const getTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ order: 1, createdAt: -1 });
    res.json(testimonials);
  } catch (err) {
    next(err);
  }
};

export const createTestimonial = async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (req.file?.path) body.image = req.file.path;
    const testimonial = await Testimonial.create(body);
    res.status(201).json(testimonial);
  } catch (err) {
    next(err);
  }
};

export const updateTestimonial = async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (req.file?.path) body.image = req.file.path;
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, body, { new: true });
    if (!testimonial) return res.status(404).json({ message: "Testimonial not found" });
    res.json(testimonial);
  } catch (err) {
    next(err);
  }
};

export const deleteTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) return res.status(404).json({ message: "Testimonial not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};
