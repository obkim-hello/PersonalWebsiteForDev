import Project from "../models/Project.js";
import mongoose from "mongoose";

export async function listProjects(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, data: [], message: "Database not connected - returning empty results" });
    }
    const { page = 1, limit = 10, category, featured, search } = req.query;
    const filter = { status: "published" };
    if (category) filter.category = category;
    if (featured !== undefined) filter.featured = featured === "true";
    if (search) filter.$text = { $search: search };
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const projects = await Project.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)).lean();
    const total = await Project.countDocuments(filter);
    res.json({ success: true, data: projects, pagination: { current: parseInt(page), pages: Math.ceil(total / parseInt(limit)), total } });
  } catch (error) {
    next(error);
  }
}

export async function getProject(req, res, next) {
  try {
    const project = await Project.findOne({ _id: req.params.id, status: "published" }).lean();
    if (!project) return res.status(404).json({ success: false, error: { message: "Project not found" } });
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
}

export async function listProjectsAdmin(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, data: [], message: "Database not connected - returning empty results" });
    }
    const { page = 1, limit = 10, category, status, featured, search } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;
    if (featured !== undefined) filter.featured = featured === "true";
    if (search) filter.$text = { $search: search };
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const projects = await Project.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)).lean();
    const total = await Project.countDocuments(filter);
    res.json({ success: true, data: projects, pagination: { current: parseInt(page), pages: Math.ceil(total / parseInt(limit)), total } });
  } catch (error) {
    next(error);
  }
}

export async function getProjectAdmin(req, res, next) {
  try {
    const project = await Project.findById(req.params.id).lean();
    if (!project) return res.status(404).json({ success: false, error: { message: "Project not found" } });
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
}

export async function createProject(req, res, next) {
  try {
    const created = await Project.create(req.body);
    res.status(201).json({ success: true, data: created });
  } catch (error) {
    next(error);
  }
}

export async function updateProject(req, res, next) {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ success: false, error: { message: "Project not found" } });
    res.json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, error: { message: "Project not found" } });
    res.json({ success: true, message: "Project deleted" });
  } catch (error) {
    next(error);
  }
}

export default { listProjects, getProject, listProjectsAdmin, getProjectAdmin, createProject, updateProject, deleteProject };


