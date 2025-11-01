import express from "express";
import { registerUser, loginUser, getAllUsers } from "../controllers/userController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

// تسجيل مستخدم جديد
router.post("/register", registerUser);

// تسجيل الدخول
router.post("/login", loginUser);

// ✅ عرض كل المستخدمين (محمي ومخصص للأدمن)
router.get("/", protect, adminOnly, getAllUsers);

export default router;
