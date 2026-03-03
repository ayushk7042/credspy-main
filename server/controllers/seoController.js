import SeoMeta from "../models/SeoMeta.js";
import Card from "../models/Card.js";
import Post from "../models/Post.js";
import News from "../models/News.js";
import Category from "../models/Category.js";
import { calculateSeoScore } from "../utils/seoScore.js";

const ENTITY_MODELS = { card: Card, post: Post, news: News, category: Category };

export const getSeoMeta = async (req, res, next) => {
  try {
    const { entityType, entityId } = req.params;
    const meta = await SeoMeta.findOne({ entityType, entityId });
    res.json(meta || {});
  } catch (err) {
    next(err);
  }
};

export const upsertSeoMeta = async (req, res, next) => {
  try {
    const { entityType, entityId } = req.params;
    const body = req.body;
    const meta = await SeoMeta.findOneAndUpdate(
      { entityType, entityId },
      {
        metaTitle: body.metaTitle,
        metaDescription: body.metaDescription,
        metaKeywords: body.metaKeywords,
        focusKeyword: body.focusKeyword,
        canonicalUrl: body.canonicalUrl,
        robots: body.robots || "index",
        ogTitle: body.ogTitle,
        ogDescription: body.ogDescription,
        ogImage: body.ogImage,
        twitterTitle: body.twitterTitle,
        twitterDescription: body.twitterDescription,
        twitterImage: body.twitterImage,
        schemaEnabled: body.schemaEnabled !== false,
        faqSchemaEnabled: !!body.faqSchemaEnabled,
        reviewSchemaEnabled: !!body.reviewSchemaEnabled,
        breadcrumbEnabled: body.breadcrumbEnabled !== false,
        customJsonLd: body.customJsonLd,
        redirectTo: body.redirectTo,
        sitemapPriority: body.sitemapPriority ?? 0.8,
        sitemapChangefreq: body.sitemapChangefreq || "weekly",
      },
      { new: true, upsert: true }
    );
    res.json(meta);
  } catch (err) {
    next(err);
  }
};

export const getSeoScore = async (req, res, next) => {
  try {
    const { entityType, entityId } = req.params;
    const Model = ENTITY_MODELS[entityType];
    if (!Model) return res.status(400).json({ message: "Invalid entity type" });
    const entity = await Model.findById(entityId).lean();
    if (!entity) return res.status(404).json({ message: "Entity not found" });
    const seoMeta = await SeoMeta.findOne({ entityType, entityId }).lean();
    const result = calculateSeoScore(entityType, entity, seoMeta || {});
    res.json(result);
  } catch (err) {
    next(err);
  }
};
