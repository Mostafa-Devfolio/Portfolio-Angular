import express from "express";
import mongoose from "mongoose";
import upload from "../utilities/upload.js";
import z from "zod";

const router = express.Router();

const workSchema = new mongoose.Schema({
  banner: {
    header: {
      type: String,
    },
    content: {
      type: String,
    },
    img: {
      type: [String],
    },
  },
  projects: [
    {
      id: Number,
      title: {
        type: String,
        required: true,
      },
      desc: {
        type: String,
        required: true,
      },
      tech: [String],
      url: {
        type: String,
        required: true,
      },
      img: {
        type: String,
        required: false,
      },
      isDeleted: {
        type: Boolean,
      },
    },
  ],
});

const Work = mongoose.model("Work", workSchema);

const workZodSchema = z.object({
  banner: z
    .object({
      header: z.string().optional(),
      content: z.string().optional(),
    })
    .optional(),
  projects: z.array(
    z.object({
      id: z.number(),
      title: z.string().optional(),
      desc: z.string().optional(),
      tech: z.array(z.string().optional()).optional(),
      url: z.string().optional(),
      isDeleted: z.boolean().optional(),
    }),
  ),
});

const validationData = (req, res, next) => {
  try {
    workZodSchema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({
      message: "Validation Data Field",
      errors: err.errors,
    });
  }
};

router.get("/", async (req, res) => {
  try {
    const workSchemaa = await Work.findOne({});
    res.status(200).json(workSchemaa);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.post("/", upload.single("img"), validationData, async (req, res) => {
  try {
    const { banner, projects } = req.body;

    const imgFilename = req.file ? req.file.filename : null;

    let workData = await Work.findOne({});
    if (!workData) workData = new Work({});

    if (banner) {
      if (!workData.banner) workData.banner = {};
      if (banner.header) workData.banner.header = banner.header;
      if (banner.content) workData.banner.content = banner.content;
      if (imgFilename) workData.banner.img = [imgFilename];
    }

    if (projects && Array.isArray(projects)) {
      projects.forEach((project) => {
        workData.projects.push({
          title: project.title,
          desc: project.desc,
          url: project.url,
          tech: project.tech,
          img: imgFilename || project.img || "",
          isDeleted: project.isDeleted || false,
        });
      });
    }

    await workData.save();
    res.status(200).json(workData);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.put("/:id", upload.single("img"), validationData, async (req, res) => {
    try {
        const id = req.params.id;
        const { title, desc, url, isDeleted } = req.body;
        const workData = await Work.findByIdAndUpdate(id, {});

    if (!workData) return res.status(404).send("Project not found");

    const project = workData.projects.id(req.params.id);

    Object.assign(project, req.body);

    if (req.file) {
      project.img = req.file.filename;
    }

    await workData.save();

    res.status(200).json(workData);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const workSchemaa = await Work.findByIdAndDelete(id);
    res.status(200).json(workSchemaa);
  } catch (err) {
    res.status(400).json(err.message);
  }
});

export default router;
