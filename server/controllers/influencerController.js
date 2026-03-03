// controllers/influencerController.js - NEW FILE
import Influencer from '../models/Influencer.js';
import Lead from '../models/Lead.js';
import Coupon from '../models/Coupon.js'; // New model below

// 1. Create Influencer (Admin)
// export const createInfluencer = async (req, res) => {
//   try {
//     const influencer = new Influencer(req.body);
//     await influencer.save();
    
//     res.json({
//       success: true,
//       influencer,
//       shareLink: influencer.trackingLink,
//       couponCode: generateCoupon(influencer)
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };


export const createInfluencer = async (req, res) => {
  try {
    console.log('📥 BODY:', req.body);
    
    const { name, username } = req.body;
    if (!name || !username) {
      return res.status(400).json({ error: 'Name & username required' });
    }
    
    const influencer = new Influencer({
      name: name.trim(),
      username: username.trim().toLowerCase(),
      email: req.body.email || '',
      instagram: req.body.instagram || '',
      followers: parseInt(req.body.followers) || 0,
      commissionRate: parseFloat(req.body.commissionRate) || 10
    });
    
    await influencer.save();
    console.log('✅ SAVED:', influencer.influencerId);
    
    res.json({
      success: true,
      influencer,
      trackingLink: influencer.trackingLink
    });
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    res.status(500).json({ error: error.message });
  }
};




// 2. Influencer Dashboard
export const getInfluencerDashboard = async (req, res) => {
  try {
    const influencer = await Influencer.findById(req.params.id)
      .populate('coupons')
      .lean();
    
    if (!influencer || influencer.status !== 'active') {
      return res.status(404).json({ error: 'Influencer not found' });
    }
    
    // Recent leads
    const recentLeads = await Lead.find({ influencerId: influencer._id })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();
    
    res.json({
      influencer,
      stats: {
        conversionRate: ((influencer.conversions / influencer.leads) * 100 || 0).toFixed(1) + '%',
        earnings: influencer.revenue * (influencer.commissionRate / 100)
      },
      recentLeads,
      coupons: influencer.coupons
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. Track Influencer Click
export const trackInfluencerClick = async (req, res) => {
  try {
    const { influencerId } = req.query;
    
    const influencer = await Influencer.findOne({ influencerId });
    if (influencer) {
      influencer.clicks += 1;
      await influencer.save();
      
      // Set cookie for attribution (30 days)
      res.cookie('inf_id', influencerId, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true
      });
    }
    
    res.redirect(req.query.redirect || '/');
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. Coupon Validation + Attribution
export const validateCoupon = async (req, res) => {
  try {
    const { code } = req.body;
    const cookieInf = req.cookies.inf_id;
    
    const coupon = await Coupon.findOne({ 
      code: code.toUpperCase(),
      usedCount: { $lt: { $expr: '$maxUses' } },
      expiry: { $gt: new Date() }
    });
    
    if (!coupon) {
      return res.json({ valid: false, message: 'Invalid/expired coupon' });
    }
    
    // Track influencer if from cookie
    if (cookieInf) {
      const influencer = await Influencer.findOne({ influencerId: cookieInf });
      if (influencer) {
        influencer.conversions += 1;
        await influencer.save();
      }
    }
    
    res.json({
      valid: true,
      discount: coupon.discount,
      message: `₹${coupon.discount}% OFF applied!`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 5. Generate Coupon for Influencer
function generateCoupon(influencer) {
  const code = `${influencer.username.slice(0,3).toUpperCase()}${Math.random().toString(36).slice(-4).toUpperCase()}`;
  
  const coupon = new Coupon({
    code,
    discount: 10, // 10% off
    maxUses: 100,
    expiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    influencerId: influencer._id
  });
  
  coupon.save();
  return code;
}

// 6. Admin: List All Influencers
export const getAllInfluencers = async (req, res) => {
  const influencers = await Influencer.find()
    .sort({ revenue: -1 })
    .limit(50);
  
  res.json(influencers);
};



// 7. Public Registration (PENDING status)
export const registerInfluencer = async (req, res) => {
  try {
    const { name, username, email, instagram, followers, phone } = req.body;
    
    const influencer = new Influencer({
      name, username: username.toLowerCase(),
      email, instagram, followers: parseInt(followers),
      phone, status: 'pending' // Admin approval needed
    });
    
    await influencer.save();
    
    // Email admin notification (implement later)
    console.log(`📧 NEW INFLUENCER APPLICATION: ${name} (@${username})`);
    
    res.json({ 
      success: true, 
      message: 'Application submitted! Admin will review within 24 hours.' 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 8. Admin: Get Pending Influencers
export const getPendingInfluencers = async (req, res) => {
  const pending = await Influencer.find({ status: 'pending' })
    .sort({ createdAt: -1 })
    .lean();
  res.json(pending);
};

// 9. Admin: Approve Influencer
export const approveInfluencer = async (req, res) => {
  const influencer = await Influencer.findByIdAndUpdate(
    req.params.id,
    { status: 'active' },
    { new: true }
  );
  
  if (!influencer) return res.status(404).json({ error: 'Not found' });
  
  res.json({ success: true, influencer });
};
