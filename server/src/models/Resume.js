import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, maxlength: 500 },
    fileUrl: { type: String, required: true },
    fileName: { type: String, required: true },
    fileSize: { type: Number, required: true },
    mimeType: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    downloadCount: { type: Number, default: 0 },
    version: { type: String, default: "1.0.0" },
  },
  { timestamps: true }
);

resumeSchema.index({ isActive: 1 });
resumeSchema.index({ createdAt: -1 });

export const Resume = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);
export default Resume;


