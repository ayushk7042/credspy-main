import express from "express";
import { registerAdmin, loginAdmin, logoutAdmin, getMe } from "../controllers/authController.js";

import { updateGreatCardsData, getGreatCards, getCardByAlias, calculateRewards } from "../controllers/greatcardsController.js";

const router = express.Router();

router.post("/register", registerAdmin); // you can remove register endpoint in prod
router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin);
router.get("/me", getMe, loginAdmin);

// 🔥 GREAT.CARDS ROUTES (YE ADD KARO):
router.post("/greatcards/update", updateGreatCardsData);
//router.post("/greatcards/update", registerAdmin, loginAdmin, updateGreatCardsData); // Admin only
router.get("/greatcards", getGreatCards);
router.get("/greatcards/:alias", getCardByAlias);
router.post("/greatcards/calculate", calculateRewards);

export default router;
