import e from "express";
import express from "express";
import mongoose from "mongoose";
import { email, z } from "zod";

const router = express.Router();

const headFootSchema = new mongoose.Schema({
  title: {
    type: String,
  },
  desc: {
    type: String,
  },
  rights: {
    type: String,
  },
  email: {
    type: String,
  },
  location: {
    type: String,
  },
  social: {
    linkedin: String,
    fiverr: String,
    website: String,
    github: String,
  },
});

const HeadFoot = mongoose.model("HeadFoot", headFootSchema);

const headFootZodSchema = z.object({
  title: z.string().min(3, "3 Characters at least need for title").optional(),
  desc: z
    .string()
    .min(10, "10 Characters at least needed for description")
    .optional(),
  rights: z
    .string()
    .min(3, "3 Characters at least needed for rights")
    .optional(),
  email: z
    .string()
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
    .optional(),
  location: z
    .string()
    .optional(),
  social: z
    .object({
      linkedin: z.string(),
      fiverr: z.string(),
      website: z.string(),
      github: z.string(),
    })
    .optional(),
});

const validationData = (req, res, next) => {
  try {
    headFootZodSchema.parse(req.body);
    next();
  } catch (err) {
    res.status(400).json({
      message: "Data Validation Field",
      errors: err.errors,
    });
  }
};

router.get("/", async (req, res) => {
  try {
    const myHeadFoot = await HeadFoot.findOne({});
    res.status(200).json(myHeadFoot);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.post("/", validationData, async (req, res) => {
  try {
    const { title, desc, rights, email, location, social } = req.body;
    const myHeadFoot = await HeadFoot.findOneAndUpdate(
      {},
      { title, desc, rights, email, location, social },
      { upsert: true, new: true, runValidators: true },
    );
    res.status(200).json(myHeadFoot);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.put("/", validationData, async (req, res) => {
  try {
    const myHeadFoot = await HeadFoot.findOne({});
    if (!myHeadFoot) {
      myHeadFoot = new HeadFoot({});
    }
    const { title, desc, rights, email, location, social } = req.body;
    if (title) {
      myHeadFoot.title = title;
    }
    if (desc) {
      myHeadFoot.desc = desc;
    }
    if (rights) {
      myHeadFoot.rights = rights;
    }
    if (email) {
      myHeadFoot.email = email;
    }
    if (location) {
      myHeadFoot.location = location;
    }
    if (social) {
      myHeadFoot.social = social;
      }
      
      await myHeadFoot.save();
      res.status(200).json(myHeadFoot);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

export default router;
