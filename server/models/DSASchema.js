// const mongoose = require('mongoose');

// const DSASchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   phone: { type: String, required: true },
//   city: { type: String, required: true },
//   email: String,
//   cards: [String], // ["SBI", "HDFC", "Axis"]
//   leadsCount: { type: Number, default: 0 },
//   status: { type: String, enum: ['active', 'inactive'], default: 'active' },
//   createdAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model('DSA', DSASchema);

import mongoose from 'mongoose';

const DSASchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  city: { type: String, required: true },
  level: {
    type: String,
    enum: ['junior', 'mid', 'senior'],
    default: 'junior'
  },
  email: String,
  cards: [String],

  // Stats
  leadsCount: { type: Number, default: 0 },
  conversions: { type: Number, default: 0 },

  // Commission Tracking
  commissionRate: { type: Number, default: 1500 }, // Default per approval
  totalEarnings: { type: Number, default: 0 },
  pendingPayout: { type: Number, default: 0 },
  paidEarnings: { type: Number, default: 0 },

  // Relations
  assignedLeads: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lead' }],

  status: { type: String, enum: ['active', 'inactive', 'suspended'], default: 'active' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('DSA', DSASchema);
