import mongoose from "mongoose";

const subscriberSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String },
    isActive: { type: Boolean, default: true },
    source: { type: String, default: "website" },
  },
  { timestamps: true }
);

export default mongoose.model("Subscriber", subscriberSchema);
