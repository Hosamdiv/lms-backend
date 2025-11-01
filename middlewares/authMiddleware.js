import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ message: "غير مصرح - مفيش توكن" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "المستخدم غير موجود" });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "توكن غير صالح أو منتهي الصلاحية",
      error: error.message,
    });
  }
};

export const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "مستخدم غير مصرح" });
  }

  if (!req.user.isAdmin) {
    return res.status(403).json({ message: "غير مصرح - فقط الأدمن يمكنه الدخول" });
  }

  next();
};
