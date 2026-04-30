import express from "express";
import mongoose from "mongoose";
import upload from "../utilities/upload.js";
import z from "zod";

const router = express();

const aboutSchema = new mongoose.Schema({
  banner: {
    title: String,
    desc: String,
  },
  about: {
    img: String,
    header: String,
    desc: String,
    expTitle: String,
    exp: [
      {
        expHeader: String,
        expDate: String,
        expDesc: String,
      },
    ],
  },
});

const About = mongoose.model("About", aboutSchema);

const aboutZodSchema = z.object({
  banner: z
    .object({
      title: z.string().optional(),
      desc: z.string().optional(),
    })
    .optional(),
  about: z.object({
    img: z.string().optional(),
    header: z.string().optional(),
    desc: z.string().optional(),
    expTitle: z.string().optional(),
    exp: z
      .array(
        z.object({
          expHeader: z.string().optional(),
          expDate: z.string().optional(),
          expDesc: z.string().optional(),
        }),
      )
      .optional(),
  }),
});

const validationData = (req, res, next) => {
  try {
    aboutZodSchema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({
      message: "Validation Data Failed",
      errors: err.message,
    });
  }
};

router.get("/", async (req, res) => {
  try {
    const about = await About.findOne({});
    res.status(200).json(about);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.post("/", upload.single("img"), validationData, async (req, res) => {
  try {
    const { banner, about } = req.body;
    let aboutData = await About.findOne({});
    if (!aboutData) {
      aboutData = new About({});
    }
    if (banner) {
      if (!aboutData.banner) {
        aboutData.banner = {};
      }
      if (banner.title) {
        aboutData.banner.title = banner.title;
      }
      if (banner.desc) {
        aboutData.banner.desc = banner.desc;
      }
    }
    if (about) {
      if (!aboutData.about) {
        aboutData.about = {};
      }
      if (about.header) {
        aboutData.about.header = about.header;
      }
      if (about.desc) {
        aboutData.about.desc = about.desc;
      }
      if (about.expTitle) {
        aboutData.about.expTitle = about.expTitle;
      }
      if (about.exp) {
        if (!aboutData.about.exp) {
          aboutData.about.exp = [];
        }
        about.exp.forEach((e) => {
          aboutData.about.exp.push({
            expHeader: e.expHeader,
            expDate: e.expDate,
            expDesc: e.expDesc,
          });
        });
      }
      await aboutData.save();
      res.status(200).json(aboutData);
    }
  } catch (err) {
    res.status(400).send(err.message, 'errrrrrrrrrrrrrrr');
  }
});

export default router;
