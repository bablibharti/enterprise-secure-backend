import express from "express";
import { enable2FA, verify2FA } from "../controllers/security.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { audit } from "../middleware/audit.middleware.js";

const router = express.Router();

router.post("/2fa/setup", protect, audit("2FA_SETUP"), enable2FA);
router.post("/2fa/verify", protect, audit("2FA_VERIFY"), verify2FA);

export default router;
