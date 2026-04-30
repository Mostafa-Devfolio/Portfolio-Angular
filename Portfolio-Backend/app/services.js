import express from 'express';
import upload from '../utilities/upload.js';
import mongoose from 'mongoose';
import z from 'zod';

const router = express();

const servicesSchema = new mongoose.Schema({
    banner: {
        header: String,
        desc: String
    },
    services: [
        {
            title: String,
            desc: String,
            icon: String,
            color: String
        }
    ]
});

const Services = mongoose.model("Services", servicesSchema);

const servicesZodSchema = z.object({
  banner: z
    .object({
      header: z.string().optional(),
      desc: z.string().optional(),
    })
    .optional(),
  services: z
    .array(
      z.object({
        title: z.string().optional(),
        desc: z.string().optional(),
        icon: z.string().optional(),
        color: z.string().optional(),
      }),
    )
    .optional(),
});


const validationData = (req, res, next) => {
    try {
        aboutZodSchema.parse(req.body)
        next();
    } catch (err) {
        return res.status(400).json({
            message: 'Validation Data Error',
            errors: err.message
        })
    }
}

router.get('/', async (req, res) => {
    try {
        const servicesData = await Services.findOne({});
        res.status(200).json(servicesData);
    } catch (err) {
        res.status(400).send(err.message);
    }
});

router.post('/', async (req, res) => {
    try {
        let servicesData = await Services.findOne({});
        if (!servicesData) {
            servicesData = new Services({});
        }
        const { banner, services } = req.body;
        if (banner) {
            if (!servicesData.banner) {
                servicesData.banner = {}
            }
            if (banner.header) {
                servicesData.banner.header = banner.header;
            }
            if (banner.desc) {
                servicesData.banner.desc = banner.desc;
            }
        }
        if (services) {
            if (!servicesData.services) {
                servicesData.services = [];
            };
            services.forEach((e) => {
                servicesData.services.push({
                    title: e.title,
                    desc: e.desc,
                    icon: e.icon,
                    color: e.color,
                });
            });
        }

        await servicesData.save();
        res.status(200).json(servicesData);
    } catch (err) {
        res.status(400).send(err.message);
    }
});

export default router;