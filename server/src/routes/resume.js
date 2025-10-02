import express from "express";
import { getResumes, getActiveResume, createResume, updateResume, deleteResume, downloadResume } from "../controllers/resumeController.js";
import { authenticateToken, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Public
router.get("/", getResumes);
router.get("/active", getActiveResume);
router.get("/download", downloadResume);

// Admin
router.post("/", authenticateToken, requireAdmin, createResume);
router.put("/:id", authenticateToken, requireAdmin, updateResume);
router.delete("/:id", authenticateToken, requireAdmin, deleteResume);

export default router;


