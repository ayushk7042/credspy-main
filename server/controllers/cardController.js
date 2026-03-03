import mongoose from "mongoose";
import Card from "../models/Card.js";
import Review from "../models/Review.js";
import SeoMeta from "../models/SeoMeta.js";
import { generateSlug, makeSlugUnique } from "../utils/slug.js";
import { createRedirect } from "../middleware/redirectMiddleware.js";
import Redirect from "../models/Redirect.js";

export const getCards = async (req, res, next) => {
  try {
    const { category, bank, search, sort, featured, page, limit } = req.query;
    let query = {};
    if (category) query.category = category;
    if (bank) query.bank = bank;
    if (featured === "true") query.isFeatured = true;
    if (search && String(search).trim()) query.$or = [{ title: new RegExp(search, "i") }, { description: new RegExp(search, "i") }];
    let sortOpt = { createdAt: -1 };
    if (sort === "title") sortOpt = { title: 1 };
    if (sort === "newest") sortOpt = { createdAt: -1 };
    if (featured === "true") sortOpt = { order: 1, createdAt: -1 };
    const usePagination = page !== undefined || limit !== undefined;
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = usePagination ? Math.min(100, Math.max(1, parseInt(limit, 10) || 20)) : 1000;
    const skip = usePagination ? (pageNum - 1) * limitNum : 0;
    const [cards, total] = await Promise.all([
      Card.find(query).populate("category", "name icon").sort(sortOpt).skip(skip).limit(limitNum).lean(),
      usePagination ? Card.countDocuments(query) : Promise.resolve(null),
    ]);
    if (usePagination) res.json({ cards, total, page: pageNum, limit: limitNum });
    else res.json(cards);
  } catch (err) {
    next(err);
  }
};

function findBySlugOrId(Model, slugOrId) {
  const isId = mongoose.Types.ObjectId.isValid(slugOrId) && String(new mongoose.Types.ObjectId(slugOrId)) === slugOrId;
  if (isId) return Model.findById(slugOrId);
  return Model.findOne({ slug: slugOrId });
}

export const getCardById = async (req, res, next) => {
  try {
    const slugOrId = req.params.id || req.params.slug;
    let doc = await findBySlugOrId(Card, slugOrId);
    if (!doc) {
      const redir = await Redirect.findOne({ fromPath: `/cards/${slugOrId}` });
      if (redir) return res.status(301).set("Location", redir.toPath).json({ redirect: true, to: redir.toPath });
      return res.status(404).json({ message: "Card not found" });
    }
    const card = await Card.findById(doc._id).populate("category", "name icon description").populate("affiliate", "name _id");
    if (!card) return res.status(404).json({ message: "Card not found" });
    const cardObj = card.toObject ? card.toObject() : card;
    const ratingAgg = await Review.aggregate([
      { $match: { card: card._id } },
      { $group: { _id: null, avg: { $avg: "$rating" }, count: { $sum: 1 } } },
    ]);
    if (ratingAgg.length) {
      cardObj.ratingAvg = Math.round(ratingAgg[0].avg * 10) / 10;
      cardObj.ratingCount = ratingAgg[0].count;
    } else {
      cardObj.ratingAvg = null;
      cardObj.ratingCount = 0;
    }
    const seoMeta = await SeoMeta.findOne({ entityType: "card", entityId: card._id }).lean();
    if (seoMeta) cardObj.seoMeta = seoMeta;
    res.json(cardObj);
  } catch (err) {
    next(err);
  }
};

const parseArray = (v) => {
  if (Array.isArray(v)) return v;
  if (typeof v === "string" && v.trim()) return v.split(",").map((s) => s.trim()).filter(Boolean);
  return undefined;
};

export const createCard = async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (!body.title || !String(body.title).trim()) {
      return res.status(400).json({ message: "Card title is required" });
    }
    if (req.file?.path) body.image = req.file.path;
    if (parseArray(body.rewards)) body.rewards = parseArray(body.rewards);
    if (parseArray(body.benefits)) body.benefits = parseArray(body.benefits);
    if (parseArray(body.offers)) body.offers = parseArray(body.offers);
    const card = await Card.create(body);
    res.status(201).json(card);
  } catch (err) {
    next(err);
  }
};

export const updateCard = async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (req.file?.path) body.image = req.file.path;
    if (parseArray(body.rewards)) body.rewards = parseArray(body.rewards);
    if (parseArray(body.benefits)) body.benefits = parseArray(body.benefits);
    if (parseArray(body.offers)) body.offers = parseArray(body.offers);
    let doc = await findBySlugOrId(Card, req.params.id || req.params.slug);
    if (!doc) return res.status(404).json({ message: "Card not found" });
    let newSlug = body.slug;
    if (body.title) {
      newSlug = await makeSlugUnique(Card, generateSlug(body.title), doc._id);
      body.slug = newSlug;
    }
    const card = await Card.findByIdAndUpdate(doc._id, body, { new: true });
    if (doc.slug && newSlug && doc.slug !== newSlug) {
      const baseUrl = (process.env.SITE_URL || process.env.CLIENT_URL || "https://credspy.com").replace(/\/$/, "");
      const fromPath = `/cards/${doc.slug}`;
      const toPath = `${baseUrl}/cards/${newSlug}`;
      await createRedirect(fromPath, toPath, "card");
    }
    if (!card) return res.status(404).json({ message: "Card not found" });
    res.json(card);
  } catch (err) {
    next(err);
  }
};

export const deleteCard = async (req, res, next) => {
  try {
    const slugOrId = req.params.id || req.params.slug;
    const doc = await findBySlugOrId(Card, slugOrId);
    if (!doc) return res.status(404).json({ message: "Card not found" });
    const card = await Card.findByIdAndDelete(doc._id);
    if (!card) return res.status(404).json({ message: "Card not found" });
    res.json({ message: "Card deleted" });
  } catch (err) {
    next(err);
  }
};
