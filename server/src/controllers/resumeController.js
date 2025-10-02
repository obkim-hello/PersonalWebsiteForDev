import Resume from "../models/Resume.js";

export const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ isActive: true }).sort({ createdAt: -1 }).select("-fileUrl");
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getActiveResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ isActive: true }).sort({ createdAt: -1 });
    if (!resume) return res.status(404).json({ message: "No active resume found" });
    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const createResume = async (req, res) => {
  try {
    const { title, description, fileUrl, fileName, fileSize, mimeType, version } = req.body;
    if (!title || !fileUrl || !fileName || !fileSize || !mimeType) return res.status(400).json({ message: "Required fields missing" });

    await Resume.updateMany({}, { isActive: false });
    const resume = await Resume.create({ title, description, fileUrl, fileName, fileSize, mimeType, version: version || "1.0.0", isActive: true });
    res.status(201).json({ message: "Resume created successfully", resume });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const updateResume = async (req, res) => {
  try {
    const { id } = req.params;
    const resume = await Resume.findByIdAndUpdate(id, { ...req.body, updatedAt: new Date() }, { new: true, runValidators: true });
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json({ message: "Resume updated successfully", resume });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const { id } = req.params;
    const resume = await Resume.findByIdAndDelete(id);
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json({ message: "Resume deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const downloadResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ isActive: true }).sort({ createdAt: -1 });
    if (!resume) return res.status(404).json({ message: "No active resume found" });
    await Resume.findByIdAndUpdate(resume._id, { $inc: { downloadCount: 1 } });
    res.redirect(resume.fileUrl);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


