import {
  createOrder,
  listOrders,
  listMyOrders,
  countOrdersByStatus,
  changeOrderStatus,
  listTopProducts,
} from "../models/order-model.js";

/** Create a new order. */
const postOrder = async (req, res, next) => {
  try {
    const { pickupDate, pickupTime } = req.body;
    const pickup = new Date(`${pickupDate}T${pickupTime.slice(0, 5)}:00`);
    const isWeekend = pickup.getDay() === 0 || pickup.getDay() === 6;

    if (
      Number.isNaN(pickup.getTime()) ||
      pickup <= new Date() ||
      (isWeekend && pickup.getHours() < 12)
    ) {
      const error = new Error("Invalid pickup time");
      error.status = 400;
      return next(error);
    }

    const userId =
      res.locals.user?.role === "customer" ? res.locals.user.user_id : null;

    const order = await createOrder({ ...req.body, userId });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

/** Get the orders for the logged in customer. */
const getMyOrders = async (req, res, next) => {
  try {
    res.json(await listMyOrders(res.locals.user.user_id));
  } catch (error) {
    next(error);
  }
};

/** Get all orders. */
const getOrders = async (req, res, next) => {
  try {
    res.json(await listOrders(req.query.status));
  } catch (error) {
    next(error);
  }
};

/** Get the number of orders by status. */
const getOrderCounts = async (req, res, next) => {
  try {
    res.json(await countOrdersByStatus());
  } catch (error) {
    next(error);
  }
};

/** Change the status of an order. */
const patchOrderStatus = async (req, res, next) => {
  try {
    const result = await changeOrderStatus(req.params.id, req.body.status);
    if (!result) {
      const error = new Error("Order not found");
      error.status = 404;
      return next(error);
    }
    res.json({ message: "Order status updated." });
  } catch (error) {
    next(error);
  }
};

/** Get the most ordered products for admin to use. */
const getTopProducts = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 5;
    res.json(await listTopProducts(limit));
  } catch (error) {
    next(error);
  }
};

export {
  postOrder,
  getOrders,
  getOrderCounts,
  patchOrderStatus,
  getTopProducts,
  getMyOrders,
};
