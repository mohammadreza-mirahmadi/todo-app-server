import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import asyncHandler from "./async.middleware.js";

const authMiddleware = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    const err = new Error("Not authenticated");
    err.statusCode = 401;
    return next(err);
  }

  const token = authHeader.split(" ")[1];

  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  // verify = بررسی اعتبار توکن

  const user = await User.findById(decoded.id);

  if (!user) {
    const err = new Error("User not found");
    err.statusCode = 401;
    return next(err);
  }

  req.user = {
    id: user._id,
    email: user.email,
  };
  // req.user = اطلاعات کاربر لاگین‌شده

  next();
});

export default authMiddleware;
