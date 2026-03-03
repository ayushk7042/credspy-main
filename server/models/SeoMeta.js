import mongoose from "mongoose";

const seoMetaSchema = new mongoose.Schema(
  {
    entityType: { type: String, required: true, index: true }, // card, blog, news, category
    entityId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    metaTitle: { type: String },
    metaDescription: { type: String },
    metaKeywords: [{ type: String }],
    focusKeyword: { type: String },
    canonicalUrl: { type: String },
    robots: { type: String, enum: ["index", "noindex"], default: "index" },
    ogTitle: { type: String },
    ogDescription: { type: String },
    ogImage: { type: String },
    twitterTitle: { type: String },
    twitterDescription: { type: String },
    twitterImage: { type: String },
    schemaEnabled: { type: Boolean, default: true },
    faqSchemaEnabled: { type: Boolean, default: false },
    reviewSchemaEnabled: { type: Boolean, default: false },
    breadcrumbEnabled: { type: Boolean, default: true },
    customJsonLd: { type: String },
    redirectTo: { type: String },
    sitemapPriority: { type: Number, default: 0.8 },
    sitemapChangefreq: { type: String, default: "weekly", enum: ["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"] },
  },
  { timestamps: true }
);

seoMetaSchema.index({ entityType: 1, entityId: 1 }, { unique: true });
export default mongoose.model("SeoMeta", seoMetaSchema);
