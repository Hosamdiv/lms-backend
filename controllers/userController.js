import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// التسجيل
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "المستخدم موجود بالفعل" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const isFirstUser = (await User.countDocuments()) === 0;

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      isPaid: false,
      isAdmin: isFirstUser,
    });

    res.status(201).json({
      message: "تم إنشاء المستخدم بنجاح",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        isAdmin: newUser.isAdmin,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "حدث خطأ أثناء إنشاء المستخدم", error: error.message });
  }
};

// تسجيل الدخول
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "المستخدم غير موجود" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "كلمة المرور غير صحيحة" });

    // ⬅️ لاحظ إننا أضفنا isAdmin هنا
    // إنشاء التوكن
    const token = jwt.sign(
      { id: user._id, email: user.email, isAdmin: user.isAdmin }, // ✅ أضف isAdmin هنا
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );


    res.json({
      message: "تم تسجيل الدخول بنجاح",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "حدث خطأ أثناء تسجيل الدخول",
      error: error.message,
    });
  }
};

// عرض كل المستخدمين
export const getAllUsers = async (req, res) => {
  try {
    // جلب كل المستخدمين بدون كلمة المرور
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "حدث خطأ أثناء جلب المستخدمين",
      error: error.message,
    });
  }
};
