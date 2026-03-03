import Redirect from "../models/Redirect.js";

export const listRedirects = async (req, res, next) => {
  try {
    const redirects = await Redirect.find().sort({ createdAt: -1 }).lean();
    res.json(redirects);
  } catch (err) {
    next(err);
  }
};

export const createRedirect = async (req, res, next) => {
  try {
    const { fromPath, toPath, statusCode = 301 } = req.body;
    if (!fromPath || !toPath) {
      return res.status(400).json({ message: "fromPath and toPath required" });
    }
    const normalizedFrom = fromPath.startsWith("/") ? fromPath : `/${fromPath}`;
    const redirect = await Redirect.findOneAndUpdate(
      { fromPath: normalizedFrom },
      { toPath, statusCode: statusCode || 301, entityType: "manual" },
      { new: true, upsert: true }
    );
    res.status(201).json(redirect);
  } catch (err) {
    next(err);
  }
};

export const updateRedirect = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { fromPath, toPath, statusCode } = req.body;
    const update = {};
    if (fromPath != null) update.fromPath = fromPath.startsWith("/") ? fromPath : `/${fromPath}`;
    if (toPath != null) update.toPath = toPath;
    if (statusCode != null) update.statusCode = statusCode;
    const redirect = await Redirect.findByIdAndUpdate(id, update, { new: true });
    if (!redirect) return res.status(404).json({ message: "Redirect not found" });
    res.json(redirect);
  } catch (err) {
    next(err);
  }
};

export const deleteRedirect = async (req, res, next) => {
  try {
    const { id } = req.params;
    const redirect = await Redirect.findByIdAndDelete(id);
    if (!redirect) return res.status(404).json({ message: "Redirect not found" });
    res.json({ message: "Redirect deleted" });
  } catch (err) {
    next(err);
  }
};
