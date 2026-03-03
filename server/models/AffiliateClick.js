import mongoose from "mongoose";

const affiliateClickSchema = new mongoose.Schema(
  {
    affiliate: { type: mongoose.Schema.Types.ObjectId, ref: "Affiliate", required: true },
    card: { type: mongoose.Schema.Types.ObjectId, ref: "Card" },
    ip: { type: String },
    userAgent: { type: String },
    referer: { type: String },
  },
  { timestamps: true }
);

affiliateClickSchema.index({ affiliate: 1, createdAt: -1 });
affiliateClickSchema.index({ createdAt: 1 });

export default mongoose.model("AffiliateClick", affiliateClickSchema);
