import * as XLSX from "xlsx";
import Card from "../models/Card.js";
import Category from "../models/Category.js";
import { generateSlug, makeSlugUnique } from "../utils/slug.js";

const parseArray = (v) => {
  if (!v) return [];
  if (Array.isArray(v)) return v;
  if (typeof v === "string") return v.split(/[,;|\n]/).map((s) => s.trim()).filter(Boolean);
  return [];
};

export const importCards = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Excel file required" });

    const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet);

    const results = { success: [], failed: [] };

    for (let i = 0; i < rows.length && i < 100; i++) {
      const row = rows[i];
      try {
        const title = row.title || row.Title || row["Card Name"] || row.name;
        if (!title || !String(title).trim()) {
          results.failed.push({ row: i + 2, reason: "Title required", data: row });
          continue;
        }

        let categoryId = null;
        const catName = row.category || row.Category || row["Category Name"];
        if (catName && String(catName).trim()) {
          let cat = await Category.findOne({ $or: [{ name: { $regex: new RegExp(`^${String(catName).trim}$`, "i") } }, { slug: generateSlug(catName) }] });
          if (!cat) {
            cat = await Category.create({
              name: String(catName).trim(),
              slug: await makeSlugUnique(Category, generateSlug(catName)),
            });
          }
          categoryId = cat._id;
        }

        const image = row.image || row.Image || row["Image URL"] || row.imageUrl || "";

        const cardData = {
          title: String(title).trim(),
          bank: row.bank || row.Bank || "",
          category: categoryId,
          fees: row.fees || row.Fees || "",
          applyLink: row.applyLink || row["Apply Link"] || row.apply_link || "",
          description: row.description || row.Description || "",
          interestRate: row.interestRate || row["Interest Rate"] || "",
          isFeatured: row.isFeatured === true || row.isFeatured === "true" || row.isFeatured === "yes" || row.isFeatured === 1,
          order: parseInt(row.order, 10) || 0,
          rewards: parseArray(row.rewards || row.Rewards),
          benefits: parseArray(row.benefits || row.Benefits),
          offers: parseArray(row.offers || row.Offers),
        };

        if (image && (image.startsWith("http") || image.startsWith("//"))) {
          cardData.image = image;
        }

        const card = await Card.create(cardData);
        results.success.push({ row: i + 2, id: card._id, slug: card.slug, title: card.title });
      } catch (err) {
        results.failed.push({ row: i + 2, reason: err.message || "Unknown error", data: row });
      }
    }

    res.json({
      message: `Imported ${results.success.length} cards, ${results.failed.length} failed`,
      success: results.success.length,
      failed: results.failed.length,
      details: results,
    });
  } catch (err) {
    next(err);
  }
};
