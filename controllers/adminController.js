import User from "../models/User.js";

// ✅ عرض جميع المستخدمين
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, "-password"); // بدون كلمة المرور
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "حدث خطأ أثناء جلب المستخدمين", error: error.message });
  }
};

// ✅ تحديث حالة الدفع
export const updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isPaid } = req.body;

    const user = await User.findByIdAndUpdate(id, { isPaid }, { new: true, select: "-password" });

    if (!user) return res.status(404).json({ message: "المستخدم غير موجود" });

    res.json({ message: "تم تحديث حالة الدفع بنجاح", user });
  } catch (error) {
    res.status(500).json({ message: "حدث خطأ أثناء التحديث", error: error.message });
  }
};

// ✅ حذف مستخدم
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ message: "تم حذف المستخدم بنجاح" });
  } catch (error) {
    res.status(500).json({ message: "حدث خطأ أثناء الحذف", error: error.message });
  }
};
