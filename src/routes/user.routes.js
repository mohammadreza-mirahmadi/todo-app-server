import { Router } from "express";
import {
  deleteUser,
  getAllTasksOfUser,
  getProfile,
  updateUser,
} from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
  login,
  register,
  forgotPassword,
} from "../controllers/auth.controller.js";
import {
  validateLogin,
  validateRegister,
} from "../validators/auth.validator.js";
import { validateUpdateUser } from "../validators/user.validator.js";

const router = Router();

router.get("/profile", authMiddleware, getProfile); // Used in AuthGate.jsx (on app load, restore session from localstorage token)
router.get("/:id/tasks", authMiddleware, getAllTasksOfUser); // Used in _ (defined but not used in client)
router.post("/", validateRegister, register); // Used in RegisterPage.jsx (Sign Up From)
router.post("/login", validateLogin, login); // Used in LoginPage.jsx (Sign In From)
router.post("/forgot-password", forgotPassword); // Used in LoginPage.jsx (Forgot Password Form)
router.put("/me", authMiddleware, validateUpdateUser, updateUser); // Used in ProfilePage.jsx (edit any profile feild)
router.delete("/:id", authMiddleware, deleteUser); // Used in _ (defined but not used in client)

export default router;
