import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getStats } from "../controllers/dashboardController.js";

import Affiliate from "../models/Affiliate.js";      // 🔥 MISSING!
import AffiliateClick from "../models/AffiliateClick.js";  // 🔥 MISSING!
import Lead from "../models/Lead.js";   

const router = express.Router();
router.get("/stats", protect, getStats);


router.get('/affiliate/:affiliateId', async (req, res) => {
  try {
    const affiliate = await Affiliate.findOne({ affiliateId: req.params.affiliateId })
      .select('name status clicks leads totalEarnings');
    
    if (!affiliate) {
      return res.status(404).json({ message: 'Affiliate not found' });
    }

    const clicks = await AffiliateClick.find({ 
      affiliate: affiliate._id 
    }).countDocuments();
    
    const leads = await Lead.find({ 
      affiliate: affiliate._id,
      status: 'approved'
    }).countDocuments();

    res.json({
      name: affiliate.name,
      clicks: clicks,
      leads: leads,
      earnings: clicks * 9, // ₹9/click avg
      status: affiliate.status
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



export default router;
