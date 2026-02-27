import asyncHandler from "../middlewares/async.middleware.js";
import sendResponse from "../utils/sendResponse.js";
import {
  deleteUserService,
  getAllTasksOfUserService,
  getProfileService,
  updateUserService,
} from "../services/user.service.js";

export const getAllTasksOfUser = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const tasks = await getAllTasksOfUserService(userId, page, limit);
  const { data, pagination } = tasks;

  sendResponse(res, {
    statusCode: 200,
    message: "Tasks fetched successfully.",
    data: data,
    pagination: pagination,
  });
});

export const updateUser = asyncHandler(async (req, res) => {
  const id = req.user.id;
  const user = await updateUserService(id, req.body);

  sendResponse(res, { statusCode: 200, message: "User updated.", data: user });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const id = req.user.id;
  await deleteUserService(id);

  sendResponse(res, { statusCode: 200, message: "User deleted." });
});

export const getProfile = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const user = await getProfileService(userId);

  sendResponse(res, {
    statusCode: 200,
    message: "Profile fetched.",
    data: { user, token: req.headers.authorization?.split(" ")[1] },
  });
});
