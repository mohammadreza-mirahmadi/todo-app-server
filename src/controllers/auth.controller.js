import asyncHandler from "../middlewares/async.middleware.js";
import {
  registerService,
  loginService,
  forgotPasswordService,
} from "../services/auth.service.js";
import sendResponse from "../utils/sendResponse.js";

export const register = asyncHandler(async (req, res) => {
  const user = await registerService(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "User registered successfully",
    data: user,
  });
});

export const login = asyncHandler(async (req, res) => {
  const { user, token } = await loginService(req.body);

  sendResponse(res, {
    message: "Login successful",
    data: { user, token },
  });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    const err = new Error("Email is required.");
    err.statusCode = 400;
    throw err;
  }

  await forgotPasswordService(email);

  sendResponse(res, {
    statusCode: 200,
    message: "A temporary password has been sent to your email.",
  });
});
