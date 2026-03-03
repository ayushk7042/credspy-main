import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  pan: { type: String, required: true }, // Encrypted
  income: { type: Number, required: true },
  phone: String,
  email: String,
   city: String,                           // 👈 ADD
  cardTitle: String, 
  cardId: { type: mongoose.Schema.Types.ObjectId, ref: 'Card' },
  affiliateId: { type: mongoose.Schema.Types.ObjectId, ref: 'Affiliate' }, // DSA
   dsaName: String,                        // 👈 ADD
  dsaPhone: String,  
  source: { type: String, default: 'direct' }, // utm_source
  utm_campaign: String,
  status: { type: String, enum: ['new','assigned','contacted','approved','rejected'], default: 'new' },
  value: { type: Number, default: 80 }, // Expected revenue
  ip: String,
  approvedAt: Date
}, { timestamps: true });

leadSchema.index({ source: 1, createdAt: -1 });
leadSchema.index({ affiliateId: 1, status: 1 });
export default mongoose.model('Lead', leadSchema);
