import mongoose from "mongoose";

const bankSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  logo: { type: String },
  website: { type: String },
  greatcards_id: { type: Number, unique: true, sparse: true },
});

export default mongoose.model("Bank", bankSchema);
