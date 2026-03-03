import Lead from '../models/Lead.js';
import Affiliate from '../models/Affiliate.js';
import AffiliateClick from '../models/AffiliateClick.js';
import DSA from '../models/DSASchema.js';

// Temporary in-memory OTP store (Use Redis for production)
const otpStore = new Map();

// Helper to generate 6 digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

export const sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone || phone.length !== 10) {
      return res.status(400).json({ error: 'Valid 10-digit phone number is required.' });
    }

    const otp = generateOTP();

    // Store OTP with an expiry time of 5 minutes (300000 ms)
    otpStore.set(phone, { otp, expiresAt: Date.now() + 300000 });

    // In a real-world scenario, you would integrate Fast2SMS / Twilio here.
    // For testing/development, we are returning it in the JSON response so the user can see it.
    console.log(`[SMS MOCK] OTP for ${phone} is ${otp}`);

    res.json({ success: true, message: 'OTP sent successfully!', devOtp: otp });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({ error: 'Phone and OTP are required.' });
    }

    const storedData = otpStore.get(phone);

    if (!storedData) {
      return res.status(400).json({ error: 'OTP expired or not sent. Please request a new one.' });
    }

    if (Date.now() > storedData.expiresAt) {
      otpStore.delete(phone);
      return res.status(400).json({ error: 'OTP has expired.' });
    }

    if (storedData.otp !== otp) {
      return res.status(400).json({ error: 'Invalid OTP.' });
    }

    // Success! Clear the OTP from memory
    otpStore.delete(phone);

    res.json({ success: true, message: 'OTP verified successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// export const captureLead = async (req, res) => {
//   try {
//     const { name, pan, income, phone, email, cardId, affiliateId } = req.body;

//     // PAN Encryption (production mein bcrypt use karo)
//     const encryptedPan = Buffer.from(pan).toString('base64');

//     // Smart Auto-Routing Logic (PDF requirement)
//     let assignedAffiliate = affiliateId;
//     if (!assignedAffiliate) {
//       // High income → Top DSA
//       if (income > 1500000) {
//         assignedAffiliate = await Affiliate.findOne({isActive: true})
//           .sort({order: -1}).select('_id');
//       } else {
//         // Regular DSA
//         assignedAffiliate = await Affiliate.findOne({isActive: true})
//           .sort({order: 1}).select('_id');
//       }
//     }

//     const lead = new Lead({
//       name, pan: encryptedPan, income, 
//       phone, email,
//       cardId, affiliateId: assignedAffiliate,
//       source: req.query.utm_source || req.query.source || 'direct',
//       utm_campaign: req.query.utm_campaign || 'organic',
//       ip: req.ip
//     });

//     await lead.save();

//     // Track affiliate click (tumhara existing system!)
//     if (assignedAffiliate) {
//       await AffiliateClick.create({
//         affiliate: assignedAffiliate,
//         card: cardId,
//         ip: req.ip,
//         userAgent: req.get('user-agent'),
//         referer: req.get('referer'),
//         type: 'lead_conversion'
//       });
//     }

//     res.json({ 
//       success: true, 
//       message: 'Lead captured successfully!',
//       leadId: lead._id,
//       assignedTo: assignedAffiliate?._id
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };



// export const captureLead = async (req, res) => {
//   try {
//     const { name, pan, income, phone, email, cardId, affiliateId, cardTitle, city } = req.body;

//     // PAN Encryption (tumhara existing)
//     const encryptedPan = Buffer.from(pan).toString('base64');

//     // 👇 NEW: Card title bhi save karo (display ke liye)
//     const lead = new Lead({
//       name, 
//       pan: encryptedPan, 
//       income, 
//       phone, 
//       email: email || '',
//       city: city || 'Delhi',  // 👈 Default Delhi
//       cardId, 
//       cardTitle: cardTitle || 'Unknown Card',  // 👈 Card name frontend se
//       affiliateId: affiliateId,
//       source: req.query.utm_source || req.query.source || 'direct',
//       utm_campaign: req.query.utm_campaign || 'organic',
//       ip: req.ip
//     });

//     await lead.save();


//  // 🔥 AFFILIATE TRACKING (Cookie + Stats) - EXACT YAHAN!
//     const finalAffiliateId = req.cookies.aff_id || affiliateId;
//     if (finalAffiliateId) {
//       // Update lead with correct affiliate (cookie priority)
//       lead.affiliateId = finalAffiliateId;
//       await lead.save();

//       // Affiliate stats + earnings (₹500 per form)
//       await Affiliate.findOneAndUpdate(
//         { affiliateId: finalAffiliateId },
//         {
//           $inc: {
//             leads: 1,
//             totalEarnings: 500,
//             pendingPayout: 500
//           }
//         }
//       );

//       console.log(`💰 Affiliate ${finalAffiliateId} earned ₹500!`);
//     }





//     // 👇 DSA ASSIGN + WHATSAPP MAGIC (10 sec)
//     await assignDSAandNotify(lead._id);

//     // Tumhara existing affiliate tracking
//     if (affiliateId) {
//       await AffiliateClick.create({
//         affiliate: affiliateId,
//         card: cardId,
//         ip: req.ip,
//         userAgent: req.get('user-agent'),
//         referer: req.get('referer'),
//         type: 'lead_conversion'
//       });
//     }

//     res.json({ 
//       success: true, 
//       message: 'Lead captured successfully! DSA notified.',
//       leadId: lead._id,
//       assignedTo: lead.dsaName  // 👈 DSA name bhi bhej
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };



// controllers/leadController.js mein ye function **ADD** karo:

export const assignLeadDSA = async (req, res) => {
  try {
    const { id } = req.params;
    const { dsaName } = req.body;

    // Find DSA by name
    const dsa = await DSA.findOne({
      $or: [
        { name: dsaName.split(' (')[0] },
        { company: { $regex: dsaName.split(' (')[1]?.replace(')', '') } }
      ],
      status: 'active'
    });

    if (!dsa) {
      return res.status(404).json({ error: 'DSA not found' });
    }

    // Update lead
    await Lead.findByIdAndUpdate(id, {
      dsaId: dsa._id,
      dsaName: dsaName,
      status: 'assigned'
    });

    // Update DSA counter
    await DSA.findByIdAndUpdate(dsa._id, { $inc: { leadsCount: 1 } });

    console.log(`✅ Lead assigned to DSA: ${dsaName}`);

    res.json({ success: true, message: 'DSA assigned!' });
  } catch (error) {
    console.error('Assign DSA error:', error);
    res.status(500).json({ error: error.message });
  }
};




export const captureLead = async (req, res) => {
  try {
    const { name, pan, income, phone, email, cardId, affiliateId, cardTitle, city } = req.body;

    // PAN Encryption
    const encryptedPan = Buffer.from(pan).toString('base64');

    const lead = new Lead({
      name,
      pan: encryptedPan,
      income,
      phone,
      email: email || '',
      city: city || 'Delhi',
      cardId,
      cardTitle: cardTitle || 'Unknown Card',
      affiliateId: affiliateId,
      source: req.query.utm_source || req.query.source || 'direct',
      utm_campaign: req.query.utm_campaign || 'organic',
      ip: req.ip
    });

    await lead.save();

    // 🔥 🔥 🔥 DSA ASSIGNMENT - EXACT YAHAN ADD KARO! 🔥 🔥 🔥
    //     await assignDSA(lead);  // 👈 YE 1 LINE!
    //     // 🔥 END 🔥

    //     // Tumhara affiliate tracking (same)
    //     const finalAffiliateId = req.cookies.aff_id || affiliateId;
    //     if (finalAffiliateId) {
    //       lead.affiliateId = finalAffiliateId;
    //       await lead.save();

    //       await Affiliate.findOneAndUpdate(
    //         { affiliateId: finalAffiliateId },
    //         { $inc: { leads: 1, totalEarnings: 500, pendingPayout: 500 } }
    //       );
    //     }

    //     res.json({ 
    //       success: true, 
    //       message: 'Lead captured! DSA assigned.',
    //       leadId: lead._id,
    //       dsaName: lead.dsaName  // 👈 Auto show!
    //     });
    //   } catch (error) {
    //     res.status(500).json({ error: error.message });
    //   }
    // };



    // 🔥 DSA ASSIGN + WAIT FOR RESULT
    const dsaResult = await assignDSA(lead);  // YE RETURN karega!

    // Affiliate tracking (same)
    const finalAffiliateId = req.cookies.aff_id || affiliateId;
    if (finalAffiliateId) {
      lead.affiliateId = finalAffiliateId;
      await lead.save();
      await Affiliate.findOneAndUpdate(
        { affiliateId: finalAffiliateId },
        { $inc: { leads: 1, totalEarnings: 500, pendingPayout: 500 } }
      );
    }

    // 🔥 REFRESH LEAD (DSA fields ke saath!)
    const updatedLead = await Lead.findById(lead._id).lean();

    res.json({
      success: true,
      message: 'Lead captured! DSA assigned.',
      leadId: lead._id,
      dsaName: updatedLead.dsaName || 'No DSA',  // ✅ REAL NAME!
      status: updatedLead.status
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};




export const getLeadsStats = async (req, res) => {
  const { days = 30 } = req.query;
  const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const stats = await Lead.aggregate([
    { $match: { createdAt: { $gte: startDate } } },
    {
      $group: {
        _id: '$source',
        count: { $sum: 1 },
        revenue: { $sum: '$value' }
      }
    },
    { $sort: { count: -1 } }
  ]);

  const todayLeads = await Lead.countDocuments({
    createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
  });

  res.json({
    stats,
    todayLeads,
    totalLeads: await Lead.countDocuments()
  });
};

// export const getLeadsDashboard = async (req, res) => {
//   const recentLeads = await Lead.find()
//     .populate('cardId', 'title')
//     .populate('affiliateId', 'name company')
//     .sort({createdAt: -1})
//     .limit(20)
//     .lean();

//   res.json({ recentLeads });
// };




export const getLeadsDashboard = async (req, res) => {
  const recentLeads = await Lead.find()
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();

  res.json({ recentLeads });
};



// export const updateLeadStatus = async (req, res) => {
//   const { leadId } = req.params;
//   const { status } = req.body;
//   const lead = await Lead.findByIdAndUpdate(leadId, { status }, { new: true });
//   res.json({ success: true, lead });
// };

// updateLeadStatus mein ye ADD karo:
export const updateLeadStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const lead = await Lead.findById(id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });

    // 🔥 IF APPROVED → AFFILIATE EARNINGS + DSA EARNINGS
    if (status === 'approved' && lead.status !== 'approved') {

      // 1. Pay Affiliate (if exists)
      if (lead.affiliateId) {
        const affiliate = await Affiliate.findById(lead.affiliateId);
        if (affiliate) {
          await Affiliate.findByIdAndUpdate(affiliate._id, {
            $inc: {
              conversions: 1,
              totalEarnings: 900,
              pendingPayout: 900
            }
          });
          console.log(`💰 Affiliate ₹900 → ${affiliate.company || affiliate.name}`);
        }
      }

      // 2. Pay DSA (if exists)
      if (lead.dsaId) {
        const dsa = await DSA.findById(lead.dsaId);
        if (dsa) {
          const commission = dsa.commissionRate || 1500;
          await DSA.findByIdAndUpdate(dsa._id, {
            $inc: {
              conversions: 1,
              totalEarnings: commission,
              pendingPayout: commission
            }
          });
          console.log(`💰 DSA ₹${commission} → ${dsa.name}`);
        }
      }
    }

    await Lead.findByIdAndUpdate(id, { status });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// 👇 DSA ASSIGN + WHATSAPP NOTIFICATION (AUTOMATIC!)
// const assignDSAandNotify = async (leadId) => {  // 👈 leadId lo, lead object nahi
//   try {
//     const lead = await Lead.findById(leadId).lean();
//     if (!lead) return;

//     let dsaQuery = { status: 'active' };
//     if (lead.city?.includes('Delhi')) {
//       dsaQuery.city = { $in: ['Delhi', 'Noida', 'Gurgaon'] };
//     }

//     const dsa = await DSA.findOne(dsaQuery).sort({ leadsCount: 1 });

//     if (dsa) {
//       // ✅ Lead update (ID se)
//       await Lead.findByIdAndUpdate(leadId, {
//         dsaId: dsa._id,
//         dsaName: dsa.name,
//         dsaPhone: dsa.phone
//       });

//       await DSA.findByIdAndUpdate(dsa._id, { $inc: { leadsCount: 1 } });
//       await sendWhatsAppToDSA(dsa.phone, lead);

//       console.log(`✅ Lead ${leadId} → ${dsa.name}`);
//     }
//   } catch (error) {
//     console.log('DSA error:', error.message);
//   }
// };




// 👇 FREE WHATSAPP API FUNCTION
// const sendWhatsAppToDSA = async (dsaPhone, lead) => {
//   try {
//     const apiKey = process.env.WHATSAPP_API_KEY || '4083766'; // Default test key
//     const message = `🚨 NEW HIGH-VALUE LEAD! (${new Date().toLocaleTimeString()})

// 👩‍💼 ${lead.name}
// 🆔 PAN: ${lead.pan.substring(0,5)}*****
// 📱 ${lead.phone}
// 💰 Income: ₹${(lead.income/100000).toFixed(1)}L 
// 💳 ${lead.cardTitle}
// 🌆 ${lead.city || 'Delhi'}

// ⚡ CALL NOW - 5 MIN TARGET!
// 💰 Commission: ₹1500-4000

// Lead ID: ${lead._id}`;

//     const url = `https://api.callmebot.com/whatsapp.php?phone=${dsaPhone}&text=${encodeURIComponent(message)}&apikey=${apiKey}`;

//     const response = await fetch(url);
//     console.log('WhatsApp sent:', response.status);
//   } catch (error) {
//     console.log('WhatsApp error:', error.message);
//   }
// };


// const sendWhatsAppToDSA = async (dsaPhone, lead) => {
//   try {
//     const apiKey = process.env.WHATSAPP_API_KEY || '4083766';
//     const decryptedPan = Buffer.from(lead.pan, 'base64').toString();

//     const message = `🚨 NEW LEAD!
// ${lead.name}
// PAN: ${decryptedPan.slice(0,5)}*****
// ${lead.phone}
// ₹${(lead.income/100000).toFixed(1)}L
// ${lead.cardTitle}

// CALL NOW! 💰 ₹1500`;

//     const url = `https://api.callmebot.com/whatsapp.php?phone=${dsaPhone}&text=${encodeURIComponent(message)}&apikey=${apiKey}`;
//     await fetch(url);
//     console.log('✅ WhatsApp sent!');
//   } catch (error) {
//     console.log('WhatsApp error:', error.message);
//   }
// };





// 👇 ADMIN DSA STATS (Dashboard ke liye)
export const getDSAStats = async (req, res) => {
  const dsas = await DSA.find({ status: 'active' })
    .sort({ leadsCount: -1 })
    .limit(10)
    .lean();

  const totalDSAs = await DSA.countDocuments();
  const activeLeadsToday = await Lead.countDocuments({
    createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    dsaId: { $exists: true }
  });

  res.json({
    dsas,
    totalDSAs,
    activeLeadsToday,
    totalRevenue: dsas.reduce((sum, dsa) => sum + (dsa.leadsCount * 800), 0)
  });
};







// 🔥 DSA SMART ASSIGNMENT - YE FUNCTION ADD KARO (BOTTOM mein)
// const assignDSA = async (lead) => {
//   try {
//     // PAN + Income based assignment
//     let dsaQuery = { status: 'active' };

//     if (lead.pan && Buffer.from(lead.pan, 'base64').toString().startsWith('7')) {
//       dsaQuery.level = 'senior';  // High PAN → Senior DSA
//     } else if (lead.income > 500000) {
//       dsaQuery.level = 'mid';     // High income → Mid DSA
//     } else {
//       dsaQuery.level = 'junior';  // Rest → Junior
//     }

//     // Delhi priority
//     if (lead.city === 'Delhi') {
//       dsaQuery.city = { $in: ['Delhi', 'Noida', 'Gurgaon'] };
//     }

//     const dsa = await DSA.findOne(dsaQuery)
//       .sort({ leadsCount: 1 })  // Least loaded DSA
//       .lean();

//     if (dsa) {
//       // 🔥 UPDATE LEAD WITH DSA
//       await Lead.findByIdAndUpdate(lead._id, {
//         dsaId: dsa._id,
//         dsaName: dsa.name,
//         dsaPhone: dsa.phone,
//         status: 'assigned'
//       });

//       // Increment DSA counter
//       await DSA.findByIdAndUpdate(dsa._id, { $inc: { leadsCount: 1 } });

//       // WhatsApp notification (optional)
//       await sendWhatsAppToDSA(dsa.phone, lead);

//       console.log(`✅ ${lead.name} → ${dsa.name} (${dsa.level})`);
//     }
//   } catch (error) {
//     console.log('DSA assign error:', error.message);
//   }
// };



const assignDSA = async (lead) => {
  try {
    console.log('🔍 Assigning DSA for:', lead.name);

    // 🔥 PRIORITY #1: AFFILIATE DSA (NEW!)
    if (lead.affiliateId) {
      const affiliate = await Affiliate.findById(lead.affiliateId).lean();
      if (affiliate?.dsaActive && affiliate.dsaId) {
        const dsa = await DSA.findById(affiliate.dsaId).lean();
        if (dsa && dsa.status === 'active') {
          // Assign affiliate's DSA
          await Lead.findByIdAndUpdate(lead._id, {
            dsaId: dsa._id,
            dsaName: `${dsa.name} (${affiliate.company || 'Affiliate'})`,
            status: 'assigned'
          });

          await DSA.findByIdAndUpdate(dsa._id, { $inc: { leadsCount: 1 } });
          console.log(`✅ ${lead.name} → ${dsa.name} (AFFILIATE: ${affiliate.company})`);
          return dsa.name;
        }
      }
    }

    // 🔥 PRIORITY #2: Smart DSA logic (PAN/Income - OLD CODE)
    let dsaQuery = { status: 'active' };

    const decryptedPan = Buffer.from(lead.pan, 'base64').toString();
    if (decryptedPan.startsWith('7')) {
      dsaQuery.level = 'senior';
    } else if (lead.income > 500000) {
      dsaQuery.level = 'mid';
    } else {
      dsaQuery.level = 'junior';
    }

    if (lead.city === 'Delhi') {
      dsaQuery.city = { $in: ['Delhi', 'Noida', 'Gurgaon'] };
    }

    const dsa = await DSA.findOne(dsaQuery).sort({ leadsCount: 1 }).lean();

    if (dsa) {
      await Lead.findByIdAndUpdate(lead._id, {
        dsaId: dsa._id,
        dsaName: dsa.name,
        dsaPhone: dsa.phone,
        status: 'assigned'
      });

      await DSA.findByIdAndUpdate(dsa._id, { $inc: { leadsCount: 1 } });

      console.log(`✅ ${lead.name} → ${dsa.name} (${dsa.level})`);
      return dsa.name;
    } else {
      console.log('❌ No DSA found');
      return null;
    }
  } catch (error) {
    console.log('❌ DSA assign error:', error.message);
    return null;
  }
};




// leadController.js mein createLead function mein ye ADD karo:

export const createLead = async (req, res) => {
  try {
    const leadData = req.body;

    // 🔥 AFFILIATE LEAD TRACKING
    const affiliateId = req.affiliateId || req.cookies.aff_id || leadData.affiliateId;

    if (affiliateId) {
      const affiliate = await Affiliate.findOne({ affiliateId });
      if (affiliate && affiliate.isActive) {
        // Lead count +1
        await Affiliate.findOneAndUpdate(
          { _id: affiliate._id },
          { $inc: { leads: 1 } }
        );

        // Lead mein affiliate save karo
        leadData.affiliateId = affiliate._id;
        leadData.affiliateCompany = affiliate.company || affiliate.name;

        console.log(`✅ LEAD: ${affiliate.company || affiliate.name} (+1 lead)`);
      }
    }

    // Normal lead creation...
    const lead = new Lead(leadData);
    await lead.save();

    // Auto DSA assignment (previous code)
    await assignDSA(lead);

    res.json({
      success: true,
      message: 'Lead created!',
      leadId: lead._id
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
