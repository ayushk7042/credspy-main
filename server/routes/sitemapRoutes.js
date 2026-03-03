import express from "express";
import {
  sitemapMain,
  sitemapCards,
  sitemapBlogs,
  sitemapNews,
  sitemapCategories,
  robotsTxt,
} from "../controllers/sitemapController.js";

const router = express.Router();
router.get("/", sitemapMain);
router.get("/main", sitemapMain);
router.get("/cards", sitemapCards);
router.get("/blogs", sitemapBlogs);
router.get("/news", sitemapNews);
router.get("/categories", sitemapCategories);

export { robotsTxt };
export default router;
