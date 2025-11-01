import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import userRoutes from "./routes/userRoutes.js"; // ✅ استيراد الراوت الخاص بالمستخدمين
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();

const app = express();

// middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
app.use("/api/admin", adminRoutes);

// ✅ استخدام راوت المستخدمين
app.use("/api/users", userRoutes);

// test route
app.get("/", (req, res) => {
  res.send("LMS Backend is running...");
});

// connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => console.error("❌ Database connection failed:", err));

  