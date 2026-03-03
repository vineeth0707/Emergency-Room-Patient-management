import express from 'express';
import authController from '../contoller/User.js';
import { authenticate, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "User router test route working" });
});

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/doctors", authController.getDoctors);
router.get("/doctor", authenticate, authController.getCurrentDoctor);
router.get("/me", authenticate, authorizeRoles("doctor"), authController.getCurrentDoctor);

export default router;
