import Card from "../models/Card.js";
import Bank from "../models/Bank.js";
import Category from "../models/Category.js";
import News from "../models/News.js";
import Post from "../models/Post.js";
import Review from "../models/Review.js";
import Affiliate from "../models/Affiliate.js";
import Contact from "../models/Contact.js";
import Subscriber from "../models/Subscriber.js";
import AffiliateClick from "../models/AffiliateClick.js";

import Lead from "../models/Lead.js";  


export const getStats = async (req, res, next) => {
  try {
    const [
      cards,
      banks,
      categories,
      news,
      posts,
      reviews,
      affiliates,
      contacts,
      subscribers,
      unreadContacts,
      clicksToday,

leadsToday,          // 👈 YE ADD KARO
  totalLeads,           // 👈 YE ADD KARO

    ] = await Promise.all([
      Card.countDocuments(),
      Bank.countDocuments(),
      Category.countDocuments(),
      News.countDocuments(),
      Post.countDocuments(),
      Review.countDocuments(),
      Affiliate.countDocuments({ isActive: true }),
      Contact.countDocuments(),
      Subscriber.countDocuments({ isActive: true }),
      Contact.countDocuments({ isRead: false }),
      AffiliateClick.countDocuments({
        createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) },
      }),

Lead.countDocuments({                    // 👈 YE ADD KARO
    createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) }
  }),
  Lead.countDocuments()                    // 👈 YE ADD KARO


    ]);
    const recentCards = await Card.find().sort({ createdAt: -1 }).limit(5).select("title createdAt");
    const recentReviews = await Review.find().populate("card", "title").sort({ createdAt: -1 }).limit(5);
    const recentContacts = await Contact.find().sort({ createdAt: -1 }).limit(5);
    const clickStats = await AffiliateClick.aggregate([
      { $match: { createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } } },
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    res.json({
      counts: { cards, banks, categories, news, posts, reviews, affiliates, contacts, subscribers, unreadContacts, clicksToday,  leadsToday,      // 👈 YE ADD KARO
    totalLeads  },     // 👈 YE ADD KARO },
      recentCards,
      recentReviews,
      recentContacts,
      clickStats,
    });
  } catch (err) {
    next(err);
  }
};
