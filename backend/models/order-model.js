import promisePool from "../utils/database.js";

/**
 * Create a new order and save its products to the database.
 * @param {Object} orderData - The order information.
 * @param {string} orderData.name - The customer's name.
 * @param {string} orderData.phone - The customer's phone number.
 * @param {string} orderData.pickupDate - The pickup date.
 * @param {string} orderData.pickupTime - The pickup time.
 * @param {Array} orderData.items - The ordered products and quantities.
 * @param {number|null} [orderData.userId=null] - The user ID, or null for guest orders.
 * @returns {Promise<Object>} The new order ID and total price.
 */
const createOrder = async ({
  name,
  phone,
  pickupDate,
  pickupTime,
  items,
  userId = null,
}) => {
  const connection = await promisePool.getConnection();

  try {
    await connection.beginTransaction();

    let totalCents = 0;
    const orderItems = [];

    for (const item of items) {
      const [products] = await connection.execute(
        "SELECT price FROM Products WHERE product_id = ? AND is_visible = 1",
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
      `INSERT INTO Orders (pickup_phone, total_price, pickup_time, pickup_name, user_id)
       VALUES (?, ?, ?, ?, ?)`,
      [phone, totalPrice, pickupDateTime, name, userId],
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

/** Get all orders and their products.
 * @param {string} [status] - Optional status to filter orders.
 * @returns {Promise<Array>} - Returns the list of orders with their products.
 */
const listOrders = async (status) => {
  const [orders] = status
    ? await promisePool.execute(
        "SELECT * FROM Orders WHERE status = ? ORDER BY order_time DESC",
        [status],
      )
    : await promisePool.query("SELECT * FROM Orders ORDER BY order_time DESC");

  if (orders.length === 0) {
    return [];
  }

  const [items] = await promisePool.query(
    `SELECT oi.order_id, oi.quantity, oi.price_at_order, p.product_id, p.name
     FROM OrderItems oi
     JOIN Products p ON p.product_id = oi.product_id
     ORDER BY oi.order_item_id`,
  );

  return orders.map((order) => ({
    ...order,
    total_price: Number(order.total_price),
    items: items
      .filter((item) => item.order_id === order.order_id)
      .map((item) => ({
        product_id: item.product_id,
        name: item.name,
        quantity: item.quantity,
        price_at_order: Number(item.price_at_order),
      })),
  }));
};

/** Get all orders for a specific user.
 * @param {number} userId - The ID of the user.
 * @returns {Promise<Array>} - Returns the list of orders for the user with their products.
 */
const listMyOrders = async (userId) => {
  const [orders] = await promisePool.execute(
    "SELECT * FROM Orders WHERE user_id = ? ORDER BY order_time DESC",
    [userId],
  );

  if (orders.length === 0) {
    return [];
  }

  const [items] = await promisePool.execute(
    `SELECT oi.order_id, oi.quantity, oi.price_at_order, p.product_id, p.name
     FROM OrderItems oi
     JOIN Orders o ON o.order_id = oi.order_id
     JOIN Products p ON p.product_id = oi.product_id
     WHERE o.user_id = ?
     ORDER BY oi.order_item_id`,
    [userId],
  );

  return orders.map((order) => ({
    ...order,
    total_price: Number(order.total_price),
    items: items
      .filter((item) => item.order_id === order.order_id)
      .map((item) => ({
        product_id: item.product_id,
        name: item.name,
        quantity: item.quantity,
        price_at_order: Number(item.price_at_order),
      })),
  }));
};

/** Count orders by status.
 * @returns {Promise<Object>} - Returns an object with counts of orders by status.
 */
const countOrdersByStatus = async () => {
  const [rows] = await promisePool.query(
    "SELECT status, COUNT(*) AS count FROM Orders GROUP BY status",
  );
  const counts = { new: 0, ready: 0, collected: 0, cancelled: 0 };
  rows.forEach((row) => {
    counts[row.status] = Number(row.count);
  });
  return counts;
};

/** Update the status of an order.
 * @param {number} id - The ID of the order to update.
 * @param {string} status - The new status for the order.
 * @returns {Promise<Object|boolean>} - Returns a success message if updated, otherwise returns false.
 */
const changeOrderStatus = async (id, status) => {
  const [result] = await promisePool.execute(
    "UPDATE Orders SET status = ? WHERE order_id = ?",
    [status, id],
  );
  if (result.affectedRows === 0) {
    return false;
  }
  return { message: "success" };
};

/** Get the top-selling products and their total sales.
 * @param {number} [limit=5] - The maximum number of top products to return.
 * @returns {Promise<Array>} - Returns the list of top products with their total quantity sold and total sales.
 */
const listTopProducts = async (limit = 5) => {
  const [rows] = await promisePool.query(
    `SELECT p.product_id, p.name, p.category,
            SUM(oi.quantity) AS total_quantity,
            SUM(oi.quantity * oi.price_at_order) AS total_sales
     FROM OrderItems oi
     JOIN Orders o ON o.order_id = oi.order_id
     JOIN Products p ON p.product_id = oi.product_id
     WHERE o.status <> 'cancelled'
     GROUP BY p.product_id, p.name, p.category
     ORDER BY total_quantity DESC, p.name
     LIMIT ?`,
    [limit],
  );
  return rows.map((row) => ({
    ...row,
    total_quantity: Number(row.total_quantity),
    total_sales: Number(row.total_sales),
  }));
};

export {
  createOrder,
  listOrders,
  countOrdersByStatus,
  changeOrderStatus,
  listTopProducts,
  listMyOrders,
};
