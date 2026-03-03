import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import compression from "compression";
import cardRoutes from "./routes/cardRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import bankRoutes from "./routes/bankRoutes.js";
import connectDB from "./config/db.js";
import postRoutes from "./routes/postRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import newsRoutes from "./routes/newsRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import affiliateRoutes from "./routes/affiliateRoutes.js";
import adRoutes from "./routes/adRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import affiliateClickRoutes from "./routes/affiliateClickRoutes.js";
import subscriberRoutes from "./routes/subscriberRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import faqRoutes from "./routes/faqRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import proxyRoutes from "./routes/proxy.js";
import bulkImportRoutes from "./routes/bulkImportRoutes.js";
import sitemapRoutes, { robotsTxt } from "./routes/sitemapRoutes.js";
import seoRoutes from "./routes/seoRoutes.js";
import redirectRoutes from "./routes/redirectRoutes.js";
import { sitemapIndex } from "./controllers/sitemapController.js";
import { trackAffiliate } from "./middleware/affiliateTracker.js";

import leadRoutes from './routes/leadRoutes.js';
import influencerRoutes from './routes/influencerRoutes.js';

// Initialize Cron Jobs
import "./cron/dailySync.js";

dotenv.config();
connectDB();

const app = express();
app.use(compression());
app.use(helmet({ contentSecurityPolicy: process.env.NODE_ENV === "production" ? undefined : false }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: { message: "Too many requests" },
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());


app.use("/", trackAffiliate);

// 👇 ADD THIS BLOCK HERE
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// Allow multiple frontend origins - dev + production
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://www.credspy.com",
  "https://credspy.com",
  "https://admin.credspy.com",
  "http://localhost:5174",
]
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else if (process.env.NODE_ENV === "development") {
        callback(null, true); // Allow all in dev
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

app.get("/", (req, res) => res.send("Card Spy API Running ✅"));

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/banks", bankRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cards", trackAffiliate, cardRoutes);




app.use("/api/proxy", proxyRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/affiliates", affiliateRoutes);
app.use("/api/ads", adRoutes);
//app.use("/api/proxy", proxyRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/clicks", affiliateClickRoutes);
app.use("/api/subscribers", subscriberRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/bulk-import", bulkImportRoutes);
app.use("/api/sitemap", sitemapRoutes);
app.get("/api/sitemap.xml", sitemapIndex);
app.get("/api/robots.txt", robotsTxt);
app.use("/api/seo", seoRoutes);
app.use("/api/redirects", redirectRoutes);

app.use('/api/leads', trackAffiliate, leadRoutes);
app.use('/api/influencer', influencerRoutes);

// Middleware for errors
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));





// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import morgan from "morgan";
// import cookieParser from "cookie-parser";
// import cardRoutes from "./routes/cardRoutes.js";
// import categoryRoutes from "./routes/categoryRoutes.js";
// import bankRoutes from "./routes/bankRoutes.js";
// import connectDB from "./config/db.js";
// import postRoutes from "./routes/postRoutes.js";
// import authRoutes from "./routes/authRoutes.js";
// import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
// import newsRoutes from "./routes/newsRoutes.js";
// import reviewRoutes from "./routes/reviewRoutes.js"; 

// dotenv.config();
// connectDB();

// const app = express();

// app.use(express.json());
// app.use(cookieParser());

// // ✅ Fix: allow multiple frontend origins safely
// const allowedOrigins = [
//   process.env.CLIENT_URL,          // from .env if set
//   //  "http://localhost:5173",         // default Vite port
//   // "http://localhost:5174",         // alternate frontend port
//   // "http://127.0.0.1:5173",         // in case browser uses 127.0.0.1
//   // "http://127.0.0.1:5174"

//   "https://www.credspy.com",            // optional www
//   "https://admin.credspy.com",          // backend admin domain
//   "http://localhost:5173",              // local dev
//   "http://127.0.0.1:5173"
// ].filter(Boolean);

// app.use(cors({
//   origin: (origin, callback) => {
//     if (!origin || allowedOrigins.includes(origin)) {
//       callback(null, true);
//     } else {
//       console.warn("❌ Blocked by CORS:", origin);
//       callback(new Error("Not allowed by CORS"));
//     }
//   },
//   credentials: true,
// }));

// app.use(morgan("dev"));

// app.get("/", (req, res) => res.send("Card Spy API Running ✅"));

// app.use("/api/auth", authRoutes);
// app.use("/api/posts", postRoutes);
// app.use("/api/banks", bankRoutes);
// app.use("/api/categories", categoryRoutes);
// app.use("/api/cards", cardRoutes);

// app.use("/api/news", newsRoutes);
// app.use("/api/reviews", reviewRoutes);
// // Middleware for errors
// app.use(notFound);
// app.use(errorHandler);

// const PORT = process.env.PORT || 80;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));




