import express from "express";
import mongoose from "mongoose";
import workRouter from "./app/work.js";
import bannerRouter from "./app/banner.js";
import homeRouter from "./app/home.js";
import headFootRouter from "./app/headfoot.js";
import aboutRouter from './app/about.js';
import serviceRouter from './app/services.js';
import contactRouter from './app/contact.js';
import cors from "cors";

const app = express();
const port = 3002;

app.use(express.json());
app.use("/files", express.static("./uploads"));

app.use(
  cors({
    origin: [
      "http://127.0.0.1:5500",
      "http://localhost:63207",
      "http://localhost:4200",
    ],
  }),
);

mongoose.connect("mongodb://localhost:27017/portfolio").then(() => {
  console.log("Database started");
});

app.use("/about", aboutRouter);
app.use('/contact', contactRouter);
app.use("/banner", bannerRouter);
app.use("/home", homeRouter);
app.use("/work", workRouter);
app.use("/headfoot", headFootRouter);
app.use("/about", aboutRouter);
app.use("/services", serviceRouter);

app.listen(port, () => {
  console.log("Server is started", port);
});
