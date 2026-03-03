import multer from "multer";
import { processImage } from "../utils/imageProcessor.js";
import cloudinary from "../config/cloudinary.js";

const uploadMemory = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only jpg, png, webp allowed"));
  },
}).single("image");

export const sharpUpload = (req, res, next) => {
  uploadMemory(req, res, async (err) => {
    if (err) return next(err);
    if (!req.file?.buffer) return next();
    try {
      const processed = await processImage(req.file.buffer);
      const folder = process.env.CLOUDINARY_FOLDER || "cardspy";
      const dataUri = `data:image/webp;base64,${processed.toString("base64")}`;
      const result = await cloudinary.uploader.upload(dataUri, { folder, format: "webp" });
      req.file.path = result.secure_url;
      next();
    } catch (err) {
      next(err);
    }
  });
};
