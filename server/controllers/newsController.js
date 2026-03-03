import mongoose from "mongoose";
import News from "../models/News.js";
import SeoMeta from "../models/SeoMeta.js";
import { generateSlug, makeSlugUnique } from "../utils/slug.js";

function findBySlugOrId(Model, slugOrId) {
  const isId = mongoose.Types.ObjectId.isValid(slugOrId) && String(new mongoose.Types.ObjectId(slugOrId)) === slugOrId;
  if (isId) return Model.findById(slugOrId);
  return Model.findOne({ slug: slugOrId });
}

export const getNews = async (req, res, next) => {
  try {
    const { limit = 20 } = req.query;
    const news = await News.find().populate("category", "name").sort({ createdAt: -1 }).limit(Number(limit));
    res.json(news);
  } catch (err) {
    next(err);
  }
};

export const getNewsById = async (req, res, next) => {
  try {
    const slugOrId = req.params.id || req.params.slug;
    const doc = await findBySlugOrId(News, slugOrId);
    if (!doc) return res.status(404).json({ message: "News not found" });
    const news = await News.findById(doc._id).populate("category", "name");
    const newsObj = news.toObject ? news.toObject() : news;
    const seoMeta = await SeoMeta.findOne({ entityType: "news", entityId: news._id }).lean();
    if (seoMeta) newsObj.seoMeta = seoMeta;
    res.json(newsObj);
  } catch (err) {
    next(err);
  }
};

export const createNews = async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (req.file?.path) body.image = req.file.path;
    const news = await News.create(body);
    res.status(201).json(news);
  } catch (err) {
    next(err);
  }
};

export const updateNews = async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (req.file?.path) body.image = req.file.path;
    const slugOrId = req.params.id || req.params.slug;
    const doc = await findBySlugOrId(News, slugOrId);
    if (!doc) return res.status(404).json({ message: "News not found" });
    if (body.title) body.slug = await makeSlugUnique(News, generateSlug(body.title), doc._id);
    const news = await News.findByIdAndUpdate(doc._id, body, { new: true });
    if (!news) return res.status(404).json({ message: "News not found" });
    res.json(news);
  } catch (err) {
    next(err);
  }
};

export const deleteNews = async (req, res, next) => {
  try {
    const slugOrId = req.params.id || req.params.slug;
    const doc = await findBySlugOrId(News, slugOrId);
    if (!doc) return res.status(404).json({ message: "News not found" });
    const news = await News.findByIdAndDelete(doc._id);
    if (!news) return res.status(404).json({ message: "News not found" });
    res.json({ message: "News deleted" });
  } catch (err) {
    next(err);
  }
};
