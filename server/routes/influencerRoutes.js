// routes/influencerRoutes.js - NEW FILE
import express from 'express';
import { 
  createInfluencer,
  getInfluencerDashboard, 
  trackInfluencerClick, 
  validateCoupon,
  getAllInfluencers ,
  registerInfluencer,
  getPendingInfluencers,
  approveInfluencer,
} from '../controllers/influencerController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Admin routes
router.post('/create', protect, createInfluencer); // Admin only
router.get('/admin', protect, getAllInfluencers);  // Admin list


router.get('/pending', protect, getPendingInfluencers); // Admin
router.patch('/:id/approve', protect, approveInfluencer);

// Public tracking
router.get('/track', trackInfluencerClick);
router.post('/register', registerInfluencer);      
// Public coupon
router.post('/coupon/validate', validateCoupon);

// Public dashboard
router.get('/:id/dashboard', getInfluencerDashboard);

export default router;
