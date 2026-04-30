import express from 'express';
import mongoose from 'mongoose';
import upload from '../utilities/upload.js';
import { z } from 'zod';


const router = express.Router();

const bannerSchema = new mongoose.Schema({
    title: {
        type: String
    },
  img: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["Home", "Work", "About"],
    required: true,
    },
    isDeleted: {
        type: Boolean,
      default: false,
  }
});


const Banner = mongoose.model('Banner', bannerSchema);

const bannerZodSchema = z.object({
  title: z.string().min(5, "5 Characters at least needed for the title"),
  img: z.string().min(1, "1 Image needed at least"),
  type: z.string().min(1, "1 must be selected for type"),
  isDeleted: z.boolean()
});

const validationData = (req, res, next) => {
  try {
    bannerZodSchema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({
      message: "Validation Data Failed",
      errors: err.errors
    })
  }
}

router.get('/', async (req, res) => {
    try {
        const { type } = req.query;
        const Banners = await Banner.find({ type: type });
        res.status(200).json(Banners);
    } catch (err) {
        res.status(400).send(err.message)
    }
})

router.post('/', validationData, upload.single('img'), async (req, res) => {
    try {
        const { title, type, isDeleted } = req.body;
        const img = req.file ? req.file.filename : null;
        const Banners = await Banner.create({ title, img, type, isDeleted });
        res.status(200).json(Banners);
    } catch (err) {
        res.status(400).send(err.message);
    }
})

router.put("/:id", validationData, upload.single("img"), async (req, res) => {
    try {
    const id = req.params.id;
    const { title, type, isDeleted } = req.body;
    const img = req.file?.filename ?? req.file?.filename;
    const Banners = await Banner.findByIdAndUpdate(id, { title, img, type, isDeleted }, {new: true});
    res.status(200).json(Banners);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.delete("/:id", async (req, res) => {
    try {
    const id = req.params.id;
    const Banners = await Banner.findByIdAndDelete(id);
    res.status(200).json(Banners);
  } catch (err) {
    res.status(400).send(err.message);
  }
});


export default router;