import express from "express";
import { register, login } from "../controllers/auth.controller.js";
import { body } from "express-validator";
import { validate } from "../middleware/validate.js";


const router = express.Router();

router.post(
  "/register",
  [
    body("name").notEmpty().withMessage("Name required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password").isLength({ min: 6 }).withMessage("Password too short")
  ],
  validate,
  register
);


router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password required")
  ],
  validate,
  login
);
export default router;
