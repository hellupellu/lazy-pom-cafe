import { useCallback, useEffect, useState } from "react";
import fetchData from "../utils/fetchData";

/** Get orders based on the selected status.
 * @param {string} status - The status of the orders to fetch (e.g., "pending", "completed").
 * @returns {Object} - orders, loading state, error message, and a function to change order status.
 */
const useOrders = (status = "") => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /** Load orders based on the selected status. */
  const loadOrders = useCallback(async () => {
    try {
      const query = status ? `?status=${status}` : "";
      setOrders(await fetchData(`/orders${query}`));
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadOrders();
  }, [loadOrders]);

  /** Change the status of an order and reload the orders.
   * @param {number} id - The ID of the order to update.
   * @param {string} newStatus - The new status to set for the order.
   */
  const changeStatus = async (id, newStatus) => {
    await fetchData(`/orders/${id}/status`, {
      method: "PATCH",
      body: { status: newStatus },
    });
    await loadOrders();
  };

  return { orders, loading, error, changeStatus };
};

/** Get the number of orders for each status.
 * @returns {Object|null} - An object with counts for each status or null if an error occurs.
 */
const useOrderCounts = () => {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    fetchData("/orders/counts")
      .then(setCounts)
      .catch(() => setCounts(null));
  }, []);

  return counts;
};

/** Get the most ordered products.
 * @param {number} limit - The maximum number of top products to fetch.
 * @returns {Object} - topProducts and loading state.
 */
const useTopProducts = (limit = 5) => {
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData(`/orders/top-products?limit=${limit}`)
      .then(setTopProducts)
      .catch(() => setTopProducts([]))
      .finally(() => setLoading(false));
  }, [limit]);

  return { topProducts, loading };
};

export { useOrders, useOrderCounts, useTopProducts };
