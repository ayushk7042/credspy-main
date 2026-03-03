import express from 'express';
import { captureLead, getLeadsStats, getLeadsDashboard, updateLeadStatus, getDSAStats, assignLeadDSA, sendOtp, verifyOtp } from '../controllers/leadController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public: Lead capture from frontend
router.post('/capture', captureLead);

// OTP Verification
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);

// Admin: Stats + Dashboard
router.get('/stats', protect, getLeadsStats);
router.get('/dashboard', protect, getLeadsDashboard);
router.get('/dsas', protect, getDSAStats);  // 👈 NAYA DSA STATS

// routes/leadRoutes.js mein ye route **ADD** karo (end mein):
router.patch('/:id/assign-dsa', protect, assignLeadDSA);

router.patch('/:leadId/status', protect, updateLeadStatus);

// 👇 DSA register route ADD karo
router.post('/dsa/register', async (req, res) => {
  const DSA = (await import('../models/DSASchema.js')).default;
  try {
    const dsa = new DSA(req.body);
    await dsa.save();
    res.json({ success: true, message: `DSA ${dsa.name} registered!` });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
