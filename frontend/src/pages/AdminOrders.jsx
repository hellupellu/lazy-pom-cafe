import { useState } from "react";
import { useOrders } from "../hooks/orderHooks";

const STATUSES = [
  { value: "new", label: "New" },
  { value: "ready", label: "Ready for pickup" },
  { value: "collected", label: "Collected" },
  { value: "cancelled", label: "Cancelled" },
];

const FILTERS = [{ value: "", label: "All" }, ...STATUSES];

/** Format the date and time for display.
 * @param {string} dateTime - The pickup date and time.
 * @returns {string} The formatted date and time.
 */
const formatTime = (dateTime) => {
  const [date, time] = dateTime.split(" ");
  const [, month, day] = date.split("-");
  return `${day}.${month}. ${time.slice(0, 5)}`;
};

/** Show and manage customer orders on the admin page. */
const AdminOrders = () => {
  const [filter, setFilter] = useState("");
  const { orders, loading, error, changeStatus } = useOrders(filter);
  const [message, setMessage] = useState({ text: "", type: "success" });

  /** Update the status of an order.
   * @param {Object} order - The order to update.
   * @param {string} status - The new status for the order.
   */
  const handleStatus = async (order, status) => {
    try {
      await changeStatus(order.order_id, status);
      setMessage({
        text: `Order #${order.order_id} is now "${status}".`,
        type: status === "cancelled" ? "cancelled" : "success",
      });
    } catch (err) {
      setMessage({ text: err.message, type: "error" });
    }
  };

  return (
    <section className="admin-panel">
      <h2>Orders</h2>

      <div className="admin-filters" role="group" aria-label="Filter orders">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={`admin-filter ${filter === item.value ? "active" : ""}`}
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {message.text && (
        <p
          role={message.type === "error" ? "alert" : "status"}
          className={`admin-message ${message.type}`}
        >
          {message.text}
        </p>
      )}
      {error && <p className="admin-message error">{error}</p>}

      <div className="admin-table-wrap admin-table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Customer</th>
              <th>Order</th>
              <th>Pickup</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={6} className="admin-empty">
                  Loading...
                </td>
              </tr>
            )}
            {!loading && orders.length === 0 && (
              <tr>
                <td colSpan={6} className="admin-empty">
                  No orders.
                </td>
              </tr>
            )}
            {orders.map((order) => (
              <tr key={order.order_id}>
                <td>#{order.order_id}</td>
                <td>
                  <strong>{order.pickup_name}</strong>
                  <small className="admin-small">{order.pickup_phone}</small>
                </td>
                <td>
                  {order.items.map((item) => (
                    <div key={item.product_id}>
                      {item.quantity} × {item.name}
                    </div>
                  ))}
                </td>
                <td>{formatTime(order.pickup_time)}</td>
                <td>{order.total_price.toFixed(2)} €</td>
                <td>
                  <select
                    className={`admin-status ${order.status}`}
                    aria-label={`Status of order ${order.order_id}`}
                    value={order.status}
                    onChange={(event) =>
                      handleStatus(order, event.target.value)
                    }
                  >
                    {STATUSES.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminOrders;
