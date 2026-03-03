import AffiliateClick from "../models/AffiliateClick.js";
import Affiliate from "../models/Affiliate.js";  // 👈 YE LINE ADD

// export const trackClick = async (req, res, next) => {
//   try {
//     const { affiliateId, cardId } = req.body;
//     if (!affiliateId) return res.status(400).json({ message: "Affiliate ID required" });
//     const click = await AffiliateClick.create({
//       affiliate: affiliateId,
//       card: cardId || undefined,
//       ip: req.ip || req.connection?.remoteAddress,
//       userAgent: req.get("user-agent"),
//       referer: req.get("referer"),
//     });
//     res.status(201).json({ _id: click._id });
//   } catch (err) {
//     next(err);
//   }
// };


// export const trackClick = async (req, res, next) => {
//   try {
//     const { affiliateId, cardId } = req.body;
    
//     // 🔥 YE 4 LINES ADD KARO - affiliateId ko ObjectId find karo
//     if (!affiliateId) return res.status(400).json({ message: "Affiliate ID required" });
    
//     const affiliate = await Affiliate.findOne({ affiliateId }); // String se ObjectId
//     if (!affiliate) return res.status(400).json({ message: "Invalid affiliate" });
    
//     const click = await AffiliateClick.create({
//       affiliate: affiliate._id,  // ObjectId use karo
//       card: cardId || undefined,
//       ip: req.ip || req.connection?.remoteAddress,
//       userAgent: req.get("user-agent"),
//       referer: req.get("referer"),
//     });
    
//     // Affiliate clicks count +1
//     await Affiliate.findByIdAndUpdate(affiliate._id, { $inc: { clicks: 1 } });
    
//     res.status(201).json({ _id: click._id });
//   } catch (err) {
//     next(err);
//   }
// };




export const trackClick = async (req, res, next) => {
  try {
    const { affiliateId, cardId } = req.body;
    
    if (!affiliateId) {
      // No affiliate = anonymous click (still track)
      const click = await AffiliateClick.create({
        affiliate: null,
        card: cardId || undefined,
        ip: req.ip || req.connection?.remoteAddress,
        userAgent: req.get("user-agent"),
        referer: req.get("referer"),
      });
      return res.status(201).json({ _id: click._id });
    }
    
    // 🔥 FIND AFFILIATE BY STRING ID
    const affiliate = await Affiliate.findOne({ affiliateId });
    if (!affiliate) {
      return res.status(400).json({ message: "Invalid affiliate" });
    }
    
    const click = await AffiliateClick.create({
      affiliate: affiliate._id,  // ObjectId properly set
      card: cardId || undefined,
      ip: req.ip || req.connection?.remoteAddress,
      userAgent: req.get("user-agent"),
      referer: req.get("referer"),
    });
    
    // Update affiliate clicks counter
    await Affiliate.findByIdAndUpdate(affiliate._id, { 
      $inc: { clicks: 1 } 
    });
    
    console.log(`✅ CLICK TRACKED: ${affiliate.name} (${affiliateId})`);
    res.status(201).json({ _id: click._id });
  } catch (err) {
    console.error('TrackClick error:', err);
    next(err);
  }
};




export const getClicks = async (req, res, next) => {
  try {
    const { affiliateId, startDate, endDate } = req.query;
    let query = {};
    if (affiliateId) query.affiliate = affiliateId;
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }
    const clicks = await AffiliateClick.find(query)
      .populate("affiliate", "name company")
      .populate("card", "title")
      .sort({ createdAt: -1 })
      .limit(500);
    res.json(clicks);
  } catch (err) {
    next(err);
  }
};



// export const getClickStats = async (req, res, next) => {
//   try {
//     const { affiliateId, days = 30 } = req.query;
//     const start = new Date();
//     start.setDate(start.getDate() - Number(days));
//     let match = { createdAt: { $gte: start } };
//     if (affiliateId) match.affiliate = affiliateId;
//     const stats = await AffiliateClick.aggregate([
//       { $match: match },
//       { $group: { _id: "$affiliate", count: { $sum: 1 } } },
//       { $lookup: { from: "affiliates", localField: "_id", foreignField: "_id", as: "affiliate" } },
//       { $unwind: "$affiliate" },
//       { $project: { name: "$affiliate.name", company: "$affiliate.company", count: 1 } },
//     ]);
//     res.json(stats);
//   } catch (err) {
//     next(err);
//   }
// };



export const getClickStats = async (req, res, next) => {
  try {
    const { affiliateId, days = 30 } = req.query;
    const start = new Date();
    start.setDate(start.getDate() - Number(days));
    
    let match = { 
      createdAt: { $gte: start },
      affiliate: { $ne: null }  // 🔥 Only affiliate clicks (not anonymous)
    };
    
    if (affiliateId) {
      const affiliate = await Affiliate.findOne({ affiliateId });
      if (affiliate) match.affiliate = affiliate._id;
    }
    
    const stats = await AffiliateClick.aggregate([
      { $match: match },
      { 
        $group: { 
          _id: "$affiliate", 
          count: { $sum: 1 } 
        } 
      },
      {
        $lookup: {
          from: "affiliates",
          localField: "_id",
          foreignField: "_id",
          as: "affiliate"
        }
      },
      { $unwind: { path: "$affiliate", preserveNullAndEmptyArrays: false } },
      {
        $project: {
          name: "$affiliate.name",
          company: "$affiliate.company",
          affiliateId: "$affiliate.affiliateId",
          count: 1
        }
      },
      { $sort: { count: -1 } }
    ]);
    
    console.log('🔍 Stats generated:', stats.length);
    res.json(stats);
  } catch (err) {
    console.error('Stats error:', err);
    next(err);
  }
};
