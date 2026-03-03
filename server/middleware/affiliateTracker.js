



// import Affiliate from "../models/Affiliate.js";
// import AffiliateClick from "../models/AffiliateClick.js";

// export const trackAffiliate = async (req, res, next) => {
//   const affiliateId = req.query.aff || req.cookies.aff_id;
  
//   if (affiliateId) {
//     try {
//       // Affiliate find karo
//       const affiliate = await Affiliate.findOne({ affiliateId });
//       if (affiliate && affiliate.status === 'approved') {
//         // AUTO CLICK TRACK KARO
//         await AffiliateClick.create({
//           affiliate: affiliate._id,
//           card: req.query.cardId ? req.query.cardId : undefined,
//           ip: req.ip,
//           userAgent: req.get("user-agent"),
//           referer: req.get("referer"),
//           query: req.query
//         });
        
//         // Affiliate clicks +1
//         await Affiliate.findByIdAndUpdate(affiliate._id, { $inc: { clicks: 1 } });
        
//         // Cookie set (30 days)
//         res.cookie('aff_id', affiliateId, { 
//           maxAge: 30 * 24 * 60 * 60 * 1000, 
//           httpOnly: true 
//         });
        
//         console.log(`✅ CLICK TRACKED: ${affiliate.name} (${affiliateId}) → ${req.path}`);
//       }
//     } catch (err) {
//       console.error('Tracking error:', err);
//     }
//   }
  
//   next();
// };



// middleware/affiliateTracker.js - YE FILE Banao
import Affiliate from '../models/Affiliate.js';

export const trackAffiliate = async (req, res, next) => {
  try {


 // Influencer tracking first
    const infId = req.query.inf;
    if (infId) {
      const influencer = await Influencer.findOne({ influencerId: infId });
      if (influencer) {
        influencer.clicks += 1;
        await influencer.save();
        res.cookie('inf_id', infId, { maxAge: 30 * 24 * 60 * 60 * 1000 });
        req.tracking = { type: 'influencer', id: influencer._id };
      }
    }


    // URL se affiliateId nikalo: credspy.in/?aff=ABC123
    const affiliateId = req.query.aff;
    
    if (!affiliateId) {
      // Cookie check karo (returning visitor)
      const cookieAff = req.cookies.aff_id;
      if (cookieAff) {
        req.affiliateId = cookieAff;
      }
      return next();
    }

    // Affiliate exist + active?
    const affiliate = await Affiliate.findOne({ 
      affiliateId, 
      isActive: true 
    });

    if (affiliate) {
      // 1. CLICK COUNT +1
      await Affiliate.findOneAndUpdate(
        { _id: affiliate._id },
        { $inc: { clicks: 1 } }
      );

      // 2. Cookie set (30 days)
      res.cookie('aff_id', affiliateId, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production'
      });

      req.affiliateId = affiliateId;
      console.log(`🔥 CLICK: ${affiliate.company || affiliate.name} (${affiliateId})`);
    }

    next();
  } catch (error) {
    console.error('Affiliate tracking error:', error);
    next();
  }
};
