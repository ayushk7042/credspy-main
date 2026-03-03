import mongoose from "mongoose";
import { generateSlug, makeSlugUnique } from "../utils/slug.js";

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true, sparse: true, index: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String },
    author: { type: String, default: "Admin" },
  },
  { timestamps: true }
);

postSchema.index({ slug: 1 });
postSchema.index({ category: 1 });
postSchema.index({ title: "text" });

postSchema.pre("save", async function (next) {
  if (this.isModified("title")) {
    const base = generateSlug(this.title);
    this.slug = await makeSlugUnique(mongoose.model("Post"), base, this._id);
  } else if (!this.slug && this.title) {
    const base = generateSlug(this.title);
    this.slug = await makeSlugUnique(mongoose.model("Post"), base, this._id);
  }
  next();
});

const Post = mongoose.model("Post", postSchema);
export default Post;
