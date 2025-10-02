import { Router } from "express";
import {
  listProjects,
  getProject,
  listProjectsAdmin,
  getProjectAdmin,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";
import { authenticateToken, requireAdmin } from "../middleware/auth.js";

const router = Router();

// Public
router.get("/", listProjects);
router.get("/:id", getProject);

// Admin
router.get("/admin/all", authenticateToken, requireAdmin, listProjectsAdmin);
router.get("/admin/:id", authenticateToken, requireAdmin, getProjectAdmin);
router.post("/", authenticateToken, requireAdmin, createProject);
router.put("/:id", authenticateToken, requireAdmin, updateProject);
router.delete("/:id", authenticateToken, requireAdmin, deleteProject);

export default router;


