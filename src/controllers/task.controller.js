import asyncHandler from "../middlewares/async.middleware.js";
import sendResponse from "../utils/sendResponse.js";
import Task from "../models/task.model.js";
import {
  createTaskService,
  deleteTaskService,
  deleteAllTasksService,
  updateTaskService,
} from "../services/task.service.js";

export const getAllTasks = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 500);

  const skip = (page - 1) * limit;
  const total = await Task.countDocuments({ userId });

  const tasks = await Task.find({ userId }).skip(skip).limit(limit).lean();

  sendResponse(res, {
    statusCode: 200,
    message: "Tasks fetched.",
    data: tasks,
    pagination: { total, page, limit },
  });
});

export const createTask = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const task = await createTaskService({ ...req.body, userId: userId });

  sendResponse(res, { statusCode: 201, message: "Task created.", data: task });
});

export const updateTask = asyncHandler(async (req, res) => {
  const { id: taskId } = req.params;
  const userId = req.user.id;
  const task = await updateTaskService(req.body, taskId, userId);

  sendResponse(res, { statusCode: 200, message: "Task updated.", data: task });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const { id: taskId } = req.params;
  const userId = req.user.id;
  await deleteTaskService(taskId, userId);

  sendResponse(res, { statusCode: 200, message: "Task deleted." });
});

export const deleteAllTasks = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  await deleteAllTasksService(userId);

  sendResponse(res, { statusCode: 200, message: "Task deleted." });
});
