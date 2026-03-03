import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.token || (req.headers.authorization && req.headers.authorization.split(" ")[1]);
    if (!token) return res.status(401).json({ message: "Not authorized" });

    if (!process.env.JWT_SECRET) {
      const err = new Error("JWT_SECRET not configured");
      err.statusCode = 500;
      return next(err);
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id).select("-password");
    if (!admin) return res.status(401).json({ message: "Not authorized" });

    req.admin = admin;
    next();
  } catch (err) {
    next(err);
  }
};
