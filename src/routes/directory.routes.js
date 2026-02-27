import { Router } from "express";
import {
  getAllDirectories,
  getAllTasksOfDirectory,
  createDirectory,
  updateDirectory,
  deleteDirectory,
  deleteAllDirectories,
} from "../controllers/directory.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
  validateCreateDirectory,
  validateUpdateDirectory,
} from "../validators/directory.validator.js";

const router = Router();

router.use(authMiddleware); // Protect all routes below

router.get("/", getAllDirectories); // Used in AppLayout.jsx (on mount, fetches all directories alongside tasks)
router.get("/:dirId/tasks", getAllTasksOfDirectory); // Used in _ (defined but not used in client)
router.post("/", validateCreateDirectory, createDirectory); // Used in Directories.jsx ("+New" button in sidebar)
router.put("/:id", validateUpdateDirectory, updateDirectory); // Used in DirectoryEdit.jsx ("edit icon" button for directories in sidebar)
router.delete("/", deleteAllDirectories); // Used in DeleteAllDataDialog.jsx, ProgressMobile.jsx (Delete All Data button)
router.delete("/:id", deleteDirectory); // Used in DirectoryEdit.jsx ("delete icon" button for directories in sidebar)

export default router;
