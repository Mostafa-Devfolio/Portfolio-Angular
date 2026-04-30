import express from "express";
import mongoose from "mongoose";
import { z } from "zod";

const router = express.Router();

const homeSchema = new mongoose.Schema({
  banner: {
    name: {
      type: String,
      required: true,
    },
    work: {
      type: [String],
      required: true,
    },
    buttonName: {
      type: String,
      required: true,
    },
  },
  about: {
    img: {
      type: String,
      required: false,
    },
    desc: {
      type: String,
      required: true,
    },
  },
  languages: [
    {
      icon: {
        type: String,
        required: false,
      },
      title: {
        type: String,
        required: true,
      },
      skills: {
        type: [String],
        required: true,
      },
    },
  ],
});

const Home = mongoose.model("Home", homeSchema);

const homeZodSchema = z.object({
  banner: z
    .object({
      name: z.string().optional(),
      work: z.array(z.string().optional()),
      buttonName: z.string().optional(),
    })
    .optional(),
  about: z
    .object({
      img: z.string().optional(),
      desc: z.string().optional(),
    })
    .optional(),
  languages: z
    .array(
      z.object({
        icon: z.string().optional(),
        title: z.string().optional(),
        skills: z.array(z.string().optional()),
      }),
    )
    .optional(),
  addLanguage: z
    .object({
      icon: z.string().optional(),
      title: z.string().optional(),
      skills: z.array(z.string().optional()),
    })
    .optional(),
});

const validationData = (req, res, next) => {
  try {
    homeZodSchema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({
      message: "Data validation failed",
      errors: err.errors,
    });
  }
};

router.get("/", async (req, res) => {
  try {
    const myHome = await Home.findOne({});
    res.status(200).json(myHome);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.post("/", validationData, async (req, res) => {
  try {
    console.log(req.body)
    const { banner, about, languages } = req.body;
    const myHomeData = await Home.findOne({});
    console.log(myHomeData)

    if (!myHomeData) {
      myHomeData = new Home({})
    }
    if (banner) {
      if (!myHomeData.banner) {
        myHomeData.banner = {};
      }
      if (banner.name) {
        myHomeData.banner.name = banner.name;
      }
      if (banner.work) {
        myHomeData.banner.work = banner.work;
      }
      if (banner.buttonName) {
        myHomeData.banner.buttonName = banner.buttonName;
      }
    }
    if (about) {
      if (!about) {
        myHomeData.about = {}
      }
      if (about.desc) {
        myHomeData.about.desc = about.desc
      }
    }
    if (languages) {
      if (!languages) {
        myHomeData.languages = []
      }
      languages.forEach(language => {
        myHomeData.languages.push({
          icon: language.icon,
          title: language.title,
          skills: language.skills
        });
      });
    }
    await myHomeData.save();
    res.status(200).json(myHomeData);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.put("/", validationData, async (req, res) => {
  try {
    const myCurrentHome = await Home.findOne({});
    if (!myCurrentHome) {
      myCurrentHome = new Home({});
    }

    const { banner, about, languages, addLanguage } = req.body;
    if (banner) {
      myCurrentHome.banner = banner;
    }
    if (about) {
      myCurrentHome.about = about;
    }
    if (languages) {
      myCurrentHome.languages = languages;
    }
    if (addLanguage) {
      myCurrentHome.languages.push(addLanguage);
    }

    await myCurrentHome.save();
    res.status(200).json(myCurrentHome);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

export default router;
