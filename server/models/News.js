import mongoose from "mongoose";
import { generateSlug, makeSlugUnique } from "../utils/slug.js";

const newsSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true, sparse: true, index: true },
    summary: { type: String, required: true },
    content: { type: String }, // optional full content
    image: { type: String },   // URL from Cloudinary
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" }, // optional if news is linked to card category
    author: { type: String },  // optional
  },
  { timestamps: true }
);

newsSchema.index({ slug: 1 });
newsSchema.index({ category: 1 });
newsSchema.index({ title: "text" });

newsSchema.pre("save", async function (next) {
  if (this.isModified("title")) {
    const base = generateSlug(this.title);
    this.slug = await makeSlugUnique(mongoose.model("News"), base, this._id);
  } else if (!this.slug && this.title) {
    const base = generateSlug(this.title);
    this.slug = await makeSlugUnique(mongoose.model("News"), base, this._id);
  }
  next();
});

export default mongoose.model("News", newsSchema);
