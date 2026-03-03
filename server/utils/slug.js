/**
 * Generate SEO-friendly slug from title
 * - Lowercase
 * - Hyphen separated
 * - Alphanumeric and hyphens only
 * @param {string} title
 * @returns {string}
 */
export function generateSlug(title) {
  if (!title || typeof title !== "string") return "";
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "") || "untitled";
}

/**
 * Make slug unique for a model by appending -2, -3, etc. if needed
 * @param {import('mongoose').Model} Model - Mongoose model
 * @param {string} slug - Base slug
 * @param {string} [excludeId] - Document ID to exclude (for updates)
 * @returns {Promise<string>} Unique slug
 */
export async function makeSlugUnique(Model, slug, excludeId = null) {
  const query = { slug };
  if (excludeId) query._id = { $ne: excludeId };
  const exists = await Model.findOne(query);
  if (!exists) return slug;
  let suffix = 2;
  while (true) {
    const candidate = `${slug}-${suffix}`;
    const q = { slug: candidate };
    if (excludeId) q._id = { $ne: excludeId };
    if (!(await Model.findOne(q))) return candidate;
    suffix++;
  }
}
