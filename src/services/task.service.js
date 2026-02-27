import Task from "../models/task.model.js";
import Directory from "../models/directory.model.js";

export const createTaskService = async (data) => {
  const { dirId, userId } = data;
  const dir = await Directory.findOne({ userId: userId, _id: dirId });

  if (!dir) {
    const err = new Error("Directory not found or not owned by user");
    err.statusCode = 401;
    throw err;
  }

  const task = await Task.create(data);
  return task;
};

export const updateTaskService = async (data, taskId, userId) => {
  const task = await Task.findOneAndUpdate(
    { _id: taskId, userId: userId }, // ownership check (بررسی مالکیت)
    data,
    { new: true, runValidators: true },
  );

  if (!task) {
    const err = new Error("Task not found");
    err.statusCode = 404;
    throw err;
  }

  return task;
};

export const deleteTaskService = async (taskId, userId) => {
  const task = await Task.findOneAndDelete({ _id: taskId, userId });

  if (!task) {
    const err = new Error("Task not found");
    err.statusCode = 404;
    throw err;
  }
};

export const deleteAllTasksService = async (userId) => {
  await Task.deleteMany({ userId });
};
