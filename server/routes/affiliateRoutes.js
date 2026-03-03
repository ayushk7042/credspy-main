import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import {
  getAffiliates,
  getAffiliateById,
  createAffiliate,
  updateAffiliate,
  deleteAffiliate,

registerAffiliate, approveAffiliate, 
  getAffiliatesAdmin,
  makeAffiliateDSA,

} from "../controllers/affiliateController.js";

const router = express.Router();

// 👇 PUBLIC (Frontend)
router.post('/register', registerAffiliate);
//router.post('/track', trackAffiliateClick);  // FB ads tracking


// router.get("/", getAffiliates);
// router.get("/:id", getAffiliateById);
// router.post("/", protect, upload.single("image"), createAffiliate);
// router.put("/:id", protect, upload.single("image"), updateAffiliate);
// router.delete("/:id", protect, deleteAffiliate);


// 👇 ADMIN (Dashboard)
router.get('/', protect, getAffiliatesAdmin);  // Updated
router.get('/:id', getAffiliateById);
router.post('/', protect, upload.single("image"), createAffiliate);
router.put('/:id', protect, upload.single("image"), updateAffiliate);
router.patch('/:id/approve', protect, approveAffiliate);  // 👈 NEW
router.patch('/:id/make-dsa', makeAffiliateDSA);  
//router.patch('/:affiliateId/make-dsa', makeAffiliateDSA);
router.delete('/:id', protect, deleteAffiliate);



export default router;
