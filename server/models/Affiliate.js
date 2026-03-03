// import mongoose from "mongoose";

// const affiliateSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     company: { type: String },
//     affiliateUrl: { type: String, required: true },
//     image: { type: String },
//     description: { type: String },
//     category: { type: String },
//     isActive: { type: Boolean, default: true },
//     order: { type: Number, default: 0 },
//     commission: { type: String },
//     trackingCode: { type: String },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Affiliate", affiliateSchema);


import mongoose from "mongoose";

const affiliateSchema = new mongoose.Schema({
  // 👇 Basic Info
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  company: String,
  website: String,
  
  // 👇 TRACKING IDs (Unique!)
  affiliateId: { type: String, unique: true, required: true }, // rahul123
  referralCode: { type: String, unique: true }, // RHL123
  
  // 👇 Admin Control
  status: { type: String, enum: ['pending', 'approved', 'suspended'], default: 'pending' },
  isActive: { type: Boolean, default: false },
  
  // 👇 STATS (Real-time tracking)
  clicks: { type: Number, default: 0 },
  leads: { type: Number, default: 0 },
  conversions: { type: Number, default: 0 },
  totalEarnings: { type: Number, default: 0 },
  pendingPayout: { type: Number, default: 0 },
  paidEarnings: { type: Number, default: 0 },
  
  // 👇 Payout History
  payouts: [{
    amount: Number,
    date: Date,
    status: String,
    upi: String,
    reference: String
  }],
  

  // Affiliate model ke end mein ye add karo (timestamps se pehle):
dsaActive: { type: Boolean, default: false },
dsaId: { type: mongoose.Schema.Types.ObjectId, ref: 'DSA' },

  // 👇 Existing fields (backward compatible)
  affiliateUrl: String,
  image: String,
  description: String,
  category: String,
  order: { type: Number, default: 0 },
  commission: { type: String, default: '50% per lead' },
  trackingCode: String,
}, { timestamps: true });

// Index for fast queries
affiliateSchema.index({ affiliateId: 1 });
affiliateSchema.index({ status: 1, isActive: 1 });

export default mongoose.model("Affiliate", affiliateSchema);
