import express from "express";
import authRouter from "./auth-router.js";
import productRouter from "./product-router.js";
import allergenRouter from "./allergen-router.js";
import orderRouter from "./order-router.js";
import feedbackRouter from "./feedback-router.js";
import hslRouter from "./HSL-router.js";
import galleryRouter from "./gallery-router.js";

console.log("INDEX ROUTER LOADED");
const router = express.Router();

router.use("/auth", authRouter);
router.use("/hsl", hslRouter);
router.use("/products", productRouter);
router.use("/allergens", allergenRouter);
router.use("/orders", orderRouter);
router.use("/feedbacks", feedbackRouter);
router.use("/gallery", galleryRouter);

export default router;
