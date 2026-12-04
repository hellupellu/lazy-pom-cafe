import express from "express";
import { body } from "express-validator";
import { postOrder } from "../controllers/order-controller.js";
import { validationErrors } from "../middlewares/error-handlers.js";

const orderRouter = express.Router();

const pickupTimes = [
  "10:00–11:00",
  "11:00–12:00",
  "12:00–13:00",
  "13:00–14:00",
  "14:00–15:00",
  "15:00–16:00",
  "16:00–17:00",
  "17:00–18:00",
];

orderRouter.post(
  "/",
  body("name").trim().notEmpty().isLength({ max: 100 }),
  body("phone").trim().notEmpty().isLength({ max: 20 }),
  body("pickupDate").matches(/^\d{4}-\d{2}-\d{2}$/),
  body("pickupTime").isIn(pickupTimes),
  body("items").isArray({ min: 1 }),
  body("items.*.product_id").isInt({ min: 1 }).toInt(),
  body("items.*.quantity").isInt({ min: 1, max: 100 }).toInt(),
  validationErrors,
  postOrder,
);

export default orderRouter;
