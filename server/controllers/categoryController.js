import mongoose from "mongoose";
import Category from "../models/Category.js";
import { generateSlug, makeSlugUnique } from "../utils/slug.js";

function findBySlugOrId(Model, slugOrId) {
  const isId = mongoose.Types.ObjectId.isValid(slugOrId) && String(new mongoose.Types.ObjectId(slugOrId)) === slugOrId;
  if (isId) return Model.findById(slugOrId);
  return Model.findOne({ slug: slugOrId });
}

export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (err) {
    next(err);
  }
};

export const getCategoryById = async (req, res, next) => {
  try {
    const slugOrId = req.params.id || req.params.slug;
    const category = await findBySlugOrId(Category, slugOrId);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (err) {
    next(err);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ message: "Category name required" });
    const icon = req.file?.path;
    const category = await Category.create({ name: name.trim(), icon, description });
    res.status(201).json(category);
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const icon = req.file?.path;
    const slugOrId = req.params.id || req.params.slug;
    const doc = await findBySlugOrId(Category, slugOrId);
    if (!doc) return res.status(404).json({ message: "Category not found" });
    const update = { ...(name && { name }), ...(description !== undefined && { description }), ...(icon && { icon }) };
    if (name) update.slug = await makeSlugUnique(Category, generateSlug(name), doc._id);
    const category = await Category.findByIdAndUpdate(
      doc._id,
      update,
      { new: true }
    );
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (err) {
    next(err);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const slugOrId = req.params.id || req.params.slug;
    const doc = await findBySlugOrId(Category, slugOrId);
    if (!doc) return res.status(404).json({ message: "Category not found" });
    const category = await Category.findByIdAndDelete(doc._id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json({ message: "Category deleted" });
  } catch (err) {
    next(err);
  }
};
