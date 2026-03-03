import mongoose from "mongoose";

const redirectSchema = new mongoose.Schema(
  {
    fromPath: { type: String, required: true, unique: true, index: true },
    toPath: { type: String, required: true },
    statusCode: { type: Number, default: 301 },
    entityType: { type: String }, // card, blog, news, category
  },
  { timestamps: true }
);

export default mongoose.model("Redirect", redirectSchema);
