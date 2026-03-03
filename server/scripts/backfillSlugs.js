/**
 * Backfill slug for existing documents that don't have one.
 * Run: node server/scripts/backfillSlugs.js
 * Requires: MONGO_URI in .env
 */
import dotenv from "dotenv";
import mongoose from "mongoose";
import Card from "../models/Card.js";
import Post from "../models/Post.js";
import News from "../models/News.js";
import Category from "../models/Category.js";
import { generateSlug, makeSlugUnique } from "../utils/slug.js";

dotenv.config();

async function backfillModel(Model, nameField = "title") {
  const name = Model.modelName;
  const docs = await Model.find({ $or: [{ slug: null }, { slug: "" }, { slug: { $exists: false } }] });
  console.log(`\n${name}: ${docs.length} documents need slug backfill`);
  for (const doc of docs) {
    const base = generateSlug(doc[nameField] || doc.name || "untitled");
    doc.slug = await makeSlugUnique(Model, base, doc._id);
    await doc.save();
    console.log(`  ✓ ${doc[nameField] || doc.name} → ${doc.slug}`);
  }
}

async function run() {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGO_URI required");
    process.exit(1);
  }
  await mongoose.connect(uri);
  console.log("Connected to MongoDB");

  await backfillModel(Category, "name");
  await backfillModel(Card);
  await backfillModel(Post);
  await backfillModel(News);

  console.log("\n✅ Slug backfill complete");
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
