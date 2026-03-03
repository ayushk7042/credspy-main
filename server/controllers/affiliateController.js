import Affiliate from "../models/Affiliate.js";
import DSA from "../models/DSASchema.js"; 
import crypto from 'crypto';

// 👇 1. PUBLIC REGISTER (Frontend page)
export const registerAffiliate = async (req, res) => {
  try {
    const { name, email, phone, company, website } = req.body;
    
    // Generate unique IDs
    const affiliateId = `${name.toLowerCase().replace(/\s+/g, '')}${Math.random().toString(36).slice(-4)}`;
    const referralCode = name.slice(0,3).toUpperCase() + Math.random().toString(36).slice(-3).toUpperCase();
    
    const affiliate = await Affiliate.create({
      name, email, phone, company, website,
      affiliateId, referralCode,
      status: 'pending'  // Admin approval needed
    });
    
  await sendPendingEmail(affiliate.email, affiliate);


    res.json({ 
      success: true, 
      message: 'Application submitted! Admin will approve in 24hrs',
      affiliateId: affiliate.affiliateId,
      referralCode: affiliate.referralCode
    });


    


  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};




// 👇 2. ADMIN: Get all affiliates with stats
// export const getAffiliatesAdmin = async (req, res) => {
//   try {
//     const affiliates = await Affiliate.find()
//       .sort({ createdAt: -1 })
//       .lean();
//     res.json(affiliates);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


// getAffiliatesAdmin update karo:
export const getAffiliatesAdmin = async (req, res) => {
  try {
    const affiliates = await Affiliate.find()
      .populate('dsaId', 'name company leadsCount')
      .sort({ createdAt: -1 })
      .lean();
    
    // Calculate stats if missing
    for (let aff of affiliates) {
      aff.clicks = aff.clicks || 0;
      aff.leads = aff.leads || 0;
      aff.totalEarnings = aff.totalEarnings || 0;
    }
    
    res.json(affiliates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 👇 3. ADMIN: Approve affiliate
// export const approveAffiliate = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const affiliate = await Affiliate.findByIdAndUpdate(id, {
//       status: 'approved',
//       isActive: true
//     }, { new: true });
    
//     res.json({ 
//       success: true, 
//       message: `${affiliate.name} approved! Share these links:`,
//       links: {
//         main: `https://credspy.in/?aff=${affiliate.affiliateId}`,
//         sbi: `https://credspy.in/cards/sbi-elite?aff=${affiliate.affiliateId}`
//       }
//     });
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };

// export const approveAffiliate = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const affiliate = await Affiliate.findByIdAndUpdate(id, {
//       status: 'approved',
//       isActive: true
//     }, { new: true });
    

// // 👇 PENDING STATUS EMAIL
// const sendPendingEmail = async (email, affiliate) => {
//   const nodemailer = require('nodemailer');
  
//   const transporter = nodemailer.createTransporter({
//     service: 'gmail',
//     auth: {
//       user: process.env.EMAIL_USER || 'your-email@gmail.com',
//       pass: process.env.EMAIL_PASS || 'your-app-password'
//     }
//   });

//   const mailOptions = {
//     from: 'no-reply@credspy.in',
//     to: email,
//     subject: '📋 CredSpy Affiliate - Under Review (24hrs)',
//     html: `
//       <h2>Hi ${affiliate.name}!</h2>
//       <p>Thanks for applying! Your account is under review.</p>
//       <p>✅ Admin will approve within <strong>24 hours</strong></p>
//       <p>🔔 You'll get another email with your tracking links!</p>
//       <p>Stay tuned 🚀</p>
//     `
//   };

//   await transporter.sendMail(mailOptions);
//   console.log(`📧 Pending email sent to ${email}`);
// };



//     // 🔥 APPROVAL EMAIL BHEJO (YE 2 LINES ADD)
//     await sendApprovalEmail(affiliate.email, affiliate);
    
//     res.json({ 
//       success: true, 
//       message: `${affiliate.name} approved! Links ready:`,
//       links: {
//         main: `https://credspy.in/?aff=${affiliate.affiliateId}`,
//         sbi: `https://credspy.in/cards/sbi-elite?aff=${affiliate.affiliateId}`
//       }
//     });
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };



// approveAffiliate bhi **FULL REPLACE** karo - email functions bahar nikalo:
export const approveAffiliate = async (req, res) => {
  try {
    const { id } = req.params;
    const affiliate = await Affiliate.findByIdAndUpdate(id, {
      status: 'approved',
      isActive: true
    }, { new: true });
    
    if (!affiliate) {
      return res.status(404).json({ error: 'Affiliate not found' });
    }

    console.log(`✅ ${affiliate.name} approved!`);
    
    res.json({ 
      success: true, 
      message: `${affiliate.name} approved successfully!`,
      links: {
        main: `https://credspy.in/?aff=${affiliate.affiliateId}`,
        sbi: `https://credspy.in/cards/sbi-elite?aff=${affiliate.affiliateId}`
      }
    });
  } catch (error) {
    console.error('❌ Approve error:', error);
    res.status(400).json({ error: error.message });
  }
};



// 👇 EMAIL FUNCTION
const sendApprovalEmail = async (email, affiliate) => {
  const nodemailer = require('nodemailer');
  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'your-email@gmail.com', // .env se lo
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: 'no-reply@credspy.in',
    to: email,
    subject: '✅ CredSpy Affiliate Approved! Start Earning ₹900/Lead',
    html: `
      <h1>🎉 Welcome ${affiliate.name}!</h1>
      <p>Your affiliate account is <strong>APPROVED</strong>!</p>
      
      <h2>🚀 Your Tracking Links:</h2>
      <div style="background:#1f2937; padding:20px; border-radius:12px; margin:20px 0;">
        <strong>Main:</strong> credspy.in/?aff=${affiliate.affiliateId}<br/>
        <strong>SBI Elite:</strong> credspy.in/cards/sbi-elite?aff=${affiliate.affiliateId}
      </div>
      
      <h3>💰 Commission:</h3>
      <ul>
        <li>₹500 per form fill</li>
        <li>₹400 approval bonus</li>
        <li><strong>TOTAL: ₹900/lead</strong></li>
      </ul>
      
      <p><strong>Dashboard:</strong> credspy.in/affiliate/dashboard/${affiliate.affiliateId}</p>
      <p>Happy selling! 🚀</p>
    `
  };

  await transporter.sendMail(mailOptions);
  console.log(`✅ Approval email sent to ${email}`);
};



// 👇 4. TRACK CLICK (Public - FB ads)
export const trackAffiliateClickOld = async (req, res) => {
  try {
    const { affiliateId, cardId } = req.body;
    
    if (!affiliateId) return res.json({ success: true });
    
    const affiliate = await Affiliate.findOne({ affiliateId });
    if (!affiliate || !affiliate.isActive) {
      return res.status(404).json({ error: 'Invalid affiliate' });
    }
    
    // Update stats
    await Affiliate.findOneAndUpdate(
      { affiliateId },
      { $inc: { clicks: 1 } }
    );
    
    // Set tracking cookie (30 days)
    res.cookie('aff_id', affiliateId, {
      maxAge: 30 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production'
    });
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};








export const getAffiliates = async (req, res, next) => {
  try {
    const { active } = req.query;
    const query = active === "true" ? { isActive: true } : {};
    const affiliates = await Affiliate.find(query).sort({ order: 1, name: 1 });
    res.json(affiliates);
  } catch (err) {
    next(err);
  }
};

export const getAffiliateById = async (req, res, next) => {
  try {
    const affiliate = await Affiliate.findById(req.params.id);
    if (!affiliate) return res.status(404).json({ message: "Affiliate not found" });
    res.json(affiliate);
  } catch (err) {
    next(err);
  }
};

export const createAffiliate = async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (req.file?.path) body.image = req.file.path;
    const affiliate = await Affiliate.create(body);
    res.status(201).json(affiliate);
  } catch (err) {
    next(err);
  }
};

export const updateAffiliate = async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (req.file?.path) body.image = req.file.path;
    const affiliate = await Affiliate.findByIdAndUpdate(req.params.id, body, { new: true });
    if (!affiliate) return res.status(404).json({ message: "Affiliate not found" });
    res.json(affiliate);
  } catch (err) {
    next(err);
  }
};

export const deleteAffiliate = async (req, res, next) => {
  try {
    const affiliate = await Affiliate.findByIdAndDelete(req.params.id);
    if (!affiliate) return res.status(404).json({ message: "Affiliate not found" });
    res.json({ message: "Affiliate deleted" });
  } catch (err) {
    next(err);
  }
};






// controllers/affiliateController.js mein ADD:

// export const makeAffiliateDSA = async (req, res) => {
//   try {
//     const { affiliateId } = req.params;
    
//     // 1. Affiliate find karo
//     const affiliate = await Affiliate.findOne({ _id: affiliateId });
//     if (!affiliate) {
//       return res.status(404).json({ error: 'Affiliate not found' });
//     }

//     // 2. Check if already DSA
//     if (affiliate.dsaActive) {
//       return res.json({ success: true, message: 'Already DSA!' });
//     }

//     // 3. CREATE DSA from Affiliate data
//     const newDSA = new DSA({
//       name: affiliate.name,
//       phone: affiliate.phone || '9876543210',  // Admin add karega later
//       company: affiliate.company,
//       email: affiliate.email,
//       city: 'Delhi',  // Default
//       level: 'mid',   // Based on performance
//       affiliateId: affiliate._id,  // 🔥 LINK BACK!
//       status: 'active',
//       leadsCount: 0,
//       commissionRate: affiliate.commission || 15
//     });
    
//     await newDSA.save();

//     // 4. Affiliate ko DSA mark karo
//     await Affiliate.findByIdAndUpdate(affiliateId, {
//       dsaActive: true,
//       dsaId: newDSA._id
//     });

//     console.log(`✅ Affiliate "${affiliate.name}" → DSA created!`);
    
//     res.json({ 
//       success: true, 
//       message: `DSA created: ${newDSA.name}`,
//       dsaId: newDSA._id
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };



// controllers/affiliateController.js - purana makeAffiliateDSA hatao, ye naya daalo:
export const makeAffiliateDSA = async (req, res) => {
  try {
    const { id } = req.params;  // 🔥 id use karo (not affiliateId)
    
    // 1. Affiliate find karo
    const affiliate = await Affiliate.findById(id);
    if (!affiliate) {
      return res.status(404).json({ error: 'Affiliate not found' });
    }

    // 2. Already DSA check
    if (affiliate.dsaActive) {
      return res.json({ success: true, message: 'Already DSA active!' });
    }

    // 3. DSA create karo
    const newDSA = new DSA({
      name: affiliate.name,
      phone: affiliate.phone || '9876543210',
      company: affiliate.company || affiliate.name,
      email: affiliate.email,
      city: 'Delhi',
      level: 'mid',
      affiliateId: affiliate._id,
      status: 'active',
      leadsCount: 0
    });
    
    await newDSA.save();

    // 4. Affiliate update
    await Affiliate.findByIdAndUpdate(id, {
      dsaActive: true,
      dsaId: newDSA._id
    });

    console.log(`✅ ${affiliate.name} → DSA created! ID: ${newDSA._id}`);
    
    res.json({ 
      success: true, 
      message: `DSA "${newDSA.name}" created successfully!`,
      dsaId: newDSA._id
    });
  } catch (error) {
    console.error('❌ Make DSA error:', error);
    res.status(500).json({ error: error.message });
  }
};
