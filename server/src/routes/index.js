import { Router } from "express";
import projectsRouter from "./projects.js";
import authRouter from "./auth.js";
import resumeRouter from "./resume.js";

const router = Router();

router.get("/health", (req, res) => {
  res.json({ success: true, message: "API is healthy" });
});

router.use("/projects", projectsRouter);
router.use("/auth", authRouter);
router.use("/resume", resumeRouter);

export default router;


