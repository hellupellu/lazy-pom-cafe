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

/**
 * @api {post} /api/v1/orders Create an order
 * @apiName CreateOrder
 * @apiGroup Orders
 * @apiDescription Create a pickup order as a guest or logged in customer.
 * @apiHeader {String} [Authorization] Optional Bearer token.
 * @apiBody {String} name Customer name.
 * @apiBody {String} phone Customer phone number.
 * @apiBody {String} pickupDate Pickup date in YYYY-MM-DD format.
 * @apiBody {String} pickupTime Selected pickup time slot.
 * @apiBody {Object[]} items Ordered products.
 * @apiBody {Number} items.product_id Product ID.
 * @apiBody {Number} items.quantity Product quantity, from 1 to 100.
 * @apiSuccess {Number} orderId New order ID.
 * @apiSuccess {Number} totalPrice Total order price.
 */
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

/**
 * @api {get} /api/v1/orders/my Get customer orders
 * @apiName GetMyOrders
 * @apiGroup Orders
 * @apiPermission authenticated
 * @apiHeader {String} Authorization Bearer token.
 * @apiDescription Get the logged in customer's order history.
 */
orderRouter.get("/my", authenticateToken, getMyOrders);

/**
 * @api {get} /api/v1/orders Get all orders
 * @apiName GetOrders
 * @apiGroup Orders
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiQuery {String} [status] Optional order status filter.
 * @apiDescription Get customer orders for admin.
 */
orderRouter.get(
  "/",
  authenticateToken,
  requireAdmin,
  query("status").optional().isIn(STATUSES),
  validationErrors,
  getOrders,
);

/**
 * @api {get} /api/v1/orders/counts Get order counts
 * @apiName GetOrderCounts
 * @apiGroup Orders
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiDescription Get the number of orders grouped by status.
 */
orderRouter.get("/counts", authenticateToken, requireAdmin, getOrderCounts);

/**
 * @api {get} /api/v1/orders/top-products Get top products
 * @apiName GetTopProducts
 * @apiGroup Orders
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiQuery {Number} [limit=5] Maximum number of products, from 1 to 20.
 * @apiDescription Get the most ordered products and their total sales.
 */
orderRouter.get(
  "/top-products",
  authenticateToken,
  requireAdmin,
  query("limit").optional().isInt({ min: 1, max: 20 }).toInt(),
  validationErrors,
  getTopProducts,
);

/**
 * @api {patch} /api/v1/orders/:id/status Update order status
 * @apiName UpdateOrderStatus
 * @apiGroup Orders
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiParam {Number} id Order ID.
 * @apiBody {String} status New status: new, ready, collected or cancelled.
 * @apiSuccess {String} message Success message.
 */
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
