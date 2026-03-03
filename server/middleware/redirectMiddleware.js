import Redirect from "../models/Redirect.js";

export const checkRedirect = async (req, res, next) => {
  try {
    const path = req.path.replace(/^\/api/, "") || "/";
    const redirect = await Redirect.findOne({ fromPath: path });
    if (redirect) {
      return res.redirect(redirect.statusCode || 301, redirect.toPath);
    }
    next();
  } catch (err) {
    next(err);
  }
};

export const createRedirect = async (fromPath, toPath, entityType) => {
  await Redirect.findOneAndUpdate(
    { fromPath },
    { toPath, statusCode: 301, entityType },
    { upsert: true }
  );
};
