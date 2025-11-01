import express from "express";
import { getAllUsers, updatePaymentStatus, deleteUser } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

// لازم يكون معاه توكن + أدمن
router.get("/users", protect, adminOnly, getAllUsers);
router.put("/users/:id/payment", protect, adminOnly, updatePaymentStatus);
router.delete("/users/:id", protect, adminOnly, deleteUser);

export default router;
