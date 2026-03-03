// models/Influencer.js - NEW FILE
import mongoose from 'mongoose';
import crypto from 'crypto';

const influencerSchema = new mongoose.Schema({
  // Profile
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, unique: true },
  phone: String,
  instagram: String,
  youtube: String,
  followers: Number,
  
  // Tracking
  influencerId: { type: String, unique: true },
  //influencerId: { type: String, unique: true, required: true }, // inf_abc123
  trackingLink: { type: String }, // credspy.in/?inf=abc123
  
  // Stats
  clicks: { type: Number, default: 0 },
  leads: { type: Number, default: 0 },
  conversions: { type: Number, default: 0 },
  revenue: { type: Number, default: 0 },
  commissionRate: { type: Number, default: 10 }, // 10%
  
  // Coupons
  coupons: [{
    code: { type: String, unique: true },
    discount: Number, // 10% off
    maxUses: Number,
    usedCount: { type: Number, default: 0 },
    expiry: Date
  }],
  
  // Bonuses
  bonuses: [{
    amount: Number,
    reason: String, // "50 leads milestone"
    date: { type: Date, default: Date.now }
  }],
  
  // Status
  status: { type: String, enum: ['pending', 'active', 'suspended'], default: 'pending' }
}, { timestamps: true });

influencerSchema.pre('save', function(next) {
  if (!this.influencerId) {
    this.influencerId = 'inf_' + crypto.randomBytes(4).toString('hex');
    this.trackingLink = `https://credspy.in/?inf=${this.influencerId}`;
  }
  next();
});

export default mongoose.model('Influencer', influencerSchema);
