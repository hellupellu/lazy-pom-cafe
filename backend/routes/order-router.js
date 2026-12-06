import express from "express";
import { body, param, query } from "express-validator";
import {
  postOrder,
  getMyOrders,
  getOrders,
  getOrderCounts,
  patchOrderStatus,
  getTopProducts,
} from "../controllers/order-controller.js";
import {
  authenticateToken,
  optionalAuthenticateToken,
  requireAdmin,
} from "../middlewares/authentication.js";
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
  optionalAuthenticateToken,
  body("name").trim().notEmpty().isLength({ max: 100 }),
  body("phone").trim().notEmpty().isLength({ max: 20 }),
  body("pickupDate").matches(/^\d{4}-\d{2}-\d{2}$/),
  body("pickupTime")
    .customSanitizer((value) =>
      typeof value === "string" ? value.replace(/\s*[-—–]\s*/, "–") : value,
    )
    .isIn(pickupTimes),
  body("items").isArray({ min: 1 }),
  body("items.*.product_id").isInt({ min: 1 }).toInt(),
  body("items.*.quantity").isInt({ min: 1, max: 100 }).toInt(),
  validationErrors,
  postOrder,
);

const STATUSES = ["new", "ready", "collected", "cancelled"];
'orderRouter.get("/my", authenticateToken, getMyOrders);

orderRouter.get(
  "/",
  authenticateToken,
  requireAdmin,
  query("status").optional().isIn(STATUSES),
  validationErrors,
  getOrders,
);

orderRouter.get("/counts", authenticateToken, requireAdmin, getOrderCounts);

orderRouter.get(
  "/top-products",
  authenticateToken,
  requireAdmin,
  query("limit").optional().isInt({ min: 1, max: 20 }).toInt(),
  validationErrors,
  getTopProducts,
);

orderRouter.patch(
  "/:id/status",
  authenticateToken,
  requireAdmin,
  param("id").isInt({ min: 1 }).toInt(),
  body("status").isIn(STATUSES),
  validationErrors,
  patchOrderStatus,
);

export default orderRouter;
