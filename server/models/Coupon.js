// models/Coupon.js - NEW FILE
import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true },
  discount: { type: Number, required: true }, // %
  maxUses: { type: Number, default: 1 },
  usedCount: { type: Number, default: 0 },
  expiry: { type: Date, required: true },
  influencerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Influencer'
  }
}, { timestamps: true });

couponSchema.index({ code: 1 });
couponSchema.index({ expiry: 1 });

export default mongoose.model('Coupon', couponSchema);
