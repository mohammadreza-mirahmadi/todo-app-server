import asyncHandler from "../middlewares/async.middleware.js";
import sendResponse from "../utils/sendResponse.js";
import {
  createDirectoryService,
  deleteAllDirectoriesService,
  deleteDirectoryService,
  getAllDirectoriesService,
  getAllTasksOfDirectoryService,
  updateDirectoryService,
} from "../services/directory.service.js";

export const getAllDirectories = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const dirs = await getAllDirectoriesService(userId);

  sendResponse(res, {
    statusCode: 200,
    message: "Directories fetched.",
    data: dirs,
  });
});

export const getAllTasksOfDirectory = asyncHandler(async (req, res) => {
  const { dirId } = req.params;
  const userId = req.user.id;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const tasks = await getAllTasksOfDirectoryService(dirId, page, limit, userId);
  const { data, pagination } = tasks;

  sendResponse(res, {
    statusCode: 200,
    message: "Tasks fetched.",
    data: data,
    pagination: pagination,
  });
});

export const createDirectory = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const dir = await createDirectoryService({ ...req.body, userId: userId });

  sendResponse(res, {
    statusCode: 201,
    message: "Directory created.",
    data: dir,
  });
});

export const updateDirectory = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { id: dirId } = req.params;
  const dir = await updateDirectoryService(dirId, userId, req.body);

  sendResponse(res, {
    statusCode: 200,
    message: "Directory updated.",
    data: dir,
  });
});

export const deleteDirectory = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { id: dirId } = req.params;
  await deleteDirectoryService(dirId, userId);

  sendResponse(res, { statusCode: 200, message: "Directory deleted." });
});

export const deleteAllDirectories = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  await deleteAllDirectoriesService(userId);

  sendResponse(res, { statusCode: 200, message: "Directory deleted." });
});
