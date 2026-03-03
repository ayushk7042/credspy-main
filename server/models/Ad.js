import mongoose from "mongoose";

const adSchema = new mongoose.Schema(
  {
    title: { type: String },
    slot: { type: String, required: true }, // header, sidebar, footer, incontent, popup
    type: { type: String, default: "banner" }, // banner, script, html
    image: { type: String },
    link: { type: String },
    script: { type: String },
    html: { type: String },
    isActive: { type: Boolean, default: true },
    startDate: { type: Date },
    endDate: { type: Date },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Ad", adSchema);
