import mongoose from "mongoose";
import { generateSlug, makeSlugUnique } from "../utils/slug.js";

const cardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true, sparse: true, index: true },
    image: { type: String },
    bank: { type: String },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    fees: { type: String },
    
    applyLink: { type: String },
    affiliate: { type: mongoose.Schema.Types.ObjectId, ref: "Affiliate" },
    description: { type: String },

    rewards: [{ type: String }],
  benefits: [{ type: String }],
  offers: [{ type: String }],
  interestRate: { type: String },
  isFeatured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },



// 🔥 ADD THESE FIELDS

nick_name: { type: String },
product_type: { type: String },
card_type: { type: String },
rating: { type: Number },
user_rating_count: { type: Number },
bank_id: { type: Number },

commission: { type: String },
commission_type: { type: String },

card_alias: { type: String },

card_bg_image: { type: String },
card_bg_gradient: { type: String },

min_age: { type: Number },
max_age: { type: Number },

income: { type: String },
income_salaried: { type: String },
income_self_emp: { type: String },

joining_fee_text: { type: String },

redemption_catalogue: { type: String },

exclusion_earnings: { type: String },
exclusion_spends: { type: String },

employment_type: { type: String },

tnc: { type: String },

meta_title: { type: String },
meta_description: { type: String },

seo_blog: { type: String },

status: { type: Boolean },
invite_only: { type: Boolean },
commissionable: { type: Boolean },
sourceable: { type: Boolean },
redirectionFlag: { type: Boolean },

tags: [{ type: String }],

eligibility: {
  eligible: { type: Boolean },
  rejectionReason: { type: String }
},

raw_api_data: { type: mongoose.Schema.Types.Mixed },





 // 🔥 GREAT.CARDS NEW FIELDS (YE ADD KARO):
    greatcards_id: { type: Number, unique: true, sparse: true },
    seo_card_alias: { type: String },
    annual_fee_text: { type: String },
    annual_fee_waiver: { type: String },
    reward_conversion_rate: { type: String },
    bk_commission: { type: String },
    network_url: { type: String },
    product_usps: [{
      header: String,
      description: String,
      priority: Number
    }],
    faqs: [{
      question: String,
      answer: String
    }],
    last_updated: { type: Date, default: Date.now }







    



  },
  { timestamps: true }
);

cardSchema.index({ slug: 1 });
cardSchema.index({ category: 1 });
cardSchema.index({ title: "text" });

cardSchema.pre("save", async function (next) {
  if (this.isModified("title") || (!this.slug && this.title)) {
    const base = generateSlug(this.title) || "untitled";
    this.slug = await makeSlugUnique(mongoose.model("Card"), base, this._id);
  }
  next();
});

const Card = mongoose.model("Card", cardSchema);
export default Card;
