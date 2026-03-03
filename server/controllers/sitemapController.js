import Card from "../models/Card.js";
import Post from "../models/Post.js";
import News from "../models/News.js";
import Category from "../models/Category.js";
import SeoMeta from "../models/SeoMeta.js";
import Settings from "../models/Settings.js";

function getBaseUrl() {
  return process.env.SITE_URL || process.env.CLIENT_URL || "https://credspy.com";
}

function xmlEscape(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function getSeoMeta(entityType, entityId) {
  const meta = await SeoMeta.findOne({ entityType, entityId });
  return meta ? meta : {};
}

export const sitemapIndex = async (req, res, next) => {
  try {
    const BASE = getBaseUrl();
    res.set("Content-Type", "application/xml");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE}/api/sitemap/main</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE}/api/sitemap/cards</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE}/api/sitemap/blogs</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE}/api/sitemap/news</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE}/api/sitemap/categories</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
  </sitemap>
</sitemapindex>`;
    res.send(xml);
  } catch (err) {
    next(err);
  }
};

export const sitemapMain = async (req, res, next) => {
  try {
    const BASE = getBaseUrl();
    const urls = [
      { loc: BASE, changefreq: "daily", priority: 1 },
      { loc: `${BASE}/cards`, changefreq: "daily", priority: 0.9 },
      { loc: `${BASE}/blog`, changefreq: "daily", priority: 0.9 },
      { loc: `${BASE}/news`, changefreq: "daily", priority: 0.9 },
      { loc: `${BASE}/compare`, changefreq: "weekly", priority: 0.8 },
      { loc: `${BASE}/banks`, changefreq: "weekly", priority: 0.8 },
      { loc: `${BASE}/about`, changefreq: "monthly", priority: 0.5 },
      { loc: `${BASE}/contact`, changefreq: "monthly", priority: 0.5 },
    ];
    const entries = urls
      .map(
        (u) => `  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
  </url>`
      )
      .join("\n");
    res.set("Content-Type", "application/xml");
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`);
  } catch (err) {
    next(err);
  }
};

export const sitemapCards = async (req, res, next) => {
  try {
    const BASE = getBaseUrl();
    const cards = await Card.find().select("slug updatedAt _id").lean();
    const metaMap = {};
    const metas = await SeoMeta.find({ entityType: "card", entityId: { $in: cards.map((c) => c._id) } }).lean();
    metas.forEach((m) => { metaMap[m.entityId.toString()] = m; });
    const entries = cards
      .map((c) => {
        const slug = c.slug || c._id;
        const seo = metaMap[c._id.toString()] || {};
        const changefreq = seo.sitemapChangefreq || "weekly";
        const priority = seo.sitemapPriority ?? 0.8;
        return `  <url>
    <loc>${xmlEscape(`${BASE}/cards/${slug}`)}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    <lastmod>${(c.updatedAt || new Date()).toISOString().split("T")[0]}</lastmod>
  </url>`;
      })
      .join("\n");
    res.set("Content-Type", "application/xml");
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`);
  } catch (err) {
    next(err);
  }
};

export const sitemapBlogs = async (req, res, next) => {
  try {
    const BASE = getBaseUrl();
    const posts = await Post.find().select("slug updatedAt _id").lean();
    const metaMap = {};
    const metas = await SeoMeta.find({ entityType: "post", entityId: { $in: posts.map((p) => p._id) } }).lean();
    metas.forEach((m) => { metaMap[m.entityId.toString()] = m; });
    const entries = posts
      .map((p) => {
        const slug = p.slug || p._id;
        const seo = metaMap[p._id.toString()] || {};
        const changefreq = seo.sitemapChangefreq || "weekly";
        const priority = seo.sitemapPriority ?? 0.8;
        return `  <url>
    <loc>${xmlEscape(`${BASE}/blog/${slug}`)}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    <lastmod>${(p.updatedAt || new Date()).toISOString().split("T")[0]}</lastmod>
  </url>`;
      })
      .join("\n");
    res.set("Content-Type", "application/xml");
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`);
  } catch (err) {
    next(err);
  }
};

export const sitemapNews = async (req, res, next) => {
  try {
    const BASE = getBaseUrl();
    const news = await News.find().select("slug updatedAt _id").lean();
    const metaMap = {};
    const metas = await SeoMeta.find({ entityType: "news", entityId: { $in: news.map((n) => n._id) } }).lean();
    metas.forEach((m) => { metaMap[m.entityId.toString()] = m; });
    const entries = news
      .map((n) => {
        const slug = n.slug || n._id;
        const seo = metaMap[n._id.toString()] || {};
        const changefreq = seo.sitemapChangefreq || "weekly";
        const priority = seo.sitemapPriority ?? 0.8;
        return `  <url>
    <loc>${xmlEscape(`${BASE}/news/${slug}`)}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    <lastmod>${(n.updatedAt || new Date()).toISOString().split("T")[0]}</lastmod>
  </url>`;
      })
      .join("\n");
    res.set("Content-Type", "application/xml");
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`);
  } catch (err) {
    next(err);
  }
};

export const sitemapCategories = async (req, res, next) => {
  try {
    const BASE = getBaseUrl();
    const categories = await Category.find().select("slug updatedAt _id").lean();
    const metaMap = {};
    const metas = await SeoMeta.find({ entityType: "category", entityId: { $in: categories.map((c) => c._id) } }).lean();
    metas.forEach((m) => { metaMap[m.entityId.toString()] = m; });
    const entries = categories
      .map((c) => {
        const slug = c.slug || c._id;
        const seo = metaMap[c._id.toString()] || {};
        const changefreq = seo.sitemapChangefreq || "weekly";
        const priority = seo.sitemapPriority ?? 0.7;
        return `  <url>
    <loc>${xmlEscape(`${BASE}/cards?category=${c._id}`)}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    <lastmod>${(c.updatedAt || new Date()).toISOString().split("T")[0]}</lastmod>
  </url>`;
      })
      .join("\n");
    res.set("Content-Type", "application/xml");
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`);
  } catch (err) {
    next(err);
  }
};

export const robotsTxt = async (req, res, next) => {
  try {
    const BASE = getBaseUrl();
    const defaultRobots = `User-agent: *
Allow: /

Sitemap: ${BASE}/api/sitemap.xml`;
    let custom = defaultRobots;
    try {
      const s = await Settings.findOne({ key: "robotsTxt" });
      if (s && s.value && typeof s.value === "string" && s.value.trim()) {
        custom = s.value.trim();
        if (!custom.includes("Sitemap:")) {
          custom += `\n\nSitemap: ${BASE}/api/sitemap.xml`;
        }
      }
    } catch (e) { /* use default */ }
    res.set("Content-Type", "text/plain");
    res.send(custom);
  } catch (err) {
    next(err);
  }
};
