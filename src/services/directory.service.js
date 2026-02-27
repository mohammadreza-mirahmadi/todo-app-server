import Directory from "../models/directory.model.js";
import Task from "../models/task.model.js";

export const getAllDirectoriesService = async (userId) => {
  const dirs = await Directory.find({ userId }).lean();

  return dirs;
};

export const getAllTasksOfDirectoryService = async (
  dirId,
  page = 1,
  limit = 10,
  userId,
) => {
  const skip = (page - 1) * limit; // با متود اسکیپ که در پیدا کردن (find) تسک ها استفاده میشه، میگیم که از چندمین تسک شروع به سلکت کردن کن و با متود لیمیت میگیم تا چندمین تسک سلکت کن

  const dir = await Directory.findOne({ _id: dirId, userId });
  if (!dir) {
    const err = new Error("Directory not found");
    err.statusCode = 404;
    throw err;
  }

  const tasks = await Task.find({ dirId }).skip(skip).limit(limit).lean();

  const total = await Task.countDocuments({ dirId }); // تعداد کل تسک‌ها برای محاسبه صفحه‌بندی
  const totalPages = Math.ceil(total / limit); // محاسبه تعداد کل صفحات

  return { data: tasks, pagination: { total, page, limit, totalPages } };
};

export const createDirectoryService = async (data) => {
  return Directory.create(data);
};

export const updateDirectoryService = async (dirId, userId, data) => {
  const dir = await Directory.findOne({ _id: dirId, userId: userId });

  if (!dir || dir.isDefaultDirectory) {
    const err = new Error("Directory cannot be updated");
    err.statusCode = 400;
    throw err;
  }

  // Manual Updade
  Object.assign(dir, data); // update fields
  await dir.save();

  return dir;
};

export const deleteDirectoryService = async (dirId, userId) => {
  const dir = await Directory.findOne({ _id: dirId, userId });

  if (!dir || dir.isDefaultDirectory) {
    const err = new Error("Directory cannot be deleted");
    err.statusCode = 400;
    throw err;
  }

  await Task.deleteMany({ dirId: dir._id }); // cascade delete (حذف تسک های وابسته به دایرکتوری)
  await dir.deleteOne(); // Manual delete
};

export const deleteAllDirectoriesService = async (userId) => {
  const defaultDir = await Directory.findOne({
    isDefaultDirectory: true,
    userId,
  });

  if (!defaultDir)
    throw Object.assign(new Error("Default directory not found"), {
      statusCode: 500,
    });

  await Task.deleteMany({ userId });
  await Directory.deleteMany({ userId, _id: { $ne: defaultDir._id } });
};
