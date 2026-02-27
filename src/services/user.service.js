import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import Task from "../models/task.model.js";
import Directory from "../models/directory.model.js";

export const getAllTasksOfUserService = async (
  userId,
  page = 1,
  limit = 10,
) => {
  const skip = (page - 1) * limit; // با متود اسکیپ که در پیدا کردن(find) تسک ها استفاده میشه، میگیم که از چندمین تسک شروع به سلکت کردن کن و با متود لیمیت میگیم تا چندمین تسک سلکت کن

  const user = await User.findOne({ _id: userId });
  if (!user) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }

  const tasks = await Task.find({ userId }).skip(skip).limit(limit).lean();

  const total = await Task.countDocuments({ userId }); // تعداد کل تسک‌ها برای محاسبه صفحه‌بندی
  const totalPages = Math.ceil(total / limit); // محاسبه تعداد کل صفحات

  return { data: tasks, pagination: { total, page, limit, totalPages } };
};

export const updateUserService = async (userId, data) => {
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }

  const user = await User.findByIdAndUpdate(userId, data, {
    new: true,
    runValidators: true, // runValidators (اعتبارسنجی هنگام update)
  });

  if (!user) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }

  return user;
};

export const deleteUserService = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }

  await Task.deleteMany({ userId }); // cascade delete (حذف همه تسک های وابسته به یوزر)
  await Directory.deleteMany({ userId }); // cascade delete (حذف همه دایرکتوری های وابسته به یوزر)
  await User.deleteOne({ _id: userId });
};

export const getProfileService = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }

  return user;
};
