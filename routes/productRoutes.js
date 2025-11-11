import express from "express";
import upload from "../middlewares/uploadMiddleware.js";
import { createProduct, getProducts } from "../controllers/productController.js";

const router = express.Router();

router.post("/upload-video", upload.single("video"), createProduct);
router.post("/upload-pdf", upload.single("file"), createProduct);

router.get("/", getProducts);

export default router;
