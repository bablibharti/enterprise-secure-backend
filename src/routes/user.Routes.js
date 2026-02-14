import express from "express";
import { getAllUsers } from "../controllers/user.Controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { cache } from "../middleware/cache.js";

const router = express.Router();

router.get("/", protect, cache("users"), getAllUsers);

export default router;
