import promisePool from "../utils/database.js";

const createOrder = async ({ name, phone, pickupDate, pickupTime, items }) => {
  const connection = await promisePool.getConnection();

  try {
    await connection.beginTransaction();

    let totalCents = 0;
    const orderItems = [];

    for (const item of items) {
      const [products] = await connection.execute(
        "SELECT price FROM Products WHERE product_id = ?",
        [item.product_id],
      );

      if (products.length === 0) {
        const error = new Error("Product not found");
        error.status = 400;
        throw error;
      }

      const price = Number(products[0].price);
      totalCents += Math.round(price * 100) * item.quantity;

      orderItems.push({
        product_id: item.product_id,
        quantity: item.quantity,
        price,
      });
    }

    const totalPrice = totalCents / 100;
    const pickupDateTime = `${pickupDate} ${pickupTime.slice(0, 5)}:00`;

    const [result] = await connection.execute(
      `INSERT INTO Orders (pickup_phone, total_price, pickup_time, pickup_name)
       VALUES (?, ?, ?, ?)`,
      [phone, totalPrice, pickupDateTime, name],
    );

    for (const item of orderItems) {
      await connection.execute(
        `INSERT INTO OrderItems (quantity, price_at_order, order_id, product_id)
         VALUES (?, ?, ?, ?)`,
        [item.quantity, item.price, result.insertId, item.product_id],
      );
    }

    await connection.commit();

    return { orderId: result.insertId, totalPrice };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

export { createOrder };
