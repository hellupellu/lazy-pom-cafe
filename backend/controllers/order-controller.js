import { createOrder } from "../models/order-model.js";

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

    const order = await createOrder(req.body);

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

export { postOrder };
