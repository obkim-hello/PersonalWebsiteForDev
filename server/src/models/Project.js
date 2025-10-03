import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    shortDescription: {
      type: String,
      required: [true, "Short description is required"],
      maxlength: [500, "Short description cannot exceed 500 characters"],
    },
    technologies: [
      {
        type: String,
        trim: true,
      },
    ],
    category: {
      type: String,
      required: [true, "Project category is required"],
      enum: ["web", "mobile", "desktop", "data-science", "ai", "game", "other"],
      default: "other",
    },
    status: {
      type: String,
      enum: ["published", "draft", "archived"],
      default: "draft",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    media: {
      images: [
        {
          url: {
            type: String,
            required: true,
          },
          alt: {
            type: String,
            default: "",
          },
          caption: {
            type: String,
            default: "",
          },
          order: {
            type: Number,
            default: 0,
          },
        },
      ],
      videos: [
        {
          url: {
            type: String,
            required: true,
          },
          thumbnail: {
            type: String,
            default: "",
          },
          title: {
            type: String,
            default: "",
          },
          duration: {
            type: Number,
            default: 0,
          },
        },
      ],
      codeSnippets: [
        {
          language: {
            type: String,
            required: true,
          },
          code: {
            type: String,
            required: true,
          },
          title: {
            type: String,
            default: "",
          },
          description: {
            type: String,
            default: "",
          },
        },
      ],
    },
    links: {
      liveDemo: {
        type: String,
        default: "",
      },
      github: {
        type: String,
        default: "",
      },
      documentation: {
        type: String,
        default: "",
      },
    },
    seo: {
      metaTitle: {
        type: String,
        maxlength: [60, "Meta title cannot exceed 60 characters"],
      },
      metaDescription: {
        type: String,
        maxlength: [160, "Meta description cannot exceed 160 characters"],
      },
      keywords: [
        {
          type: String,
          trim: true,
        },
      ],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes for better query performance
projectSchema.index({ status: 1, createdAt: -1 });
projectSchema.index({ category: 1, status: 1 });
projectSchema.index({ featured: 1, status: 1 });
projectSchema.index({ technologies: 1 });
projectSchema.index({
  title: "text",
  description: "text",
  shortDescription: "text",
});

// Virtual for formatted creation date
projectSchema.virtual("formattedCreatedAt").get(function () {
  return this.createdAt.toLocaleDateString();
});

// Virtual for formatted updated date
projectSchema.virtual("formattedUpdatedAt").get(function () {
  return this.updatedAt.toLocaleDateString();
});

// Pre-save middleware to set default SEO values
projectSchema.pre("save", function (next) {
  if (!this.seo.metaTitle) {
    this.seo.metaTitle = this.title;
  }
  if (!this.seo.metaDescription) {
    this.seo.metaDescription = this.shortDescription;
  }
  next();
});

// Static method to get featured projects
projectSchema.statics.getFeatured = function () {
  return this.find({ status: "published", featured: true })
    .sort({ createdAt: -1 })
    .limit(6);
};

// Static method to get projects by category
projectSchema.statics.getByCategory = function (category, limit = 10) {
  return this.find({ status: "published", category })
    .sort({ createdAt: -1 })
    .limit(limit);
};

// Static method to search projects
projectSchema.statics.search = function (query, limit = 10) {
  return this.find(
    {
      status: "published",
      $text: { $search: query },
    },
    { score: { $meta: "textScore" } }
  )
    .sort({ score: { $meta: "textScore" } })
    .limit(limit);
};

const Project = mongoose.model("Project", projectSchema);

export default Project;
