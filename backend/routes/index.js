import express from "express";
import authRouter from "./auth-router.js";
import productRouter from "./product-router.js";
import allergenRouter from "./allergen-router.js";

console.log("INDEX ROUTER LOADED");
const router = express.Router();

router.use("/auth", authRouter);
router.use("/products", productRouter);
router.use("/allergens", allergenRouter);

export default router;
