import Product from "../models/product.js";

export const createProduct = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "العنوان مطلوب" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "ملف الفيديو أو الـ PDF مطلوب" });
    }

    // تحديد نوع الملف
    const mime = req.file.mimetype;
    let type = null;

    if (mime.startsWith("video/")) {
      type = "video";
    } else if (mime === "application/pdf") {
      type = "pdf";
    } else {
      return res.status(400).json({ message: "نوع الملف غير مدعوم" });
    }

    const fileUrl = `/uploads/${req.file.filename}`;

    const newProduct = new Product({
      title,
      description,
      fileUrl,
      type,
    });

    await newProduct.save();

    res.status(201).json({
      message: "✅ تم رفع الملف بنجاح",
      product: newProduct,
    });
  } catch (error) {
    console.error("❌ خطأ أثناء رفع الملف:", error);
    res.status(500).json({ message: "حدث خطأ أثناء رفع الملف" });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "حدث خطأ أثناء جلب الملفات" });
  }
};
