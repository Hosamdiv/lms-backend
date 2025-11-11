import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import userRoutes from "./routes/userRoutes.js"; // ✅ راوت المستخدمين
import adminRoutes from "./routes/adminRoutes.js"; // ✅ راوت الأدمن
import productRoutes from "./routes/productRoutes.js";// ✅ راوت المنتجات
import uploadRoutes from "./routes/uploadRoutes.js";

dotenv.config();

const app = express();

// 🔹 Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// 🔹 Routes
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes); // ✅ أضفنا راوت المنتجات هنا
app.use("/uploads", express.static("uploads"));
app.use("/api/upload", uploadRoutes);

// 🔹 Test Route
app.get("/", (req, res) => {
  res.send("LMS Backend is running...");
});

// 🔹 Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => console.error("❌ Database connection failed:", err));
