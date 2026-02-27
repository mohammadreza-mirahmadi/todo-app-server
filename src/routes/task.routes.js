import { Router } from "express";
import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
  deleteAllTasks,
} from "../controllers/task.controller.js";
import {
  validateCreateTask,
  validateUpdateTask,
} from "../validators/task.validator.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = Router();

router.use(authMiddleware); // Protect all routes below

router.get("/", getAllTasks); // Used in AppLayout.jsx (on mount, fetches all tasks for the logged-in user)
router.post("/", validateCreateTask, createTask); // Used in TaskFormDialog.jsx (when user submits the "Add a Task" form)
router.put("/:id", validateUpdateTask, updateTask); // Used in TaskFormDialog.jsx (edit mode), TaskButtons.jsx (toggle complete/important)
router.delete("/", deleteAllTasks); // Used in DeleteAllDataDialog.jsx, ProgressMobile.jsx (Delete All Data button)
router.delete("/:id", deleteTask); // Used in TaskButtons.jsx (trash icon → DeleteTaskDialog confirm)

export default router;
