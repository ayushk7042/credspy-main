import mongoose from "mongoose";
import { generateSlug, makeSlugUnique } from "../utils/slug.js";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, unique: true, sparse: true, index: true },
    icon: { type: String }, // cloudinary icon url
    description: { type: String },
  },
  { timestamps: true }
);

categorySchema.index({ slug: 1 });

categorySchema.pre("save", async function (next) {
  if (this.isModified("name")) {
    const base = generateSlug(this.name);
    this.slug = await makeSlugUnique(mongoose.model("Category"), base, this._id);
  } else if (!this.slug && this.name) {
    const base = generateSlug(this.name);
    this.slug = await makeSlugUnique(mongoose.model("Category"), base, this._id);
  }
  next();
});

const Category = mongoose.model("Category", categorySchema);
export default Category;
