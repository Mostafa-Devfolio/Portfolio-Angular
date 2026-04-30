import express from "express";
import mongoose from "mongoose";
import upload from "../utilities/upload.js";
import { z } from "zod";

const router = express.Router();

const formSchema = new mongoose.Schema({
  contactForm: {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
  },
});

const contactSchema = new mongoose.Schema({
  banner: {
    header: {
      type: String,
    },
    content: {
      type: String,
    },
  },
  details: {
    header: String,
    details: String,
    email: String,
  },
  locationMe: {
    header: String,
    details: String,
    location: String,
  },
});

const ContactForm = mongoose.model("ContactForm", formSchema);
const Contact = mongoose.model("Contact", contactSchema);

const formZodSchema = z.object({
  contactForm: z.object({
    name: z.string().min(3, "3 Characters at least needed for name"),
    email: z.string().regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    subject: z.string().min(10, "10 Characters at least needed for subject"),
    message: z.string().min(40, "40 Characters at least needed for message"),
  }),
});

const contactZodSchema = z.object({
  banner: z
    .object({
      header: z.string().optional(),
      content: z.string().optional(),
    })
    .optional(),
  details: z
    .object({
      header: z.string().optional(),
      details: z.string().optional(),
      email: z
        .string()
        .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    })
    .optional(),
  locationMe: z
    .object({
      header: z.string().optional(),
      details: z.string().optional(),
      location: z.string().optional(),
    })
    .optional(),
});

const ValidationFormData = (req, res, next) => {
  try {
    formZodSchema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({
      message: "Form Validation Data Error",
      errors: err.errors,
    });
  }
};

const validationData = (req, res, next) => {
  try {
    contactZodSchema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({
      message: "Validation Data Failed",
      errors: err.errors,
    });
  }
};

router.get("/", async (req, res) => {
  try {
    const contactData = await Contact.findOne({});
    res.status(200).json(contactData);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.post("/form", ValidationFormData, async (req, res) => {
  try {
    let contactData = await ContactForm.findOne({});
    const { contactForm } = req.body;
    if (contactForm) {
      if (!contactForm) {
        contactData.contactForm = {};
      }
      if (contactForm.name) {
        contactData.contactForm.name = contactForm.name;
      }
      if (contactForm.email) {
        contactData.contactForm.email = contactForm.email;
      }
      if (contactForm.subject) {
        contactData.contactForm.subject = contactForm.subject;
      }
      if (contactForm.message) {
        contactData.contactForm.message = contactForm.message;
      }
    }
    await contactData.save();
    res.status(200).json(contactData);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.post("/", validationData, async (req, res) => {
  try {
    const { banner, details, locationMe } = req.body;
    let contactData = await Contact.findOne({}); 
    if (!contactData) {
      contactData = new Contact({});
    }
    if (banner) {
      if (!banner) {
        contactData.banner = {}
      }
      if (banner.header) {
        contactData.banner.header = banner.header;
      }
      if (banner.content) {
        contactData.banner.content = banner.content;
      }
    }

    if (details) {
      if (!details) {
        contactData.details = {}
      }
      if (details.header) {
        contactData.details.header = details.header
      }
      if (details.details) {
        contactData.details.details = details.details
      }
      if (details.email) {
        contactData.details.email = details.email;
      }
    }

    if (locationMe) {
      if (!locationMe) {
        contactData.locationMe = {};
      }
      if (locationMe.header) {
        contactData.locationMe.header = locationMe.header
      }
      if (locationMe.details) {
        contactData.locationMe.details = locationMe.details
      }
      if (locationMe.location) {
        contactData.locationMe.location = locationMe.location
      }
    }
    await contactData.save();
    res.status(200).json(contactData);

  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.put("/", upload.single("img"), validationData, async (req, res) => {
  try {
    let contactData = await About.findOne({});
    const { banner, contactForm, details, locationMe } = req.body;
    const img = req.file ?? req.file?.filename;
    if (!contactData) {
      contactData = new Contact({});
    }
    if (banner) {
      contactData.banner = banner;
    }
    if (img) {
      contactData.banner.img.push(img);
    }
    if (contactForm) {
      contactData.contactForm = contactForm;
    }
    if (details) {
      contactData.details = details;
    }
    if (locationMe) {
      contactData.locationMe = locationMe;
    }
    await contactData.save();
    res.status(200).json(contactData);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

export default router;
