import sharp from "sharp";

const MAX_WIDTH = 800;
const QUALITY = 80;

/**
 * Process image buffer: resize, compress, convert to WebP
 * @param {Buffer} buffer
 * @returns {Promise<Buffer>}
 */
export async function processImage(buffer) {
  if (!buffer || !Buffer.isBuffer(buffer)) return buffer;
  try {
    return await sharp(buffer)
      .resize(MAX_WIDTH, null, { withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toBuffer();
  } catch (err) {
    return buffer;
  }
}
