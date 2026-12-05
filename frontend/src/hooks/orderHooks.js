import { useCallback, useEffect, useState } from "react";
import fetchData from "../utils/fetchData";

const useOrders = (status = "") => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const changeStatus = async (id, newStatus) => {
    await fetchData(`/orders/${id}/status`, {
      method: "PATCH",
      body: { status: newStatus },
    });
    await loadOrders();
  };

  return { orders, loading, error, changeStatus };
};

const useOrderCounts = () => {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    fetchData("/orders/counts")
      .then(setCounts)
      .catch(() => setCounts(null));
  }, []);

  return counts;
};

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
